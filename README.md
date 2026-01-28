# Certificate Generation System

A professional certificate generation website with admin panel, PDF generation, and QR code verification.

## 🚀 Quick Start (Windows)

**The easiest way to run the project is using the included batch file:**

1.  Double-click `start.bat` in the project root.
2.  This will automatically start both the Backend (FastAPI) and Frontend (Next.js) servers.
3.  The browser should open automatically when ready.

---

## 🛠 Manual Setup & Run

### Prerequisites
- Python 3.9+
- Node.js 18+
- npm or yarn

### 1. Backend Setup

**Note:** If you encounter `passlib` errors, ensure `bcrypt==3.2.2` is installed.

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
pip install bcrypt==3.2.2  # Fix for passlib compatibility

# Run the server
uvicorn main:app --reload --port 8000
```

The backend will be available at `http://localhost:8000`
- API Docs: `http://localhost:8000/docs`
- Default admin: `admin@nspcreativehub.com` / `admin123`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 📁 Project Structure

```
Certificates/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt     # Python dependencies
│   ├── config.py           # Settings/configuration
│   ├── database.py         # SQLite database setup
│   ├── models.py           # SQLAlchemy models
│   ├── schemas.py          # Pydantic schemas
│   ├── routes/
│   │   ├── auth.py         # Authentication endpoints
│   │   ├── certificates.py # Certificate CRUD + PDF
│   │   └── verify.py       # Public verification
│   ├── services/
│   │   ├── cert_id.py      # Certificate ID generator
│   │   ├── qr_generator.py # QR code generation
│   │   └── pdf_generator.py# PDF certificate creation
│   └── storage/
│       └── certificates/   # Generated PDF files
│
└── frontend/
    ├── package.json
    ├── tailwind.config.js
    ├── next.config.js
    ├── app/
    │   ├── layout.js       # Root layout
    │   ├── page.js         # Home redirect
    │   ├── globals.css     # Tailwind styles
    │   ├── admin/
    │   │   ├── login/      # Admin login
    │   │   ├── dashboard/  # Stats dashboard
    │   │   ├── generate/   # Certificate form
    │   │   └── certificates/ # All certificates
    │   └── verify/
    │       └── [id]/       # Public verification
    └── lib/
        └── api.js          # API client
```

## 🔐 Default Credentials

| Email | Password |
|-------|----------|
| admin@nspcreativehub.com | admin123 |

## 📝 Features

### Admin Panel
- ✅ Secure JWT authentication
- ✅ Dashboard with statistics
- ✅ Certificate generation form
- ✅ Certificate list with search
- ✅ PDF download
- ✅ Certificate revocation

### Certificate
- ✅ Unique ID format: `NSP-CATEGORY-YEAR-NUMBER`
- ✅ Professional A4 PDF design
- ✅ Navy Blue + Gold color scheme
- ✅ QR code for verification
- ✅ Embedded seal and signature area

### Verification
- ✅ Public verification page
- ✅ Shows certificate details
- ✅ Valid/Invalid status
- ✅ Professional layout

## 🎨 Certificate ID Format

```
NSP-<CATEGORY>-<YEAR>-<AUTO_INCREMENT>

Categories:
- DEV  → Developer
- DATA → Data Analyst
- AIML → AI-ML

Examples:
- NSP-DEV-2025-0001
- NSP-DATA-2025-0042
- NSP-AIML-2025-0007
```

## 🚀 Deployment

### Backend (Render)

1. Create a new Web Service
2. Connect your GitHub repository
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add environment variables:
   - `SECRET_KEY`: Your secret key
   - `FRONTEND_URL`: Your frontend URL

### Frontend (Vercel)

1. Import your GitHub repository
2. Set framework preset to Next.js
3. Add environment variable:
   - `NEXT_PUBLIC_API_URL`: Your backend URL

## ⚠️ Legal Notice

This system generates **Training & Project Completion Certificates** issued by NSP Creative Hub. These are NOT:
- Government certificates
- University degrees
- Professional certifications

## 📄 License

MIT License - NSP Creative Hub
