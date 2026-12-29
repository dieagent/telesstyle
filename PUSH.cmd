@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (python PUSH.py %*) else (py -3 PUSH.py %*)
if errorlevel 1 (
  echo The restore did not finish.
  pause
  exit /b 1
)
pause
