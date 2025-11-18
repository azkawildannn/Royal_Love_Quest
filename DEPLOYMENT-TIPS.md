# Tips Deployment & Performance

## ✅ Optimasi yang Sudah Dilakukan

### 1. Image Optimization (84.6% lebih kecil!)
- Semua background: PNG → WebP (hemat 87-97%)
- Memory cards & puzzle: optimized
- Scroll image: 2.1 MB → 217 KB

### 2. Lazy Loading
- Background images dimuat secara bertahap
- Komponen `LazyBackground` sudah tersedia

## 🚀 Sebelum Deploy

### Build Production
```bash
npm run build
```

Ini akan:
- Minify JavaScript & CSS
- Tree-shake unused code
- Optimize assets
- Generate production-ready files di folder `dist/`

### Preview Production Build
```bash
npm run preview
```

## 📦 Hosting Recommendations

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify
1. Drag & drop folder `dist/` ke Netlify
2. Atau connect GitHub repo

### GitHub Pages
```bash
# Build
npm run build

# Deploy ke gh-pages branch
# (perlu setup gh-pages package)
```

## ⚡ Performance Checklist

- [x] Images optimized (WebP format)
- [x] Lazy loading implemented
- [x] Code splitting (Vite default)
- [ ] Enable gzip/brotli compression (hosting level)
- [ ] Add CDN (optional, untuk traffic tinggi)
- [ ] Enable caching headers (hosting level)

## 🔧 Troubleshooting

### Images tidak muncul setelah deploy
- Pastikan folder `public/optimized/` ter-upload
- Check browser console untuk error 404
- Verify path di hosting (case-sensitive!)

### Loading masih lambat
- Check network tab di DevTools
- Pastikan hosting support HTTP/2
- Consider adding loading skeleton/spinner

## 📊 Expected Performance

Dengan optimasi ini:
- First Load: ~2-3 detik (3G)
- Subsequent Loads: <1 detik (cached)
- Total Bundle: ~6.8 MB (dari 44 MB!)

## 🌐 Browser Compatibility

WebP support: 95%+ browsers
- Chrome/Edge: ✅
- Firefox 65+: ✅
- Safari 14+: ✅
- Mobile: ✅ (iOS 14+, Android 5+)

Fallback PNG masih tersedia untuk browser lama.
