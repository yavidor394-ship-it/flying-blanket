# Marilyn - micro:bit to Ably bridge (no browser needed for the serial part).
# Reads "1" / "0" lines from the fan micro:bit over USB and publishes them to the Ably channel the phones listen on.
# Run with bridge.bat. Leave the window open.
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$cfg = Get-Content -Raw -Encoding UTF8 (Join-Path $here 'config.js')
$key = [regex]::Match($cfg, "ABLY_KEY\s*=\s*'([^']+)'").Groups[1].Value
$channel = [regex]::Match($cfg, "CHANNEL\s*=\s*'([^']+)'").Groups[1].Value
if (-not $channel) { $channel = 'marilyn:1' }
$url = 'https://rest.ably.io/channels/' + [uri]::EscapeDataString($channel) + '/messages'
$auth = @{
  Authorization     = 'Basic ' + [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($key))
  'X-Ably-ClientId' = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes('bridge-ps'))  # this app's key requires a named sender
}
$seq = 0
$logFile = Join-Path $here 'bridge.log'
function Log($t) { try { Add-Content -Path $logFile -Value ((Get-Date -Format 'HH:mm:ss.fff') + '  ' + $t) -ErrorAction Stop } catch { } }
Log 'bridge started'

function Send-Ably($name, $on) {
  $data = (@{ on = $on; seq = $script:seq } | ConvertTo-Json -Compress)
  $body = @{ name = $name; data = $data; encoding = 'json' } | ConvertTo-Json -Compress
  try { Invoke-RestMethod -Method Post -Uri $url -Headers $auth -ContentType 'application/json' -Body $body -TimeoutSec 5 | Out-Null; return $true }
  catch { Write-Host ("  Ably error: " + $_.Exception.Message) -ForegroundColor Red; return $false }
}

function Find-MicrobitPort {
  $dev = Get-CimInstance Win32_PnPEntity | Where-Object { $_.PNPDeviceID -match 'VID_0D28' -and $_.Name -match '\((COM\d+)\)' } | Select-Object -First 1
  if ($dev) { return [regex]::Match($dev.Name, '\((COM\d+)\)').Groups[1].Value }
  return $null
}

$Host.UI.RawUI.WindowTitle = 'Marilyn bridge'
Write-Host "Marilyn bridge - channel $channel" -ForegroundColor Yellow
if (Send-Ably 'press' $false) { Write-Host 'Ably: connected' -ForegroundColor Green }

while ($true) {
  $com = Find-MicrobitPort
  if (-not $com) { Write-Host 'Waiting for the micro:bit (USB)...'; Start-Sleep 2; continue }
  $p = New-Object System.IO.Ports.SerialPort $com, 115200, 'None', 8, 'One'
  $p.ReadTimeout = 150; $p.NewLine = "`n"; $p.DtrEnable = $true
  try { $p.Open() } catch { Log "$com busy"; Write-Host "$com is busy - close the Chrome page that connected to the micro:bit." -ForegroundColor Red; Start-Sleep 3; continue }
  Write-Host "micro:bit: connected on $com" -ForegroundColor Green; Log "connected $com"; $rx = 0; $lastLine = ''
  $on = $false; $lastBeat = [DateTime]::MinValue
  try {
    while ($true) {
      $line = $null
      try { $line = $p.ReadLine().Trim(); $rx++; if ($rx -le 5 -or $line -ne $lastLine) { Log ("rx: '$line'") }; $lastLine = $line } catch [System.TimeoutException] { }
      if ($line -eq '1' -or $line -eq '0') {
        $now = ($line -eq '1')
        if ($now -ne $on) {
          $on = $now; $seq++
          Send-Ably 'press' $on | Out-Null
          Write-Host ((Get-Date -Format 'HH:mm:ss') + '  ' + $(if ($on) { 'PRESS   - dress flies' } else { 'RELEASE - dress falls' })) -ForegroundColor Cyan
          $lastBeat = Get-Date
        }
      }
      # While held, a heartbeat every second keeps the phones' 3.5 s safety timer from dropping the press.
      if ($on -and ((Get-Date) - $lastBeat).TotalMilliseconds -gt 1000) { Send-Ably 'state' $true | Out-Null; $lastBeat = Get-Date }
    }
  } catch {
    Write-Host 'micro:bit disconnected' -ForegroundColor Red; Log ('disconnected: ' + $_.Exception.Message)
    if ($on) { $seq++; Send-Ably 'press' $false | Out-Null }
  } finally { try { $p.Close() } catch { } }
  Start-Sleep 2
}
