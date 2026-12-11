# Tiny static file server for the Marilyn bridge (so Chrome remembers the micro:bit permission).
# Optional: -Port to use another port.
param([int]$Port = 8766)
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$types = @{ '.html' = 'text/html; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'; '.mjs' = 'text/javascript; charset=utf-8'; '.css' = 'text/css; charset=utf-8';
            '.png' = 'image/png'; '.mp4' = 'video/mp4'; '.jpg' = 'image/jpeg'; '.svg' = 'image/svg+xml'; '.wav' = 'audio/wav'; '.mp3' = 'audio/mpeg'; '.json' = 'application/json'; '.txt' = 'text/plain; charset=utf-8' }
$l = New-Object System.Net.HttpListener
$l.Prefixes.Add("http://localhost:$Port/")
$l.Start()
while ($true) {
  $c = $l.GetContext()
  try {
    $name = [Uri]::UnescapeDataString($c.Request.Url.LocalPath.TrimStart('/'))
    if ($name -eq '') { $name = 'bridge.html' }
    $ok = ($name -match '^[\w\-]+(/[\w\-\.]+)*\.[\w]+$|^[\w\-\.]+$') -and ($name -notmatch '\.\.')
    $path = Join-Path $root ($name -replace '/', '\')
    if ($ok -and (Test-Path $path -PathType Leaf)) {
      $bytes = [IO.File]::ReadAllBytes($path)
      $ext = [IO.Path]::GetExtension($path).ToLower()
      $c.Response.ContentType = if ($types.ContainsKey($ext)) { $types[$ext] } else { 'application/octet-stream' }
      $c.Response.AddHeader('Cache-Control', 'no-store')
      $c.Response.ContentLength64 = $bytes.Length
      $c.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else { $c.Response.StatusCode = 404 }
  } catch { try { $c.Response.StatusCode = 500 } catch {} }
  try { $c.Response.Close() } catch {}
}
