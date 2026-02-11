# 🚀 GitHub Push Útmutató - Klima97 Weboldal

## 1. lépés: GitHub Repository Létrehozása

### A) Menj a GitHub-ra:
🔗 https://github.com/new

### B) Töltsd ki az adatokat:
- **Repository name**: `klima97-weboldal` (vagy bármilyen név)
- **Description**: "Professzionális klímaszerelő weboldal - modern, konverzió-optimalizált"
- **Visibility**: 
  - ✅ **Public** - ha mindenki láthatja (ajánlott, mert így ingyen host-olható Netlify/Vercel-en)
  - 🔒 **Private** - ha csak te láthatod
- **Initialize**: 
  - ❌ NE pipáld be a "Add a README file"-t
  - ❌ NE adj hozzá .gitignore-t
  - ❌ NE adj hozzá license-t
  
### C) Kattints a "Create repository" gombra

---

## 2. lépés: Git Remote Hozzáadása

A GitHub oldal után egy oldalt fogsz látni, ahol vannak parancsok. Használd ezeket:

**Ha HTTPS-t szeretnél használni (egyszerűbb):**
```bash
git remote add origin https://github.com/[YOUR-USERNAME]/klima97-weboldal.git
git branch -M main
git push -u origin main
```

**Ha SSH-t szeretnél használni:**
```bash
git remote add origin git@github.com:[YOUR-USERNAME]/klima97-weboldal.git
git branch -M main
git push -u origin main
```

---

## 3. lépés: Push a Kódnak

Én itt az Emergent konténerben futtatom ezeket a parancsokat, DE te meg kell add a GitHub repository URL-edet!

### Írd meg a GitHub repository URL-edet:
Példa: `https://github.com/johndoe/klima97-weboldal.git`

### Vagy add meg az adatokat:
- **GitHub username**: _________
- **Repository név**: _________

És én hozzáadom a remote-ot és push-olom!

---

## 4. lépés: Netlify Deploy (Ingyen Hosting!)

Miután GitHub-on van a kód:

### A) Menj a Netlify-ra:
🔗 https://app.netlify.com/start

### B) Kattints "Import from Git"

### C) Válaszd ki GitHub-ot és jelentkezz be

### D) Válaszd ki a `klima97-weboldal` repository-t

### E) Build Settings:
```
Base directory: (hagyd üresen)
Build command: cd frontend && yarn build
Publish directory: frontend/build
```

### F) Deploy!

Kapsz egy ingyen URL-t, pl: `klima97-amazing-site.netlify.app`

### G) Custom Domain (Opcionális):
- Netlify dashboard → Domain settings
- Add custom domain: `klima97.hu`
- Kövesd az DNS beállítási útmutatót

---

## ❓ Gyakori Kérdések

**Kell-e GitHub fiók?**
Igen, ingyenes: https://github.com/signup

**Mi van, ha "Permission denied" hibát kapok?**
- HTTPS esetén: Kell GitHub username és personal access token
- SSH esetén: Kell SSH kulcs hozzáadása GitHub-hoz

**Költség?**
- GitHub: Ingyenes (public repo esetén)
- Netlify: Ingyenes (100GB bandwidth/hó)
- Vercel: Ingyenes (100GB bandwidth/hó)

**Használhatom Vercel-t Netlify helyett?**
Igen! Ugyanúgy működik: https://vercel.com/new

---

## 📞 Következő Lépés

**Add meg a GitHub repository URL-edet, és én push-olom fel a kódot!**

Vagy ha már létrehoztad:
```
"Az én GitHub repo URL-em: https://github.com/[username]/[repo-name].git"
```

És máris mehet! 🚀
