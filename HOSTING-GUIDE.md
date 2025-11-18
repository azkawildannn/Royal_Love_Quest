# Panduan Hosting Royal Love Quest

## Pilihan Platform Hosting (GRATIS)

### 1. Vercel (RECOMMENDED) ⭐
**Kelebihan:**
- ✅ Gratis unlimited
- ✅ Deploy otomatis dari GitHub
- ✅ SSL certificate gratis
- ✅ CDN global
- ✅ Sangat cepat
- ✅ Custom domain gratis

**Cara Deploy:**

1. **Persiapan:**
   ```bash
   npm run build
   ```

2. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

3. **Deploy:**
   ```bash
   vercel
   ```
   - Login dengan GitHub/Email
   - Ikuti instruksi
   - Selesai! Dapat URL: `https://your-app.vercel.app`

4. **Deploy via GitHub (Lebih Mudah):**
   - Push code ke GitHub
   - Buka https://vercel.com
   - Login dengan GitHub
   - Import repository
   - Klik Deploy
   - Selesai!

---

### 2. Netlify
**Kelebihan:**
- ✅ Gratis unlimited
- ✅ Drag & drop deployment
- ✅ SSL gratis
- ✅ Custom domain

**Cara Deploy:**

1. **Build aplikasi:**
   ```bash
   npm run build
   ```

2. **Via Website:**
   - Buka https://netlify.com
   - Drag folder `dist` ke Netlify
   - Selesai!

3. **Via CLI:**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

---

### 3. GitHub Pages
**Kelebihan:**
- ✅ Gratis
- ✅ Terintegrasi dengan GitHub
- ✅ SSL gratis

**Cara Deploy:**

1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json:**
   ```json
   {
     "homepage": "https://username.github.io/repo-name",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Deploy:**
   ```bash
   npm run deploy
   ```

---

### 4. Render
**Kelebihan:**
- ✅ Gratis
- ✅ Auto deploy dari GitHub
- ✅ SSL gratis

**Cara Deploy:**
- Buka https://render.com
- Connect GitHub repository
- Pilih "Static Site"
- Build command: `npm run build`
- Publish directory: `dist`
- Deploy!

---

## Persiapan Sebelum Deploy

### 1. Cek package.json
Pastikan ada script build:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### 2. Test Build Lokal
```bash
npm run build
npm run preview
```
Buka http://localhost:4173 untuk test

### 3. Optimasi (Opsional)
Aplikasi sudah dioptimasi dengan:
- ✅ WebP images (84.6% lebih kecil)
- ✅ Code splitting
- ✅ Lazy loading
- ✅ Minification

---

## Konfigurasi Vite untuk Deployment

Buat file `vite.config.js` jika belum ada:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/', // Ubah jika deploy ke subdirectory
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'animation-vendor': ['framer-motion'],
          'pixi-vendor': ['pixi.js']
        }
      }
    }
  }
})
```

---

## Custom Domain (Opsional)

### Vercel:
1. Buka project di Vercel dashboard
2. Settings → Domains
3. Add domain
4. Update DNS di domain provider

### Netlify:
1. Domain settings
2. Add custom domain
3. Update DNS

---

## Environment Variables

Jika ada API keys atau secrets:

### Vercel:
```bash
vercel env add VITE_API_KEY
```

### Netlify:
Site settings → Environment variables

---

## Troubleshooting

### 404 Error pada Refresh
Tambahkan file `public/_redirects` (Netlify):
```
/*    /index.html   200
```

Atau `vercel.json` (Vercel):
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Images Tidak Muncul
- Pastikan path dimulai dengan `/`
- Contoh: `/optimized/background/opening-castle.webp`
- Jangan: `./optimized/...` atau `optimized/...`

### Build Error
```bash
# Clear cache
rm -rf node_modules
rm package-lock.json
npm install
npm run build
```

---

## Monitoring & Analytics (Opsional)

### Google Analytics
Tambahkan di `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## Rekomendasi Saya

**Untuk Kemudahan:** Gunakan **Vercel**
- Paling mudah
- Paling cepat
- Auto deploy dari GitHub
- Gratis unlimited

**Langkah Cepat:**
1. Push code ke GitHub
2. Buka vercel.com
3. Import repository
4. Deploy
5. Selesai dalam 2 menit!

---

## Checklist Sebelum Deploy

- [ ] Test build lokal (`npm run build`)
- [ ] Test preview (`npm run preview`)
- [ ] Cek semua images loading
- [ ] Cek semua routes berfungsi
- [ ] Test di mobile browser
- [ ] Cek console untuk errors
- [ ] Optimasi images sudah jalan
- [ ] Audio files ada di public folder

---

## Setelah Deploy

1. **Test di berbagai device:**
   - Desktop
   - Mobile
   - Tablet

2. **Test di berbagai browser:**
   - Chrome
   - Firefox
   - Safari
   - Edge

3. **Share link:**
   - Copy URL dari platform hosting
   - Share ke Elisiana! 💖

---

## Biaya

**Semua platform di atas GRATIS untuk:**
- Unlimited deploys
- Unlimited bandwidth
- SSL certificate
- Custom domain (domain sendiri bayar)

**Tidak ada biaya tersembunyi!**

---

## Support

Jika ada masalah:
1. Cek console browser (F12)
2. Cek build logs di platform hosting
3. Cek dokumentasi platform
4. Tanya saya lagi! 😊

---

## Bonus: Deploy Script

Buat file `deploy.sh`:
```bash
#!/bin/bash
echo "🚀 Building Royal Love Quest..."
npm run build

echo "✅ Build complete!"
echo "📦 Ready to deploy!"
echo ""
echo "Choose platform:"
echo "1. Vercel: vercel --prod"
echo "2. Netlify: netlify deploy --prod"
echo "3. GitHub Pages: npm run deploy"
```

Jalankan:
```bash
chmod +x deploy.sh
./deploy.sh
```

---

**Good luck dengan deployment! 🎉**
**Elisiana akan senang melihat Royal Love Quest online! 💖**
