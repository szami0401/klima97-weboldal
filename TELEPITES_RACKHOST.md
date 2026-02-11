# 📦 Klima97 Weboldal - Telepítési Csomagok

## 🎯 Amit kaptál:

### 1️⃣ Production Build (Kész weboldal)
**Helye**: `/app/frontend/build/`
- Teljes, működőképes weboldal
- Optimalizált fájlok
- Méret: ~126 KB (ZIP)

### 2️⃣ ZIP csomag (Könnyen letölthető)
**Helye**: `/app/frontend/klima97-weboldal.zip`
- Az összes fájl egy ZIP-ben
- Letölthető és azonnal feltölthető

### 3️⃣ Dokumentáció
- `/app/DEPLOYMENT_GUIDE.md` - Részletes útmutató magyarul
- `/app/frontend/build/TELEPITES.txt` - Gyors útmutató
- `/app/frontend/build/.htaccess` - Szerver konfiguráció (már benne van)

---

## 🚀 3 EGYSZERŰ LÉPÉS A TELEPÍTÉSHEZ:

### 1. Fájlok megszerzése

**OPCIÓ A - Docker környezetből letöltés:**
```bash
# Ha SSH/terminál hozzáférésed van a konténerhez:
docker cp [container_id]:/app/frontend/build ./klima97-build
```

**OPCIÓ B - Letöltés Emergent felületéről:**
- Kattints a fájlokra és töltsd le őket
- Vagy kérd az Emergent támogatását a letöltéshez

**OPCIÓ C - Újrabuildelés saját gépeden:**
```bash
# Ha van Node.js-ed:
npm install -g yarn
yarn install
yarn build
# A build/ mappában lesz minden
```

### 2. FTP Feltöltés Rackhost.hu-ra

**Szükséges információk** (a Rackhost-tól kapod):
- FTP szerver: `ftp.rackhost.hu` vagy `ftp.yourdomain.hu`
- Felhasználónév: `your_username`
- Jelszó: `your_password`
- Port: 21 (FTP) vagy 22 (SFTP)

**Ajánlott program**:
- FileZilla: https://filezilla-project.org/
- WinSCP (Windows): https://winscp.net/

**Lépések**:
1. Nyisd meg FileZilla-t
2. Csatlakozz az FTP adatokkal
3. Bal oldalon: navigálj a letöltött `build` mappába
4. Jobb oldalon: nyisd meg a `public_html` (vagy `www`/`htdocs`) mappát
5. Jelöld ki az ÖSSZES fájlt a bal oldalon
6. Húzd át a jobb oldalra (vagy jobb klikk → Upload)
7. Várj, amíg minden fájl feltöltődik (1-2 perc)

### 3. Ellenőrzés

Nyisd meg a domain-edet böngészőben:
```
https://klima97.hu
```

**Tesztelendő**:
- ✅ Főoldal betöltődik
- ✅ Navigáció működik (kattints a menüpontokra)
- ✅ Képek látszanak (logó, csapatfotó)
- ✅ Görgess le az űrlapig
- ✅ Töltsd ki és küldd el az űrlapot
- ✅ Ellenőrizd az info@klima97.hu emailt

---

## 📋 Fájl struktúra a szerveren

Így kell kinéznie a `public_html` mappádnak:

```
public_html/
├── index.html              ← Főoldal
├── .htaccess              ← Szerver beállítások (FONTOS!)
├── asset-manifest.json
├── manifest.json
├── robots.txt
├── TELEPITES.txt
└── static/                ← Minden kód és kép
    ├── css/
    │   └── main.d128d2bb.css
    └── js/
        └── main.5dfbf2a2.js
```

⚠️ **FIGYELEM**: Ne hozz létre `build` vagy `klima97` almappát! A fájlok közvetlenül a `public_html`-ben legyenek!

---

## ❓ Gyakori kérdések

### Kell-e PHP, MySQL vagy adatbázis?
**Nem!** Ez egy statikus weboldal, ami:
- Csak HTML, CSS, JavaScript
- Nem kell hozzá adatbázis
- Nem kell PHP
- Az emaileket a Formspree.io küldi

### Mi az a .htaccess fájl?
Ez egy konfigurációs fájl, ami:
- Biztosítja, hogy a navigáció működjön
- Gyorsítja az oldal betöltését
- Már benne van a build mappában, csak töltsd fel!

### Látom-e a .htaccess fájlt?
Lehet, hogy nem, mert rejtett fájl. Az FTP programban:
- FileZilla: Server → Force showing hidden files
- WinSCP: Options → Preferences → Panels → Show hidden files

### Nem működik az oldal?
1. **Nézd meg az URL-t**: Helyes domain? (ne legyen /build/ az URL-ben)
2. **Ellenőrizd a fájlokat**: Az index.html a public_html-ben van?
3. **Töröld a cache-t**: Ctrl+F5 a böngészőben
4. **404 hiba**: .htaccess fájl hiányzik vagy nem töltődött fel

### SSL/HTTPS nem működik?
Vedd fel a kapcsolatot a Rackhost.hu support-tal:
- Kérj ingyenes Let's Encrypt SSL tanúsítványt
- Vagy telepítsd a Rackhost cPanel SSL menüjében

---

## 📞 Support

### Rackhost.hu technikai támogatás:
- Email: support@rackhost.hu
- Telefon: ellenőrizd a Rackhost weboldalán
- Tudásbázis: https://rackhost.hu/tudasbazis

### Gyakori Rackhost kérdések:
- "Hol találom az FTP adatokat?" → cPanel → FTP Accounts
- "Melyik mappába töltsem fel?" → public_html vagy www
- "Hogyan állítsak be SSL-t?" → cPanel → SSL/TLS

---

## ✅ Telepítési Checklist

Pipáld ki, ahogy haladsz:

- [ ] Build fájlok letöltve a gépedre
- [ ] FileZilla/FTP program telepítve
- [ ] FTP adatok megvannak (Rackhost-tól)
- [ ] Csatlakozás sikeres
- [ ] public_html mappa megtalálva
- [ ] MINDEN fájl feltöltve (beleértve a .htaccess-t!)
- [ ] Domain megnyitva böngészőben
- [ ] Weboldal betöltődik ✨
- [ ] Navigáció működik
- [ ] Képek látszanak
- [ ] Kapcsolat űrlap tesztelve
- [ ] Email megérkezett az info@klima97.hu-ra
- [ ] Mobil nézetben is rendben van

---

## 🎉 Ha minden működik:

**Gratulálunk!** 🎊 A Klima97 weboldal élő és működőképes!

Következő lépések:
1. ✅ Oszd meg a kollégákkal
2. ✅ Teszteld különböző eszközökön (mobil, tablet)
3. ✅ Google Analytics hozzáadása (opcionális)
4. ✅ Facebook Pixel hozzáadása (opcionális)
5. ✅ Google My Business frissítése az új domain-nel

---

**Készítette**: Emergent AI  
**Dátum**: 2026. február 11.  
**Build verzió**: Production 1.0  
**Support**: Ez egy teljes körűen működő weboldal, nem igényel további backend fejlesztést!
