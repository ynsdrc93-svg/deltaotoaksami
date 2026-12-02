# Site yönetimi ve sunucu kurulumu

- Site yönetimi `/yonetim` adresindedir. Aynı oturumla `/yonetim/medya` haber ve dosya yönetimi açılır.
- Ana Sayfa, Hakkımızda, İş Ortaklarımız, Operasyon, Kariyer, İletişim, Medya, SPART ve politika sayfalarının düzenlenebilir alanları panelde yer alır. Menü, alt bilgi, ortak şirket iletişimi, satış temsilcileri, markalar, ürün grupları ve tarihli duyuru ayrı bölümlerdir.
- Bir bölümün taslağı genel sitede görünmez. Yayımlandığında değişiklikler siteyi yeniden derlemeden görünür. Sıradaki ziyaret veya sayfa yenilemesi yeni içeriği alır.
- Bölümlerde düzenlenen mevcut alanlar sayfa şablonlarıyla çalışır. Serbest sayfa düzeni, yeni URL rotası ve ürün grubu ailelerinin yeniden yapılandırılması kaynak kodunda yönetilir.
- Temsilci ve marka ekleme desteklenir. Yayımlanacak yeni bir temsilciye iletişim bilgileri, fotoğraf ve il ataması veya genel satış seçimi gerekir.
- Genel site görselleri, medya haberlerinin fotoğrafları ve video dosyaları PostgreSQL yedeğinde yer alır. İlk sürüm tek yönetici parolasıyla çalışır. Kurumsal kullanıma açmadan önce üretimde NODE_ENV=production, HTTPS ve aynı origin üzerindeki API yönlendirmesi sağlanır.
- Türkçe ve İngilizce başlık, özet ve metin ile taslak oluşturulur. Taslağa fotoğraf ve video yüklenebilir. İçerik yayımlandığında ilgili dilin Medya sayfasında görünür. Yayımdan kaldırılan içerik ve dosyalar ziyaretçilere kapatılır.
- Dosya sınırları fotoğraf başına 8 MB, video başına 40 MB ve haber başına 12 dosyadır. İstek sınırı varsa ters vekilde en az 40 MiB olmalıdır.
- Yeni haberler, yayımlanan site alanları ve panelden yüklenen dosyalar PostgreSQL'de tutulur. Fotoğraf yüklemeleri yeniden kodlanır. Fotoğraflarda 40 milyon piksel sınırı uygulanır ve gömülü konum bilgileri dahil kaynak metadata taşınmaz. MP4 ve WebM yüklemelerinde kapsayıcı başlığı kontrol edilir. Eski iki haber ve sitedeki mevcut tasarım varlıkları kaynak kod deposunun parçasıdır. Admin parolası sunucu ortamında tutulur.

## Derleme ve çalıştırma

Node.js 24, pnpm ve PostgreSQL gerekir. Proje kökünde:

```bash
pnpm install --frozen-lockfile
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/delta-oto build
pnpm --filter @workspace/api-server build
```

Boş veritabanı için mevcut Drizzle komutu tüm proje tablolarını oluşturur. Mevcut, daha önce kurulmuş veritabanına yalnızca yönetim tablolarını eklemek için sürümlü SQL dosyasını kullanın.

```bash
# Yalnızca boş veritabanı için
pnpm --filter @workspace/db push

# Mevcut veritabanına yönetim şemasını eklemek için
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f lib/db/migrations/0001_media.sql
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f lib/db/migrations/0002_site_content.sql
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f lib/db/migrations/0003_admin_rate_limit.sql
```

API sürecine aşağıdaki ortam değişkenlerini sunucu üzerinden verin:

| Değişken | Kullanım |
| --- | --- |
| `DATABASE_URL` | PostgreSQL bağlantısı |
| `MEDIA_ADMIN_ORIGIN` | Dış site origin'i. Örneğin `https://www.example.com`. Sonda eğik çizgi bulunmaz |
| `MEDIA_ADMIN_PASSWORD` | En az 24 karakterlik benzersiz yönetici parolası |
| `PORT` | API dinleme portu |
| `SITE_DIST_DIR` | Tek süreçte sunum için derlenen `artifacts/delta-oto/dist/public` klasörünün tam yolu |

İletişim formu kullanıcının e-posta uygulamasını açar. Eski form API’si 410 döner. Bu sürüm başvuruları veritabanına yazmaz. Siteyi ayrı bir web sunucusu sunuyorsa `SITE_DIST_DIR` boş bırakılabilir. Bu durumda `/api` istekleri Express sürecine iletilir, diğer uygulama rotaları `index.html` dosyasına düşer. Tek süreç seçeneğinde:

```bash
SITE_DIST_DIR="$PWD/artifacts/delta-oto/dist/public" PORT=8080 pnpm --filter @workspace/api-server start
```

## Yedek ve geri yükleme

Geçiş sırasında veritabanı yedeği, kaynak kodu ve kurulum dosyaları birlikte teslim edilir. Fotoğraf ve videolar veritabanı yedeğindedir. Bağlantı bilgileri ve gizli değerler yetkiliye ayrı kanaldan iletilir.

```bash
pg_dump --exclude-table-data=public.media_admin_sessions --format=custom --no-owner --no-acl --file=delta-oto.dump "$SOURCE_DATABASE_URL"
pg_restore --no-owner --no-acl --exit-on-error --dbname="$TARGET_DATABASE_URL" delta-oto.dump
```

Yedeği boş hedef veritabanına geri yükleyin. Geçişten önce içerik ve dosya sayısını, bir fotoğrafın açıldığını, bir videonun ileri sarılabildiğini ve yönetici oturumunu hedef sunucuda doğrulayın. Hedefte ayrı bir yönetici parolası kullanın. Parola değiştiğinde süreçleri yeni parolayla yeniden başlatın. Önceki oturum çerezleri kabul edilmez.

## Temsilci listesi ve sürüm geçişi

Başlangıç listesini ve 35 portreyi API sunar. Web sunucusunda yalnızca ön yüzün `dist/public` dizini yayımlanır. API'nin `dist` dizini özeldir. Ön yüz ile API'yi aynı sürümde devreye alın. Eski dağıtım dizininde kalan `images/representatives/` dosyalarını ve varsa bu dosyaların CDN kopyalarını kaldırın. Önceki sürümü indirmiş kişilerin elindeki kopyalar sunucudan geri alınamaz.

## Tekrarlanabilir güvenlik testi

Node.js 24 ve PostgreSQL üzerinde adı `_test` ile biten ayrı bir test veritabanı hazırlayın. Test geçici bir şema oluşturup kaldırır. Üretim verisi kullanılmaz. Proje kökünde çalıştırın.

```bash
pnpm --filter @workspace/api-server build
TEST_DATABASE_URL=postgresql://localhost/delta_test node --test artifacts/api-server/test/security.test.mjs
pnpm audit
```
