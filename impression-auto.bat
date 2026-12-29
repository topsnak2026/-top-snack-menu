@echo off
taskkill /IM chrome.exe /F >nul 2>&1
powercfg /change standby-timeout-ac 0
powercfg /change monitor-timeout-ac 0
timeout /t 2 /nobreak >nul
if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
  start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" --kiosk-printing "https://topsnak2026.github.io/-top-snack-menu/orders.html"
) else (
  start "" "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" --kiosk-printing "https://topsnak2026.github.io/-top-snack-menu/orders.html"
)
