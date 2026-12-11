@echo off
cd /d "%~dp0"
start "" http://localhost:8767/simulation.html
node serve.js
