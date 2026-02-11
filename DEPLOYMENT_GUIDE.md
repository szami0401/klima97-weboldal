# 🚀 Klima97 Weboldal Deployment Útmutató - Rackhost.hu

## Előkészítés (Ez már kész van!)

✅ Production build elkészítve: `/app/frontend/build/`
- Optimalizált JavaScript és CSS fájlok
- Képek és egyéb asset-ek
- Teljes static website, amit bármelyik webszerverrel lehet hosztolni

---

## Opció 1: FTP/SFTP Feltöltés (Ajánlott kezdőknek)

### 1. lépés: Build fájlok letöltése

A build fájlok itt találhatók:
```
/app/frontend/build/
```

Töltsd le az összes fájlt és mappát ebből a könyvtárból a számítógépedre.

### 2. lépés: FTP csatlakozás beállítása

**Szükséges információk (ezeket a Rackhost.hu-tól kapod):**
- FTP szerver címe (pl.: `ftp.klima97.hu` vagy `ftp.rackhost.hu`)
- FTP felhasználónév
- FTP jelszó
- Port: általában 21 (FTP) vagy 22 (SFTP)

**Ajánlott FTP program:**
- FileZilla (ingyenes): https://filezilla-project.org/download.php
- WinSCP (Windows): https://winscp.net/

### 3. lépés: Fájlok feltöltése

1. Nyisd meg az FTP programot és csatlakozz a szerverhez
2. A szerveren navigálj a **public_html** vagy **www** vagy **htdocs** mappába (a Rackhost beállításaitól függ)
3. Töltsd fel a `/app/frontend/build/` mappa **TELJES TARTALMÁT** (ne a build mappát magát, hanem a benne lévő fájlokat!)

**Feltöltendő fájlok:**
```
public_html/
├── index.html
├── manifest.json
├── robots.txt
├── asset-manifest.json
├── static/
│   ├── css/
│   ├── js/
│   └── media/
└── (egyéb fájlok)
```

### 4. lépés: .htaccess fájl létrehozása (React Router-hez)

Hozz létre egy `.htaccess` fájlt a `public_html` mappában ezzel a tartalommal:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>

# Gzip tömörítés
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Browser cache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

### 5. lépés: Domain ellenőrzés

Nyisd meg a domain-t a böngésződben (pl.: `https://klima97.hu`) és ellenőrizd, hogy minden működik-e.

---

## Opció 2: cPanel Feltöltés

Ha van cPanel hozzáférésed a Rackhost.hu-n:

1. **Bejelentkezés**: Lépj be a cPanel-be
2. **File Manager**: Nyisd meg a File Manager-t
3. **public_html**: Navigálj a public_html mappába
4. **Upload**: Kattints az "Upload" gombra
5. **Zip feltöltés**: 
   - Előtte tömörítsd a build mappa tartalmát ZIP-be
   - Töltsd fel a ZIP fájlt
   - Csomagold ki a szerveren (Extract funkció)
6. **Fájlok elhelyezése**: Győződj meg róla, hogy az index.html közvetlenül a public_html-ben van (nem egy almappában!)
7. **htaccess**: Hozd létre a fenti .htaccess fájlt

---

## Opció 3: Git Deploy (Haladó)

Ha a Rackhost.hu támogatja:

```bash
# A szerveren (SSH-val):
cd public_html
git clone [your-repo-url] .
cd /app/frontend
yarn install
yarn build
mv build/* ../public_html/
```

---

## ⚠️ FONTOS: REACT_APP_BACKEND_URL eltávolítása

Mivel nem használunk backendet (csak Formspree-t), a production build-ben nincs szükség backend URL-re. A jelenlegi build már jó, de ha újra build-elsz:

**Opció A: .env fájl törlése**
```bash
# /app/frontend/.env fájlban:
# Kommenteld ki vagy töröld a REACT_APP_BACKEND_URL sort
```

**Opció B: Üres érték**
```bash
REACT_APP_BACKEND_URL=
```

---

## 🧪 Tesztelés Deployment Után

### Ellenőrizd:
- ✅ Főoldal betöltődik
- ✅ Navigáció működik (minden szekció)
- ✅ Képek megjelennek (logó, csapatfotó, stock fotók)
- ✅ Smooth scroll navigáció működik
- ✅ Kapcsolat űrlap működik
- ✅ Email érkezik az info@klima97.hu címre
- ✅ Mobil nézet rendben van
- ✅ Minden link működik

### Gyakori problémák és megoldások:

**1. "404 Not Found" navigáció után**
- Megoldás: Ellenőrizd, hogy a .htaccess fájl megfelelően van-e feltöltve

**2. Képek nem jelennek meg**
- Megoldás: Ellenőrizd, hogy az összes fájl és mappa feltöltődött-e (különösen a static/ mappa)

**3. CSS nem töltődik be**
- Megoldás: Ellenőrizd a böngésző konzolját, lehet hogy a fájl útvonalak nem megfelelőek

**4. "Connection refused" vagy backend hibák**
- Ez normális, mivel nincs backend (csak Formspree van)

---

## 📞 Rackhost.hu Support

Ha problémáid vannak:
- **Support email**: általában support@rackhost.hu
- **Tudásbázis**: https://rackhost.hu/tudasbazis
- **Kérdezd meg tőlük**:
  - Mi a public_html mappa elérési útja?
  - Van-e FTP vagy SFTP hozzáférésem?
  - Támogatják-e a .htaccess fájlokat?
  - Van-e SSL tanúsítvány (HTTPS)?

---

## 🎉 Deployment Checklist

- [ ] Production build elkészítve
- [ ] Build fájlok letöltve
- [ ] FTP/cPanel hozzáférés rendben
- [ ] Fájlok feltöltve a public_html-be
- [ ] .htaccess fájl létrehozva
- [ ] Domain-en ellenőrizve a működés
- [ ] Minden szekció működik
- [ ] Kapcsolat űrlap tesztelve
- [ ] Email megérkezett
- [ ] Mobil nézet ellenőrizve
- [ ] SSL (HTTPS) működik

---

## 🚀 Gyors Start (TL;DR)

1. Töltsd le a `/app/frontend/build/` mappa teljes tartalmát
2. Csatlakozz FTP-vel a Rackhost szerverhez
3. Másold a fájlokat a `public_html/` mappába
4. Hozz létre egy `.htaccess` fájlt (lásd fent)
5. Nyisd meg a domain-t böngészőben
6. Kész! 🎉

---

**Készítette**: Emergent AI  
**Dátum**: 2026. február 11.  
**Verzió**: 1.0
