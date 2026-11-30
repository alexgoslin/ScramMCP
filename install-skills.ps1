# Copies the Scram skills (the skills folder next to this script) into the folders AI apps read
# your personal skills from, on Windows:
#   the ChatGPT desktop app and OpenAI's Codex:  %USERPROFILE%\.agents\skills
#   Claude Code:                                 %USERPROFILE%\.claude\skills  (or $env:CLAUDE_CONFIG_DIR\skills)
# (The Claude app and claude.ai keep skills in your account instead: upload the ZIPs there.)
#
# Usage, in PowerShell from this folder:
#   powershell -ExecutionPolicy Bypass -File install-skills.ps1               both
#   powershell -ExecutionPolicy Bypass -File install-skills.ps1 chatgpt       ChatGPT and Codex only
#   powershell -ExecutionPolicy Bypass -File install-skills.ps1 claude-code
#
# An older copy of a Scram skill is replaced. A folder with the same name that isn't a Scram
# skill is left alone. Restart the app afterwards.

param([ValidateSet("all", "chatgpt", "claude-code")][string]$Which = "all")
$ErrorActionPreference = "Stop"
$src = Join-Path $PSScriptRoot "skills"

function Install-Into([string]$dest) {
  New-Item -ItemType Directory -Force -Path $dest | Out-Null
  foreach ($dir in Get-ChildItem -Directory $src) {
    $name = $dir.Name
    if (-not (Test-Path (Join-Path $dir.FullName "SKILL.md"))) { continue }
    $target = Join-Path $dest $name
    if (Test-Path $target) {
      $md = Join-Path $target "SKILL.md"
      $ours = (Test-Path $md) -and (Select-String -Path $md -Pattern "^name: $([regex]::Escape($name))$" -Quiet)
      if (-not $ours) { Write-Host "  skipped ${name}: $target exists and isn't a Scram skill"; continue }
      Remove-Item -Recurse -Force $target
    }
    Copy-Item -Recurse $dir.FullName $target
    Write-Host "  $name"
  }
}

if ($Which -in "all", "chatgpt") {
  $dest = Join-Path $HOME ".agents\skills"
  Write-Host "The ChatGPT desktop app and Codex (${dest}):"
  Install-Into $dest
}
if ($Which -in "all", "claude-code") {
  $base = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { Join-Path $HOME ".claude" }
  $dest = Join-Path $base "skills"
  Write-Host "Claude Code (${dest}):"
  Install-Into $dest
}
Write-Host "Done. Restart the ChatGPT app (or start a new Codex or Claude Code session) to use them."
