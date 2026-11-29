<#
  =====================================================================
  make-cards.ps1: copies the notebook's cards into the game.

  The almanac shows each plant's and zombie's big ASCII picture and its
  card text. Those live in the design notebook (plants/*.md and
  zombies.md), so this script reads them and writes js/cards.js. That
  way the notebook stays the one place to change a card.

  Run it from the project folder after changing a card:
      powershell -ExecutionPolicy Bypass -File tools\make-cards.ps1

  How it reads a card: a heading "### Name (anything)" starts a card;
  the first ``` block after it is the picture, and the lines starting
  with "- " (or "Look:" / "Your drawing:") are the card text.
  =====================================================================
#>
$root = Split-Path -Parent $PSScriptRoot
$files = @('plants\base.md', 'plants\fusions.md', 'plants\ultra.md', 'zombies.md')
$cards = [ordered]@{}

foreach ($f in $files) {
  $lines = Get-Content -Encoding UTF8 (Join-Path $root $f)
  $name = $null; $art = $null; $text = $null; $inArt = $false
  foreach ($line in $lines) {
    if ($line -match '^### (.+)$') {
      # "Mag-nut (Magnet-shroom + Wall-nut)" -> "Mag-nut";
      # "Bloomerang *(stats guessed)*" -> "Bloomerang"
      $name = ($Matches[1] -replace '\s*\*?\(.*$', '').Trim()
      $art = New-Object System.Collections.ArrayList
      $text = New-Object System.Collections.ArrayList
      $cards[$name] = @{ art = $art; text = $text }
      $inArt = $false
      $artDone = $false
      continue
    }
    if (-not $name) { continue }
    if ($line -match '^## ') { $name = $null; continue }
    if ($line.StartsWith('```')) {
      if ($inArt) { $inArt = $false; $artDone = $true } elseif (-not $artDone) { $inArt = $true }
      continue
    }
    if ($inArt) { [void]$art.Add($line); continue }
    if ($line -match '^- (.+)$' -or $line -match '^(Look.+|Your drawing.+)$') {
      [void]$text.Add(($Matches[1] -replace '\*\*', '' -replace '\*', ''))
    }
  }
}

$json = $cards | ConvertTo-Json -Depth 5
$out = @"
/* =====================================================================
   cards.js: MADE BY tools/make-cards.ps1, don't edit it by hand.

   Every plant's and zombie's big picture and card text, copied from the
   design notebook (plants/*.md and zombies.md) for the almanac. Change
   the notebook, then run the script again.
   ===================================================================== */

const CARDS = $json;
"@
[System.IO.File]::WriteAllText((Join-Path $root 'js\cards.js'), $out, (New-Object System.Text.UTF8Encoding $false))
Write-Output "Wrote $($cards.Count) cards to js\cards.js"
