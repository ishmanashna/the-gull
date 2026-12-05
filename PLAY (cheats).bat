@echo off
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0Serve.ps1" -Cheats
if errorlevel 1 pause
