# KIRANA ROTATE MASTER — KIRANA CANTIK
Jalankan: `python3 -m http.server` lalu buka localhost:8000. Tes level: `node test.js`.
GitHub Pages: unggah semua isi folder ke root repo, aktifkan Pages.
APK: salin index.html, style.css, levels.js, game.js, manifest.json, assets/ ke folder www/, lalu
`npm i @capacitor/core @capacitor/cli @capacitor/android @capacitor/app && npx cap add android && npx cap sync && npx cap open android`
Orientasi portrait: tambahkan android:screenOrientation="portrait" di AndroidManifest.xml. Splash/ikon native: npx @capacitor/assets.
Rekam suara di APK: tambahkan izin android.permission.RECORD_AUDIO di AndroidManifest.xml.
