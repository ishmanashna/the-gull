param([switch]$Cheats)

$ErrorActionPreference = 'Stop'
$gameRoot = $PSScriptRoot
if (-not [IO.File]::Exists((Join-Path $gameRoot 'index.html'))) {
    throw 'Keep the game folder beside PLAY.bat.'
}
$filePrefix = $gameRoot + [IO.Path]::DirectorySeparatorChar
$sha = [Security.Cryptography.SHA256]::Create()
try {
    $instance = [Convert]::ToBase64String($sha.ComputeHash([Text.Encoding]::UTF8.GetBytes($gameRoot.ToUpperInvariant())))
} finally {
    $sha.Dispose()
}

function Open-Game($address) {
    $url = if ($Cheats) { $address + '?test' } else { $address }
    Write-Host $url
    if ($env:GULL_DELIVERY_NO_BROWSER -ne '1') { Start-Process $url }
}

# Prefer the same origin on each launch so browser saves carry across sessions.
$listener = [Net.HttpListener]::new()
$address = $null
foreach ($port in 32140..32159) {
    $candidate = "http://127.0.0.1:${port}/"
    $listener.Prefixes.Clear()
    $listener.Prefixes.Add($candidate)
    try {
        $listener.Start()
        $address = $candidate
        break
    } catch [Net.HttpListenerException] {
        try {
            $probe = Invoke-WebRequest ($candidate + '__gull_launcher') -UseBasicParsing -TimeoutSec 1
            if ($probe.Content -ceq $instance) {
                Open-Game $candidate
                exit 0
            }
        } catch {
            # Another program is using this port. Try the next one.
        }
    }
}
if (-not $address) { throw 'Could not find a local port to start the game.' }

$types = @{
    '.html' = 'text/html; charset=utf-8'
    '.js' = 'text/javascript; charset=utf-8'
    '.css' = 'text/css; charset=utf-8'
    '.json' = 'application/json'
    '.png' = 'image/png'
    '.webp' = 'image/webp'
    '.svg' = 'image/svg+xml'
    '.ogg' = 'audio/ogg'
    '.mp3' = 'audio/mpeg'
    '.glb' = 'model/gltf-binary'
    '.ttf' = 'font/ttf'
    '.txt' = 'text/plain; charset=utf-8'
}

function Send-GameFile($context) {
    $request = $context.Request
    $response = $context.Response
    if ($request.HttpMethod -notin 'GET', 'HEAD') {
        $response.StatusCode = 405
        $response.Headers['Allow'] = 'GET, HEAD'
        return
    }
    $path = [Uri]::UnescapeDataString($request.Url.AbsolutePath).TrimStart('/')
    if ($path -ceq '__gull_launcher') {
        $bytes = [Text.Encoding]::ASCII.GetBytes($instance)
        $response.ContentType = 'text/plain'
        $response.ContentLength64 = $bytes.Length
        if ($request.HttpMethod -eq 'GET') { $response.OutputStream.Write($bytes, 0, $bytes.Length) }
        return
    }
    if ($path -eq '') { $path = 'index.html' }
    if ($path -match '[:\\\x00-\x1f]') {
        $response.StatusCode = 400
        return
    }
    $file = [IO.Path]::GetFullPath((Join-Path $gameRoot $path))
    if (-not $file.StartsWith($filePrefix, [StringComparison]::OrdinalIgnoreCase) -or -not [IO.File]::Exists($file)) {
        $response.StatusCode = 404
        return
    }

    $extension = [IO.Path]::GetExtension($file)
    $response.ContentType = if ($types.ContainsKey($extension)) { $types[$extension] } else { 'application/octet-stream' }
    $response.Headers['Accept-Ranges'] = 'bytes'
    $stream = [IO.File]::OpenRead($file)
    try {
        $first = 0
        $last = $stream.Length - 1
        $range = $request.Headers['Range']
        if ($range -match '^bytes=(\d{0,18})-(\d{0,18})$' -and ($Matches[1] -or $Matches[2])) {
            if ($Matches[1]) {
                $first = [long]$Matches[1]
                if ($Matches[2]) { $last = [Math]::Min($last, [long]$Matches[2]) }
            } else {
                $first = [Math]::Max(0L, $stream.Length - [long]$Matches[2])
            }
            if ($first -gt $last) {
                $response.StatusCode = 416
                $response.Headers['Content-Range'] = "bytes */$($stream.Length)"
                return
            }
            $response.StatusCode = 206
            $response.Headers['Content-Range'] = "bytes $first-$last/$($stream.Length)"
        }
        $remaining = $last - $first + 1
        $response.ContentLength64 = $remaining
        if ($request.HttpMethod -eq 'HEAD') { return }
        if ($response.StatusCode -eq 200) {
            $stream.CopyTo($response.OutputStream)
            return
        }
        $stream.Position = $first
        $buffer = [byte[]]::new(65536)
        while ($remaining -gt 0) {
            $count = $stream.Read($buffer, 0, [int][Math]::Min($remaining, $buffer.Length))
            if ($count -eq 0) { break }
            $response.OutputStream.Write($buffer, 0, $count)
            $remaining -= $count
        }
    } finally {
        $stream.Dispose()
    }
}

try {
    Open-Game $address
    Write-Host 'Leave this window open while playing. Close it when you are done.'
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        try {
            Send-GameFile $context
        } catch {
            # Closing a browser tab can interrupt an asset download.
            $context.Response.Abort()
        } finally {
            $context.Response.Close()
        }
    }
} finally {
    $listener.Close()
}
