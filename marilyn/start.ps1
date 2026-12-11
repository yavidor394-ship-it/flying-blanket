# Starts the local server (if needed) and opens the bridge page in Chrome.
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not (Get-NetTCPConnection -LocalPort 8766 -State Listen -ErrorAction SilentlyContinue)) {
  Start-Process powershell -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', "`"$here\server.ps1`"" -WindowStyle Hidden
  Start-Sleep 2
}
# The micro:bit bridge (reads the USB cable, sends to Ably) runs in its own window.
if (-not (Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.CommandLine -match 'bridge\.ps1' })) {
  Start-Process -FilePath "$here\bridge.bat" -WorkingDirectory $here
}
$chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
Start-Process $chrome ("--app=http://localhost:8766/bridge.html?v=" + [DateTimeOffset]::Now.ToUnixTimeSeconds())
