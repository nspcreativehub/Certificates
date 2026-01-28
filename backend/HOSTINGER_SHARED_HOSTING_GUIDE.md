# Deploying FastAPI Backend on Hostinger Shared Hosting

## Prerequisites
- Hostinger Business or Premium plan (with Python App support)
- Access to hPanel

---

## Step 1: Create a Python App in hPanel

1. Log in to **hPanel** (https://hpanel.hostinger.com)
2. Go to **Websites** → Select your domain
3. Find **"Advanced"** → **"Website"** → **"Setup Python App"**
4. Click **"Create Application"**
5. Configure:
   - **Python Version**: 3.9 or higher
   - **Application Root**: `backend` (or wherever you want to put the files)
   - **Application URL**: Choose a subdomain like `api.yourdomain.com` or path like `yourdomain.com/api`
   - **Application Startup File**: `passenger_wsgi.py`
   - **Application Entry Point**: `application`

6. Click **Create**

---

## Step 2: Upload Your Files

1. Go to **File Manager** in hPanel
2. Navigate to the folder created for your Python app (e.g., `/home/username/domains/yourdomain.com/backend/`)
3. Upload ALL files from your `backend/` folder:
   - `main.py`
   - `config.py`
   - `database.py`
   - `models.py`
   - `schemas.py`
   - `passenger_wsgi.py` ← **Important!**
   - `requirements.txt`
   - `routes/` folder
   - `services/` folder
   - `assets/` folder
   - `.env` file (create this with your secrets)

---

## Step 3: Create .env File

Create a `.env` file in your backend folder with:

```env
SECRET_KEY=your-super-secret-key-change-this
MONGODB_URI=mongodb+srv://verifyapp:CzGg2MoyQXw6cFpz@certificates.8vymkms.mongodb.net/certificate_verification?retryWrites=true&w=majority&appName=Certificates
FRONTEND_URL=https://your-frontend-domain.vercel.app
ONLINE_VERIFY_URL=https://your-frontend-domain.vercel.app
BASE_URL=https://api.yourdomain.com
```

---

## Step 4: Install Dependencies

1. In hPanel, go back to **"Setup Python App"**
2. Find your app and click **"Enter Virtual Environment"** (or use SSH)
3. Run:
   ```bash
   pip install -r requirements.txt
   ```
4. Click **"Restart"** on your Python app

---

## Step 5: Verify Deployment

1. Visit your API URL: `https://api.yourdomain.com/health`
2. You should see: `{"status": "healthy"}`

---

## Step 6: Update Frontend Environment

After deploying the backend, update your Vercel frontend with the correct API URL:

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add: `NEXT_PUBLIC_API_URL` = `https://api.yourdomain.com`
3. Redeploy the frontend

---

## Troubleshooting

### Error: "Application Error" or 500
- Check the error logs in hPanel → Setup Python App → Logs
- Make sure all files are uploaded correctly
- Verify `.env` file exists with correct values

### Error: "Module not found"
- SSH into the server and run `pip install -r requirements.txt` again
- Make sure you're in the virtual environment

### CORS Issues
- The backend already allows `localhost:3000` and your Vercel URL
- If you need to add more origins, edit `main.py` → `allow_origins` list

---

## File Structure on Hostinger

```
/home/username/domains/yourdomain.com/backend/
├── main.py
├── config.py
├── database.py
├── models.py
├── schemas.py
├── passenger_wsgi.py
├── requirements.txt
├── .env
├── routes/
│   ├── __init__.py
│   ├── auth.py
│   ├── certificates.py
│   └── verify.py
├── services/
│   ├── __init__.py
│   ├── cert_id.py
│   ├── pdf_generator.py
│   └── qr_generator.py
├── assets/
│   └── (your stamp/logo images)
└── storage/
    └── certificates/
        └── (generated PDFs will be stored here)
```
