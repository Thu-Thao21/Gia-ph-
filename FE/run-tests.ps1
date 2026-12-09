# Usage: .\run-tests.ps1 rbac login   |   .\run-tests.ps1 sprint1
$env:BASE_URL = "http://localhost:5173"
$env:API_URL  = "http://localhost:8010"
if (-not $env:LL_EMAIL)         { $env:LL_EMAIL         = Read-Host "Email truong ho" }
if (-not $env:LL_PASSWORD)      { $env:LL_PASSWORD      = Read-Host "Mat khau truong ho" }
if (-not $env:LL_USERNAME)      { $env:LL_USERNAME      = Read-Host "Username member" }
if (-not $env:LL_USER_PASSWORD) { $env:LL_USER_PASSWORD = Read-Host "Mat khau member" }
npx playwright test @args --headed --project=chromium --workers=1
