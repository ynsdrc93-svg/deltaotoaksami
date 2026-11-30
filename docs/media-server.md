# Medya yönetimi ve sunucu kurulumu

- Medya yönetimi `/yonetim/medya` adresindedir. İlk sürüm tek yönetici parolasıyla çalışır. Kurumsal kullanıma açmadan önce üretimde HTTPS ve aynı origin üzerindeki API yönlendirmesi sağlanır.
- Türkçe ve İngilizce başlık, özet ve metin ile taslak oluşturulur. Taslağa fotoğraf ve video yüklenebilir. İçerik yayımlandığında ilgili dilin Medya sayfasında görünür. Yayımdan kaldırılan içerik ve dosyalar ziyaretçilere kapatılır.
- Dosya sınırları fotoğraf başına 8 MB, video başına 40 MB ve haber başına 12 dosyadır. İstek sınırı varsa ters vekilde en az 40 MiB olmalıdır.
- Yeni haberler ve medya dosyaları PostgreSQL'de tutulur. Eski iki haber ve sitedeki mevcut tasarım varlıkları kaynak kod deposunun parçasıdır. Admin parolası sunucu ortamında tutulur.

## Derleme ve çalıştırma

Node.js 24, pnpm ve PostgreSQL gerekir. Proje kökünde:

```bash
pnpm install --frozen-lockfile
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/delta-oto build
pnpm --filter @workspace/api-server build
```

Boş veritabanı için mevcut Drizzle komutu tüm proje tablolarını oluşturur. Mevcut, daha önce kurulmuş veritabanına yalnızca medya tablolarını eklemek için sürümlü SQL dosyasını kullanın.

```bash
# Yalnızca boş veritabanı için
pnpm --filter @workspace/db push

# Mevcut veritabanına medya şemasını eklemek için
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f lib/db/migrations/0001_media.sql
```

API sürecine aşağıdaki ortam değişkenlerini sunucu üzerinden verin:

| Değişken | Kullanım |
| --- | --- |
| `DATABASE_URL` | PostgreSQL bağlantısı |
| `MEDIA_ADMIN_ORIGIN` | Dış site origin'i. Örneğin `https://www.example.com`. Sonda eğik çizgi bulunmaz |
| `MEDIA_ADMIN_PASSWORD` | En az 24 karakterlik benzersiz yönetici parolası |
| `PORT` | API dinleme portu |
| `SITE_DIST_DIR` | Tek süreçte sunum için derlenen `artifacts/delta-oto/dist/public` klasörünün tam yolu |

Mevcut e-posta ve form ayarları kullanılıyorsa ilgili ortam değişkenleri ayrıca taşınır. Siteyi ayrı bir web sunucusu sunuyorsa `SITE_DIST_DIR` boş bırakılabilir. Bu durumda `/api` istekleri Express sürecine iletilir, diğer uygulama rotaları `index.html` dosyasına düşer. Tek süreç seçeneğinde:

```bash
SITE_DIST_DIR="$PWD/artifacts/delta-oto/dist/public" PORT=8080 pnpm --filter @workspace/api-server start
```

## Yedek ve geri yükleme

Geçiş sırasında veritabanı yedeği, kaynak kodu ve kurulum dosyaları birlikte teslim edilir. Fotoğraf ve videolar veritabanı yedeğindedir. Bağlantı bilgileri ve gizli değerler yetkiliye ayrı kanaldan iletilir.

```bash
pg_dump --format=custom --no-owner --no-acl --file=delta-oto.dump "$SOURCE_DATABASE_URL"
pg_restore --no-owner --no-acl --exit-on-error --dbname="$TARGET_DATABASE_URL" delta-oto.dump
```

Yedeği boş hedef veritabanına geri yükleyin. Geçişten önce içerik ve dosya sayısını, bir fotoğrafın açıldığını, bir videonun ileri sarılabildiğini ve yönetici oturumunu hedef sunucuda doğrulayın. Gerekirse eski yönetim oturumları hedefte ayrıca kapatılabilir.
