$ErrorActionPreference = "Stop"
$Node = Join-Path $env:USERPROFILE ".cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
& $Node ".\tools\source-audit.js"
