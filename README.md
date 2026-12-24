# For Jinni — Happy Christmas, from your Juju ❤️

Interactive 6-scene web love letter & 15-rose 3D stippled bouquet — ready for **GitHub Pages**, **Vercel**, or **Netlify** (works beautifully on both phone & desktop!).

## 1. Apna Gaana (`Ruposh`) Kaise Add Karein
Apna **`Ruposh (Teri Nazron Ke Sadke Main Jaan Waar Dunga)`** `.mp3` file download karke is exact path par daal do:
```text
assets/ruposh.mp3
```
**Bas!** Website automatically `assets/ruposh.mp3` detect karke play karegi (aur jab tak file add nahi hai, built-in romantic `assets/fallback_music.mp3` play hota hai).

## 2. Localhost par Kaise Chalayein
```bash
cd /Users/sumanraj/.gemini/antigravity/scratch/jinni-christmas-gift
python3 -m http.server 8765
```
Phir browser mein kholo: `http://localhost:8765`

## 3. Free Shareable Link (GitHub Pages — 2 Minutes!)
1. GitHub par ek naya **Public** repo banao (e.g. `for-jinni`).
2. Is folder ke saare files (`index.html`, `style.css`, `app.js`, `assets/`) push karo (with `assets/ruposh.mp3` inside `assets/`!).
   ```bash
   git init
   git add .
   git commit -m "Happy Christmas Jinni"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/for-jinni.git
   git push -u origin main
   ```
3. GitHub repo → **Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save**.
4. 30 second mein aapka link ready ho jayega:
   `https://YOUR_USERNAME.github.io/for-jinni/`

Isi link ko Jinni ko WhatsApp ya Instagram par bhej do! ❤️
