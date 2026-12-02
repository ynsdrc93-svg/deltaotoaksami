# Delta Oto kurumsal sitesi

İç yazılım ekibi için kurulum ve işletim bilgileri. Proje Türkçe ve İngilizce web sitesini, site yönetim panelini ve haber yönetimini içerir.

## Kurulum

Node.js 24, pnpm 10.34.9 ve PostgreSQL 17 ile doğrulandı. Komutları proje kökünde çalıştırın. API ve ön yüz aynı alan adından sunulur.

1. Boş bir PostgreSQL veritabanı ve uygulamaya özel bir kullanıcı hazırlayın. Bağlantıyı uygulama ortamında `DATABASE_URL` olarak tanımlayın.
2. Aşağıdaki komutla şemayı ve sitede kullanılan başlangıç listesini yükleyin. ZIP paketindeki PostgreSQL yedeğiyle kurulum için aynı boş veritabanına bunun yerine `pg_restore --no-owner --no-acl --exit-on-error --dbname="$DATABASE_URL" database/delta_oto.backup` uygulayabilirsiniz.

   ```bash
   psql "$DATABASE_URL" -X -v ON_ERROR_STOP=1 -f database/kurulum.sql
   ```

   Mevcut kurulumda haber arşivini eklemek için proje kökünden `psql "$DATABASE_URL" -X -v ON_ERROR_STOP=1 -f database/0005_news_archive.sql` komutunu çalıştırın. İşlem mevcut kayıtları korur.

3. Bağımlılıkları kurup kaynak kodu derleyin.

   ```bash
   pnpm install --frozen-lockfile
   pnpm build
   ```

4. `MEDIA_ADMIN_ORIGIN` değerini dışarıdan erişilen tam HTTPS alan adı olarak, sonunda eğik çizgi olmadan tanımlayın. `MEDIA_ADMIN_PASSWORD` için en az 24 karakterlik benzersiz bir parola belirleyin. Parolayı sunucunun gizli değerler yöneticisinde saklayın.

   ```bash
   NODE_ENV=production PORT=8080 SITE_DIST_DIR="$PWD/artifacts/delta-oto/dist/public" pnpm start
   ```

5. HTTPS ters vekilini bu servise yönlendirin. `/api/healthz`, `/iletisim#temsilci`, `/yonetim` ve `/yonetim/medya` adreslerini kontrol edin. Özel portreleri yalnızca API sunar. Web kökü olarak ön yüzün `dist/public` dizinini kullanın. Önceki statik dağıtım yükseltiliyorsa eski temsilci portrelerini ve ilgili CDN kayıtlarını temizleyin.

## Veri kapsamı

| Konum | İçerik |
| --- | --- |
| PostgreSQL başlangıç verisi | Sitede yayımlanan 35 temsilcinin il atamaları, adı ve iş iletişim bilgileri. |
| PostgreSQL yönetim tabloları | Panel düzenlemeleri, site görselleri, haberler ve haber dosyaları. Başlangıç haberlerinin fotoğrafları, video, kapak ve küçük görselleri de PostgreSQL’de saklanır. Kaynak adresleri yalnızca iç arşiv kaydında tutulur. Oturum ve giriş denemesi tabloları ilk kurulumda boştur. |
| Ön yüz kaynakları | İki dilde sayfalar, yayımlanmış başlangıç haberleri, marka ve ürün grupları. Panelden yapılan değişiklikler PostgreSQL'de saklanır. |
| Uygulama dosyaları | Kullanılan sayfa görselleri, logolar, yazı tipleri ve API üzerinden sunulan 35 portre. |

İletişim alanı kullanıcının e-posta uygulamasını açar. Bu teslimde ziyaretçi başvuruları tutulmaz. Özel portre klasörünü, ön yüz kaynaklarını ve PostgreSQL verisini birlikte yedekleyin. Panelden daha sonra yüklenen fotoğraf ve videolar veritabanındadır. Yeni yedeklere erişimi şirket ekibiyle sınırlandırın.
