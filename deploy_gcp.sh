#!/bin/bash

# Configuration
PROJECT_ID=$(gcloud config get-value project)
REGION="us-central1"
SERVICE_NAME_BACKEND="trendscribe-backend"
SERVICE_NAME_FRONTEND="trendscribe-frontend"

echo "🚀 Starting Deployment for TrendScribe AI OS..."

# 1. Deploy Backend
echo "📦 Deploying Backend from source..."
cd backend
gcloud run deploy $SERVICE_NAME_BACKEND \
  --source . \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated \
  --set-env-vars="GEMINI_API_KEY=$(grep GEMINI_API_KEY .env | cut -d '=' -f2),APIFY_API_TOKEN=$(grep APIFY_API_TOKEN .env | cut -d '=' -f2)"

# Get backend URL
BACKEND_URL=$(gcloud run services describe $SERVICE_NAME_BACKEND --platform managed --region $REGION --format 'value(status.url)')
echo "✅ Backend deployed at: $BACKEND_URL"

# 2. Deploy Frontend
echo "📦 Deploying Frontend from source..."
cd ../frontend
gcloud run deploy $SERVICE_NAME_FRONTEND \
  --source . \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated \
  --set-env-vars="NEXT_PUBLIC_API_URL=$BACKEND_URL"

FRONTEND_URL=$(gcloud run services describe $SERVICE_NAME_FRONTEND --platform managed --region $REGION --format 'value(status.url)')

echo "🎉 DEPLOYMENT COMPLETE!"
echo "------------------------------------------------"
echo "Frontend: $FRONTEND_URL"
echo "Backend:  $BACKEND_URL"
echo "------------------------------------------------"
