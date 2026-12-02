param([string]$Message = "sync changes")
$ErrorActionPreference = "Stop"
$repo = $PSScriptRoot
git -C $repo add -A
git -C $repo diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
    git -C $repo commit -m $Message
}
git -C $repo pull --rebase origin main
git -C $repo push origin main
