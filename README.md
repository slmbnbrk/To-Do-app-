# Görev Takip — jQuery Todo Uygulaması

Web Geliştirme eğitim programı proje ödevi için hazırlanmış, **jQuery** ve **Pure CSS** ile geliştirilmiş bir CRUD (Ekle / Listele / Güncelle / Sil) görev takip uygulaması. Veriler tarayıcının **LocalStorage**'ında saklanır, sunucu veya veritabanı gerekmez.

## Ekran Görüntüsü

> Uygulamayı çalıştırdıktan sonra bir ekran görüntüsü alıp `assets/screenshot.png` olarak bu klasöre ekleyin — görsel otomatik olarak aşağıda görünecektir.

![Görev Takip ekran görüntüsü](assets/screenshot.png)

## Özellikler

- **Ekle** — yeni görev ekleme
- **Listeleme** — kayıtlı görevleri LocalStorage'dan okuyup listeleme
- **Güncelleme** — görev metnini düzenleme + tamamlandı/aktif olarak işaretleme
- **Silme** — tek tek veya tamamlananları toplu silme
- Tümü / Aktif / Tamamlanan filtreleri
- Klavye erişilebilirliği (Tab, Enter, Escape) ve `prefers-reduced-motion` desteği

## Kullanılan Teknolojiler

- HTML5
- Pure CSS — framework kullanılmadı, tüm stiller elle yazıldı (`css/style.css`)
- JavaScript + [jQuery 3.7.1](https://jquery.com/) (CDN üzerinden yüklenir)
- Tarayıcı LocalStorage API

## Proje Yapısı

```
todo-app/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── interfaces/
│   │   └── todoModel.js     # Veri modeli (Todo) — JSDoc @typedef, "interface" karşılığı
│   ├── components/
│   │   └── todoList.js      # Liste ve tek görev satırının HTML'e render edilmesi
│   └── app.js                # CRUD işlemleri, LocalStorage, olay (event) bağlama
├── assets/
│   └── screenshot.png        # (siz ekleyeceksiniz)
└── README.md
```

## Yerelde Çalıştırma

Herhangi bir kurulum veya `npm install` gerekmez — proje tamamen statik dosyalardan oluşur.

1. Bu klasörü indirin.
2. `index.html` dosyasını doğrudan tarayıcıda açın,
   **veya** VS Code'da "Live Server" eklentisiyle çalıştırın,
   **veya** terminalden basit bir sunucu başlatın:
   ```bash
   python3 -m http.server 5500
   ```
   ardından `http://localhost:5500` adresine gidin.

## GitHub'a Yükleme

```bash
git init
git add .
git commit -m "İlk commit: jQuery Todo uygulaması"
git branch -M main
git remote add origin https://github.com/<kullanici-adiniz>/<repo-adi>.git
git push -u origin main
```

Repoyu GitHub üzerinde **public** olarak oluşturmayı unutmayın.

## Netlify ile Yayına Alma

1. [netlify.com](https://netlify.com) adresine GitHub hesabınızla giriş yapın.
2. "Add new site" → "Import an existing project" → GitHub reponuzu seçin.
3. Build command'ı **boş bırakın**, publish directory olarak **kök dizini** (`/`) seçin — statik site, build adımı yok.
4. "Deploy site" ile yayınlayın.
5. Verilen `*.netlify.app` linkini proje teslim formunda paylaşın.

## Veri Modeli

```js
/**
 * @typedef {Object} Todo
 * @property {string} id
 * @property {string} text
 * @property {boolean} completed
 * @property {number} createdAt
 */
```
