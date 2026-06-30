$ErrorActionPreference = "Stop"
$Node = Join-Path $env:USERPROFILE ".cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
& $Node ".\tools\run-vite.js" "build" "--config" "source/vite.config.js"
