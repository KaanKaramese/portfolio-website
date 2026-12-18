# Kaan Karameşe, portfolyo

Gündüz yazılım, gece oyun. Sayfadaki saat ilerledikçe İstanbul'da akşam olur, bankadaki işin yerini oyunlar ve web projeleri alır. Site, İstanbul'da saat kaçsa o saatte açılır. Türkçe ve İngilizce.

React ve Vite ile yazıldı.

## Çalıştırma

```bash
npm install
npm run dev
```

| Komut | Ne yapar |
| --- | --- |
| `npm run dev` | Geliştirme sunucusunu açar |
| `npm test` | Testleri çalıştırır |
| `npm run build` | Yayınlanacak siteyi `dist/` klasörüne kurar |

## Nerede ne var

- `src/content.js`: bütün metinler, projeler ve linkler. Yeni proje eklemek için yalnızca burayı değiştir.
- `src/sky.js`: günün saatini gökyüzü renklerine çevirir.
- `src/components/Scene.jsx`: Boğaz manzarası.
- `src/components/DayJob.jsx`: gündüz bölümü ve mikroservise geçiş çizimi.
- `public/Kaan-Karamese-Resume.pdf`: indirilen CV.

İngilizce sürüme doğrudan link vermek için adresin sonuna `?lang=en` ekle.

## Yayın

`main` dalına gönderilen her değişiklik `.github/workflows/deploy.yml` ile GitHub Pages'e çıkar. Bunun için depo ayarlarında **Settings > Pages > Source** seçeneği **GitHub Actions** olmalı.
