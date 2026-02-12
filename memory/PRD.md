# Klima97 Weboldal - Product Requirements Document

## Projekt áttekintés
**Cél**: Modern, konverzió-optimalizált landing page a Klima97 klímaszerelő cégnek
**Telepítési cél**: Rackhost.hu hosting
**Dátum**: 2026. február 11.

## Vállalati információk
- **Név**: Klima97
- **Szolgáltatási terület**: Budapest és Pest megye
- **Telefonszámok**: +36 20 806 4197, +36 30 814 7227
- **Email**: info@klima97.hu
- **F-gáz azonosító**: 1000000083168
- **Nyitvatartás**: H-P 8-19, Szo 8-12, Vas: Zárva

## Felhasználói személyek (User Personas)

### 1. Lakástulajdonos Péter (35-50 év)
- Meleg nyári időszakban keresi a megoldást
- Fontos a gyors telepítés és megbízhatóság
- Korábbi negatív tapasztalatok más szerelőkkel

### 2. Családos Mária (30-45 év)
- Gázfűtés kiváltására keres energiatakarékos megoldást
- Számára fontos a költségmegtakarítás
- Értékeli a tiszta munkavégzést

### 3. Befektető András (40-60 év)
- Több ingatlanhoz keres karbantartási szolgáltatást
- Professzionális kapcsolatot és garanciát vár
- Fix árazás és átláthatóság fontos

## Már implementált funkciók (2026.02.11 - 11:40)

### Frontend (Mock adatokkal)
✅ **Header**
- Sticky navigation
- Kontakt információk (telefon, email, nyitvatartás)
- Mobil-reszponzív hamburger menü
- Smooth scroll navigáció

✅ **Hero szekció**
- Modern teljes képernyős háttér
- Glassmorphism kártya a csapatfotóval
- Téli akció badge (15% kedvezmény)
- Elsődleges és másodlagos CTA gombok
- Trust badges (5 év garancia, 1-10 nap, fix árak)

✅ **Probléma-Megoldás szekció**
- 3 probléma vs megoldás kártya
- Vizuális szembeállítás (X vs ✓ ikonok)
- CTA a szekció végén

✅ **Szolgáltatások szekció**
- **4 szolgáltatás**: Klímaszerelés (legnépszerűbb), Villanyszerelés, Karbantartás, Klímajavítás
- Modern kártya dizájn ikonokkal
- Features lista minden szolgáltatásnál
- Nagy banner kép professzionális technikusról

✅ **Hogyan dolgozunk szekció**
- 4 lépéses folyamat vizualizáció
- Desktop timeline és mobile connector
- Garanciák és trust elemek

✅**Bizalom építés szekció**
- Trust badge-ek (200+ ügyfél, 5+ év tapasztalat, 5 év garancia)
- Márka logók (Fisher, Gree, AUX, Polar, Daikin, Fujitsu, Mitsubishi, Midea, TCL)

✅ **Vélemények szekció**
- 4 valós stílusú ügyfél vélemény (2025-2026-os dátumokkal)
- 5 csillagos értékelések
- Helyszín és dátum megjelenítés

✅ **GYIK szekció**
- Shadcn Accordion komponens
- 5 gyakori kérdés válaszokkal
- CTA telefonszámokkal

✅ **Kapcsolat szekció**
- Kontakt űrlap (Név, Telefon, Település, Üzenet)
- **Formspree.io integráció MŰKÖDIK** - email küldés info@klima97.hu-ra
- Toast értesítés (Sonner) sikeres küldésről
- Elérhetőségi információk (telefon, email, hely, nyitvatartás)
- AJAX form submission (nincs oldal újratöltés)

✅ **Footer**
- Teljes navigáció
- Szolgáltatások lista
- Kapcsolat információk
- Social media ikonok (placeholder)
- F-gáz azonosító megjelenítés

### Design elemek
- Brand színek: #4A9FD8 (kék - hűtés), #FF6B4A (narancs - fűtés)
- Modern, barátságos design innovatív megoldásokkal
- Glassmorphism effektek
- Smooth animációk és hover állapotok
- Responsive design (mobile, tablet, desktop)
- Custom scrollbar
- Gradient használat (nem túlzásban)

### Képek
- Klima97 logó (feltöltött)
- Csapatfotó (feltöltött)
- 5 stock fotó (Unsplash/Pexels)

## Email Integráció
✅ **Formspree.io** - Sikeres implementáció
- Endpoint: https://formspree.io/f/mwvnvrvo
- Címzett: info@klima97.hu (automatikus továbbítás)
- AJAX submit - nincs oldal újratöltés
- Toast értesítés sikeres küldésről
- Email tartalmazza: Név, Telefonszám, Település, Üzenet, Custom subject

## Prioritizált backlog

### P0 - Kritikus (következő lépések)
1. **Email teszt**
   - ✅ Formspree működés tesztelése
   - ⏳ Valós email érkezés ellenőrzése (info@klima97.hu)
   - ⏳ Email formátum ellenőrzése

2. **Tesztelés és finomítás**
   - ⏳ Cross-browser kompatibilitás
   - ⏳ Mobile responsive ellenőrzés
   - ⏳ Különböző eszközökön tesztelés

3. **Deployment előkészítés**
   - ⏳ Production build tesztelés
   - ⏳ Rackhost.hu deployment guide
   - ⏳ Domain beállítás dokumentáció

### P1 - Fontos
- SEO optimalizáció (meta tagek, Open Graph)
- Analytics integráció (pl. Google Analytics)
- Árlisták PDF generálás/megjelenítés
- Performance optimalizáció (képek lazy loading)

### P2 - Nice to have
- Blog szekció (referenciák, tippek)
- Online időpontfoglalás rendszer
- Live chat widget
- Multilanguage support (angol)

## API Szerződések (tervezés alatt)

### POST /api/contact
```json
Request:
{
  "name": "string",
  "phone": "string",
  "city": "string",
  "message": "string (optional)"
}

Response:
{
  "success": true,
  "message": "Email successfully sent"
}
```

## Következő lépések
1. ✅ Frontend mock implementáció befejezve
2. 🔄 Felhasználói jóváhagyás és visszajelzés
3. ⏳ Backend API fejlesztés
4. ⏳ Email küldés konfiguráció
5. ⏳ Frontend-backend integráció
6. ⏳ Teljes E2E tesztelés
7. ⏳ Deployment Rackhost.hu-ra

## Technológiai stack
- **Frontend**: React 19, Tailwind CSS, Shadcn UI
- **Backend**: FastAPI, Python
- **Database**: MongoDB
- **Hosting**: Rackhost.hu (tervezett)
- **Email**: TBD (SMTP vagy szolgáltatás, pl. SendGrid)

---
*Utolsó frissítés: 2026. február 11.*
