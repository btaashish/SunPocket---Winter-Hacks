@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto python
py -3 -I -c "import sys; sys.exit(sys.version_info < (3,12))" >nul 2>nul
if errorlevel 1 goto python
py -3 -I scripts\demo.py
goto finish
:python
where python >nul 2>nul
if errorlevel 1 goto browser
python -I -c "import sys; sys.exit(sys.version_info < (3,12))" >nul 2>nul
if errorlevel 1 goto browser
python -I scripts\demo.py
goto finish
:browser
where node >nul 2>nul
if errorlevel 1 goto missing
node scripts\browser-demo.mjs
goto finish
:missing
echo Install Python 3.12 or later, or use Node 22 or later for browser-only mode.
pause
exit /b 1
:finish
if errorlevel 1 pause
