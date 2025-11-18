# Image Optimization

## Hasil Optimasi

- **Original Size**: 43.97 MB
- **Optimized Size**: 6.78 MB
- **Savings**: 84.6% (37.19 MB lebih kecil!)

## Detail

### Background Images
- Format: PNG → WebP
- Quality: 85%
- Ukuran: 2-3 MB → 59-405 KB per file

### Other Images
- Memory cards: 94-147 KB
- Puzzle: 65 KB
- Scroll: 217 KB (dari 2.1 MB!)
- Chest: 333 KB

## Cara Menggunakan

Semua gambar yang sudah dioptimasi ada di folder `public/optimized/`.

Aplikasi sudah otomatis menggunakan gambar WebP yang lebih ringan.

## Re-optimize Images

Jika Anda menambah atau mengubah gambar:

```bash
npm run optimize-images
```

Script akan otomatis:
1. Konversi PNG/JPG ke WebP
2. Kompres dengan quality 85%
3. Simpan di `public/optimized/`

## Browser Support

WebP didukung oleh:
- Chrome/Edge (semua versi modern)
- Firefox 65+
- Safari 14+
- Mobile browsers (iOS 14+, Android 5+)

Coverage: 95%+ pengguna internet
