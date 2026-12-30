# ChromaFlow — Photoshop UXP Color Palette Plugin

**ChromaFlow** is a 100% free, completely offline **Adobe Photoshop UXP (Manifest v5)** color palette generator built with React, Vite, and local **OKLCH** color math. Zero subscriptions, zero API keys, and zero network permissions required.

Works with **Adobe Photoshop 24.0+** (tested on Photoshop 2026).

---

## Features

- **Generate Tab**
  - Choose a primary color via inline **OKLCH (L / C / H) slider popover**, HEX input, **Pick from PS** eyedropper, or random seed shuffle.
  - Three perceptually uniform OKLCH harmony modes:
    - **Smooth** — Analogous hue shifts (±15°–25°) with smooth tint-to-shade lightness ramp.
    - **Vibrant** — Complementary (180°) & split-complementary (150°/210°) accents with high contrast.
    - **Varied** — Triadic (120°), pentadic/heptadic, and golden-angle distributions with normalized lightness.
  - Palette sizes: **3**, **5**, **7**, or **9** swatches with automatic WCAG contrast labels.
  - Lock/unlock individual swatches and click **Regenerate Unlocked**.
  - Click a swatch to set Photoshop **Foreground Color**; `Shift+Click` to set **Background Color**.
  - **+ Add to Swatches** (adds directly to Photoshop's Swatches panel via `batchPlay`).
  - **+ Drop on Canvas** (creates a labeled palette strip layer group on the active document via `executeAsModal`).
- **Curated Tab**
  - Offline library of 18 designer palettes across *Color of the Year* (`2027 • Aqua Splash`, `2026 • Cloud Dancer`, `2025 • Mocha Mousse`, `2024 • Peach Fuzz`), *Editorial*, *Cinema*, *Earthy*, *Pastel*, and *Neon*.
  - Search by title/category/HEX, filter by category, bookmark to Saved, **Use in Generator**, or **+ Add to PS Swatches**.
- **Saved Tab**
  - `localStorage`-persisted palette library with inline editable titles, **Load in Generator**, **+ Swatches**, **Copy CSS**, **Export JSON**, and delete.

---

## Quick Install (No Creative Cloud or UXP Developer Tool Needed)

### Option 1: Windows One-Click Installer (Recommended)
1. Download **`releases/ChromaFlow-Installer.exe`** (all plugin files are embedded inside the single executable — no extra files needed).
2. Double-click it, confirm your detected Photoshop `Plug-ins` folder (or click **Browse...**), and click **Install ChromaFlow**.
3. Restart Photoshop and open **Plugins → ChromaFlow**.

*(Silent CLI install: `ChromaFlow-Installer.exe --target "C:\Program Files\Adobe\Adobe Photoshop 2026\Plug-ins"`)*

### Option 2: Manual Install (Windows & macOS)
Copy the contents of **`dist/`** (`index.html`, `manifest.json`, `assets/`, `icons/`) into:
- **Windows:** `C:\Program Files\Adobe\Adobe Photoshop <Year>\Plug-ins\ChromaFlow\`
- **macOS:** `/Applications/Adobe Photoshop <Year>/Plug-ins/ChromaFlow/`

Restart Photoshop and open **Plugins → ChromaFlow**.

### Option 3: `.ccx` Package Install
Use **`releases/ChromaFlow-1.0.0.ccx`** with Adobe's `UnifiedPluginInstallerAgent` (if installed):

- **Windows:**
  ```cmd
  "C:\Program Files\Common Files\Adobe\Adobe Desktop Common\RemoteComponents\UPI\UnifiedPluginInstallerAgent\UnifiedPluginInstallerAgent.exe" --install "releases\ChromaFlow-1.0.0.ccx"
  ```
- **macOS:**
  ```bash
  "/Library/Application Support/Adobe/Adobe Desktop Common/RemoteComponents/UPI/UnifiedPluginInstallerAgent/UnifiedPluginInstallerAgent.app/Contents/macOS/UnifiedPluginInstallerAgent" --install releases/ChromaFlow-1.0.0.ccx
  ```

### Option 4: Adobe UXP Developer Tool (UDT)
1. Open UXP Developer Tool → **Add Plugin** → select `dist/manifest.json`.
2. Click **Actions → Load**.

### Option 5: Standalone Browser Preview (No Photoshop Required)
Double-click `scripts/launch-standalone.bat` (Windows) or run `npm run preview` to use ChromaFlow offline as a compact `360×760` desktop palette tool.

---

## Build From Source

Requires Node.js 18+.

```bash
npm install
npm run dev              # Local browser preview (Preview Mode)
npm run build            # Builds offline UXP bundle into dist/
npm run package:ccx      # Packages releases/ChromaFlow-1.0.0.ccx
npm run build:installer  # Rebuilds releases/ChromaFlow-Installer.exe (Windows)
```

---

## Project Structure

```text
├── dist/                        # Pre-built ready-to-load Photoshop UXP plugin
│   ├── index.html
│   ├── manifest.json            # UXP Manifest v5 (apiVersion 2, zero network perms)
│   ├── assets/                  # Single UXP-safe IIFE bundle + CSS
│   └── icons/                   # icon-23 / icon-24 (1x & @2x)
├── releases/
│   ├── ChromaFlow-Installer.exe # Standalone Windows installer (embeds payload)
│   └── ChromaFlow-1.0.0.ccx     # Cross-platform Adobe UXP .ccx archive
├── src/
│   ├── engine/
│   │   ├── oklch.js             # sRGB <-> OKLab <-> OKLCH + gamut mapping & WCAG contrast
│   │   └── colorTheory.js       # Smooth, Vibrant, Varied generators (3/5/7/9 colors)
│   ├── data/
│   │   └── curatedPalettes.json # Offline curated & Color of the Year library
│   ├── ps/
│   │   └── colorBridge.js       # Safe Photoshop UXP API bridge + Preview Mode fallback
│   ├── components/              # Header, GenerateTab, CuratedTab, SavedTab, Icons, Toast
│   ├── App.jsx
│   ├── index.css                # UXP-native dark-mode stylesheet (no Spectrum pill conflicts)
│   └── main.jsx
├── public/                      # Source manifest.json and PNG icons
├── installer/
│   └── ChromaFlowInstaller.cs   # WinForms installer source (C# / .NET Framework 4)
├── scripts/
│   ├── build-installer.ps1      # Compiles releases/ChromaFlow-Installer.exe
│   ├── install-to-photoshop.ps1 # Windows PowerShell copy helper
│   └── launch-standalone.bat    # Compact offline preview launcher
├── package-ccx.mjs              # Pure Node.js cross-platform .ccx packager
├── LICENSE                      # MIT License
└── README.md
```

---

## License

Released under the [MIT License](LICENSE).
