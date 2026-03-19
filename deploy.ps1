# Vinance Recipes — one-shot GitHub + npm publisher
# Usage: .\deploy.ps1 -GithubToken "ghp_xxx" -NpmOtp "123456"
# NpmOtp is optional (only needed if 2FA is enabled on npm)

param(
    [Parameter(Mandatory=$true)]
    [string]$GithubToken,
    [string]$NpmOtp = ""
)

$ErrorActionPreference = "Stop"
$RepoName = "vinance-recipes-skills"
$GithubUser = "Austinnui"

Write-Host "`n=== Vinance Recipes Deploy ===`n" -ForegroundColor Cyan

# ── 1. Create GitHub repo ───────────────────────────────────────────────────
Write-Host "1. Creating GitHub repo $GithubUser/$RepoName ..." -ForegroundColor Yellow

$headers = @{
    Authorization = "token $GithubToken"
    Accept = "application/vnd.github+json"
    "X-GitHub-Api-Version" = "2022-11-28"
}

$body = @{
    name        = $RepoName
    description = "ShipSwift for React/Next.js — 31 production-ready component recipes via MCP"
    private     = $false
    has_issues  = $true
    has_wiki    = $false
    auto_init   = $false
} | ConvertTo-Json

try {
    $repo = Invoke-RestMethod `
        -Uri "https://api.github.com/user/repos" `
        -Method POST `
        -Headers $headers `
        -Body $body `
        -ContentType "application/json"
    Write-Host "   Created: $($repo.html_url)" -ForegroundColor Green
} catch {
    $statusCode = $_.Exception.Response.StatusCode.value__
    if ($statusCode -eq 422) {
        Write-Host "   Repo already exists — will push to it." -ForegroundColor Yellow
    } else {
        Write-Host "   Error creating repo: $_" -ForegroundColor Red
        exit 1
    }
}

# ── 2. Push to GitHub ───────────────────────────────────────────────────────
Write-Host "2. Pushing to GitHub ..." -ForegroundColor Yellow

$remoteUrl = "https://$($GithubToken)@github.com/$GithubUser/$RepoName.git"

git remote remove origin 2>$null
git remote add origin $remoteUrl
git branch -M main
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "   Pushed: https://github.com/$GithubUser/$RepoName" -ForegroundColor Green
} else {
    Write-Host "   Push failed." -ForegroundColor Red
    exit 1
}

# ── 3. Publish to npm ───────────────────────────────────────────────────────
Write-Host "3. Publishing to npm ..." -ForegroundColor Yellow
Write-Host "   (You will be prompted to log in if not already authenticated)" -ForegroundColor Gray

if ($NpmOtp -ne "") {
    npm publish --otp $NpmOtp
} else {
    npm publish
}

if ($LASTEXITCODE -eq 0) {
    Write-Host "   Published: https://www.npmjs.com/package/vinance-recipes" -ForegroundColor Green
} else {
    Write-Host "   npm publish failed. Run 'npm login' first, then 'npm publish'." -ForegroundColor Red
}

Write-Host "`n=== Done! ===" -ForegroundColor Cyan
Write-Host "   GitHub : https://github.com/$GithubUser/$RepoName"
Write-Host "   npm    : https://www.npmjs.com/package/vinance-recipes"
Write-Host ""
