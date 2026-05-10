# TrendScribe AI OS - GCP Deployment Script (Windows PowerShell)
# Robust Absolute Path Version

$scriptPath = $PSScriptRoot
if (-not $scriptPath) { $scriptPath = Get-Location }

# 1. Configuration
$PROJECT_ID = gcloud config get-value project
$REGION = "us-central1"
$SERVICE_NAME_BACKEND = "trendscribe-backend"
$SERVICE_NAME_FRONTEND = "trendscribe-frontend"

Write-Host ">>> Starting Deployment for TrendScribe AI OS..." -ForegroundColor Cyan

# 2. Deploy Backend
Write-Host ">>> Step 1: Deploying Backend from source..." -ForegroundColor Yellow
$backendDir = Join-Path $scriptPath "backend"
Set-Location $backendDir -ErrorAction Stop

# Extract env vars from .env file
if (Test-Path .env) {
    $envContent = Get-Content .env
    $geminiKey = ($envContent | Select-String "GEMINI_API_KEY").ToString().Split('=')[1].Trim()
    $apifyToken = ($envContent | Select-String "APIFY_API_TOKEN").ToString().Split('=')[1].Trim()
} else {
    Write-Error "CRITICAL: .env file not found in backend directory!"
    exit
}

gcloud run deploy $SERVICE_NAME_BACKEND `
  --source . `
  --platform managed `
  --region $REGION `
  --allow-unauthenticated `
  --set-env-vars="GEMINI_API_KEY=$geminiKey,APIFY_API_TOKEN=$apifyToken"

# Get backend URL
$BACKEND_URL = gcloud run services describe $SERVICE_NAME_BACKEND --platform managed --region $REGION --format 'value(status.url)'
Write-Host "[SUCCESS] Backend deployed at: $BACKEND_URL" -ForegroundColor Green

# 3. Deploy Frontend
Write-Host "`n>>> Step 2: Deploying Frontend from source..." -ForegroundColor Yellow
$frontendDir = Join-Path $scriptPath "frontend"
Set-Location $frontendDir -ErrorAction Stop

gcloud run deploy $SERVICE_NAME_FRONTEND `
  --source . `
  --platform managed `
  --region $REGION `
  --allow-unauthenticated `
  --set-env-vars="NEXT_PUBLIC_API_URL=$BACKEND_URL" `
  --set-build-env-vars="NEXT_PUBLIC_API_URL=$BACKEND_URL"

$FRONTEND_URL = gcloud run services describe $SERVICE_NAME_FRONTEND --platform managed --region $REGION --format 'value(status.url)'

Write-Host "`n🎉 DEPLOYMENT COMPLETE!" -ForegroundColor Cyan
Write-Host "------------------------------------------------"
Write-Host "Frontend URL: $FRONTEND_URL"
Write-Host "Backend URL:  $BACKEND_URL"
Write-Host "------------------------------------------------"

# Return to root
Set-Location $scriptPath
