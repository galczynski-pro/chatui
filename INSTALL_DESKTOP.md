# 🖥️ Desktop Installation Guide

Masz **3 opcje** uruchamiania aplikacji z pulpitu:

---

## ✅ Opcja 1: PWA (Progressive Web App) - NAJPROSTSZE ⚡

**Instaluj aplikację bezpośrednio z przeglądarki!**

### Chrome/Edge:
1. Uruchom aplikację: `./start-app.sh` (Linux/Mac) lub `start-app.bat` (Windows)
2. Otwórz http://localhost:8080 w przeglądarce
3. Kliknij ikonę **instalacji** (⊕) w pasku adresu
4. Wybierz "Zainstaluj"
5. Gotowe! Aplikacja pojawi się na pulpicie i w menu start

### Firefox:
1. Uruchom aplikację
2. Otwórz http://localhost:8080
3. Menu → "Install this site as an app"

### Zalety:
- ✅ Bez dodatkowych zależności
- ✅ Auto-update przez przeglądarkę
- ✅ Działa offline (cache)
- ✅ Wygląda jak natywna aplikacja
- ✅ Pure black theme

---

## 💪 Opcja 2: Electron Desktop App - NAJBARDZIEJ PRO

**Pełna aplikacja desktop z menu i auto-update**

### Instalacja:

```bash
# Zainstaluj zależności
npm install

# Uruchom jako desktop app
./start-electron.sh    # Linux/Mac
start-electron.bat     # Windows
```

### Lub bezpośrednio:

```bash
npm run electron:dev
```

### Build instalatora (opcjonalne):

```bash
# Windows .exe installer
npm run electron:build:win

# macOS .dmg
npm run electron:build:mac

# Linux AppImage + .deb
npm run electron:build:linux

# Wszystkie platformy
npm run electron:build
```

Instalatory znajdziesz w folderze `dist-electron/`

### Zalety:
- ✅ Natywne menu aplikacji
- ✅ Skróty klawiszowe OS
- ✅ Własne okno (nie przeglądarka)
- ✅ DevTools wbudowane
- ✅ Auto-start z systemem (opcjonalnie)

---

## 📌 Opcja 3: Skrót na Pulpicie - NAJSZYBSZE

### Windows:

1. **Utwórz skrót:**
   - Prawy klik na pulpicie → Nowy → Skrót
   - Lokalizacja: `C:\path\to\chatui\start-app.bat`
   - Nazwa: "Code & Prompt Engineer"

2. **Zmień ikonę:**
   - Prawy klik na skrót → Właściwości
   - Zmień ikonę → Przeglądaj → wybierz `img/AILogo.png`

### Linux:

```bash
# Skopiuj desktop entry
cp Code-Prompt-Engineer.desktop ~/.local/share/applications/

# Lub na pulpit
cp Code-Prompt-Engineer.desktop ~/Desktop/

# Zrób executable
chmod +x ~/Desktop/Code-Prompt-Engineer.desktop
```

### macOS:

1. Otwórz Automator
2. Nowy dokument → Aplikacja
3. Dodaj akcję "Run Shell Script"
4. Wklej:
   ```bash
   cd /path/to/chatui && ./start-app.sh
   ```
5. Zapisz jako "Code & Prompt Engineer.app"
6. Przeciągnij na Dock

---

## 🚀 Szybki Start

### Najprostszy sposób (działa zawsze):

```bash
# 1. Sklonuj repo
git clone <url>
cd chatui

# 2. Utwórz .env z API key
cp .env.example .env
# Edytuj .env i dodaj swój GEMINI_API_KEY

# 3. Uruchom
./start-app.sh    # Linux/Mac
start-app.bat     # Windows

# 4. Otwórz przeglądarkę
http://localhost:8080

# 5. Zainstaluj jako PWA (opcjonalnie)
# Kliknij ikonę instalacji w pasku adresu
```

---

## 🔧 Troubleshooting

### Port 8080 zajęty?

Edytuj skrypt startowy i zmień port:
```bash
# start-app.sh lub start-app.bat
python3 -m http.server 3000  # Zmień 8080 na 3000
```

### Electron nie działa?

```bash
# Przeinstaluj zależności
rm -rf node_modules
npm install
npm install --save-dev electron concurrently wait-on
```

### PWA nie instaluje się?

- Sprawdź czy używasz HTTPS lub localhost
- Chrome wymaga service worker
- Wyczyść cache przeglądarki

### API key nie działa?

```bash
# Sprawdź .env
cat .env

# Powinno być:
GEMINI_API_KEY=your_actual_key_here
```

---

## 📦 Porównanie Opcji

| Funkcja | PWA | Electron | Skrót |
|---------|-----|----------|-------|
| Instalacja | ⚡ Najszybsza | 📦 Wymaga npm | 🎯 Natychmiastowa |
| Rozmiar | 🟢 ~5MB | 🟡 ~150MB | 🟢 0 (używa przeglądarki) |
| Szybkość | ⚡ Bardzo szybka | ⚡ Bardzo szybka | 🟡 Ładowanie przeglądarki |
| Aktualizacje | ✅ Auto | 🔄 Wymaga rebuild | ✅ Auto |
| Offline | ✅ Cache | ✅ Pełne | ❌ Wymaga serwera |
| Menu OS | ❌ | ✅ Natywne | ❌ |
| Wygląd | 🖥️ Jak app | 🖥️ Natywny | 🌐 Jak web |

---

## 💡 Rekomendacje

- **Dla większości użytkowników**: PWA (Opcja 1)
- **Dla power users**: Electron (Opcja 2)
- **Dla testów**: Skrót (Opcja 3)

---

## 🎉 Gotowe!

Po instalacji masz aplikację dostępną:
- Z pulpitu (ikona)
- Z menu Start/Launcher
- Z Dock (macOS)
- Jako pełnoprawną aplikację desktop

**Enjoy coding with AI! 🚀**
