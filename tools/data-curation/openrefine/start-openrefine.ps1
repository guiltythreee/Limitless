param(
  [string]$OpenRefineHome = $env:OPENREFINE_HOME,
  [int]$Port = 3333
)
$ErrorActionPreference = "Stop"

if (-not $OpenRefineHome) {
  throw "Set OPENREFINE_HOME to the extracted official OpenRefine 3.10.0 folder. Download it from https://openrefine.org/download.html."
}
$exe = Join-Path $OpenRefineHome "openrefine.exe"
$cmd = Join-Path $OpenRefineHome "refine.bat"
if (Test-Path $exe) { $launcher = $exe }
elseif (Test-Path $cmd) { $launcher = $cmd }
else { throw "Could not find openrefine.exe or refine.bat in OPENREFINE_HOME." }

$dataDir = Join-Path $env:USERPROFILE ".limitless-openrefine"
New-Item -ItemType Directory -Force -Path $dataDir | Out-Null
Write-Host "Starting local-only OpenRefine at http://127.0.0.1:$Port/"
Write-Host "Project data: $dataDir"
Write-Host "Do not bind this unauthenticated service to a public interface."
& $launcher -i 127.0.0.1 -p $Port -d $dataDir
