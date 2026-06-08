# ─────────────────────────────────────────────────────────────
# recolor-logo.ps1
# Recolors yellow pixels in RRBatmanLogo.png to #FDE311.
# Run this AFTER you have saved RRBatmanLogo.png into this folder.
#   Usage: Right-click → Run with PowerShell
#          Or: powershell -ExecutionPolicy Bypass -File .\recolor-logo.ps1
# ─────────────────────────────────────────────────────────────

Add-Type -AssemblyName System.Drawing

$inputPath = Join-Path $PSScriptRoot "RRBatmanLogo.png"

if (-not (Test-Path $inputPath)) {
    Write-Error "RRBatmanLogo.png not found in $PSScriptRoot. Save the file there first."
    pause
    exit 1
}

$bmp = [System.Drawing.Bitmap]::new($inputPath)

# Target color: #FDE311
$targetR = 0xFD   # 253
$targetG = 0xE3   # 227
$targetB = 0x11   #  17

$changed = 0

for ($y = 0; $y -lt $bmp.Height; $y++) {
    for ($x = 0; $x -lt $bmp.Width; $x++) {
        $px = $bmp.GetPixel($x, $y)
        # Detect yellow/gold pixels: high R, decent G, low B, not transparent
        if ($px.A -gt 10 -and $px.R -gt 160 -and $px.G -gt 100 -and $px.B -lt 120 `
            -and -not ($px.R -gt 200 -and $px.G -gt 200 -and $px.B -gt 200)) {
            $newColor = [System.Drawing.Color]::FromArgb($px.A, $targetR, $targetG, $targetB)
            $bmp.SetPixel($x, $y, $newColor)
            $changed++
        }
    }
}

# Save to a temp path first (can't overwrite while bitmap is open)
$tmpPath = $inputPath + ".tmp.png"
$bmp.Save($tmpPath, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()

Move-Item $tmpPath $inputPath -Force
Write-Host "Done! Changed $changed pixels to #FDE311 in RRBatmanLogo.png"
pause
