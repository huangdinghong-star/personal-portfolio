$ErrorActionPreference = "Stop"
$Node = Join-Path $env:USERPROFILE ".cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
& $Node ".\tools\run-vite.js" "--config" "source/vite.config.js" "--host" "127.0.0.1"
