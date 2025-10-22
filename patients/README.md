# Patients Portal - Standalone Microservice

A completely independent **Patients Management Portal** built with React, Vite, and Tailwind CSS.

## Features
- ✅ **Standalone Application** - Runs completely independently
- ✅ **No Dependencies** - No reliance on other modules or packages
- ✅ **Patient Management** - Add, edit, delete patient records
- ✅ **Role-Based Access** - Admin and User roles
- ✅ **Elegant UI** - Purple/violet administrative design

## Quick Start

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

The app will be available at http://localhost:5000

### Build for Production
```bash
npm run build
```

## Demo Credentials

- **Super Admin:** `superadmin` / `admin123` (Full access)
- **Patient Admin:** `patientadmin` / `admin123` (Full access)

## Architecture

This is a **microservice** - a completely self-contained application with:
- Own authentication system
- Own UI components (DataTable, Layout, etc.)
- Own data management
- Own routing and navigation
- Zero dependencies on external modules

## Tech Stack

- **React** 19.1.1
- **Vite** 7.1.7
- **Tailwind CSS** 4.1.14
- **React Router** 7.9.4
- **Lucide React** - Icons

## Structure

```
patients/
├── src/
│   ├── components/        # DataTable, Layout, ProtectedRoute
│   ├── contexts/          # AuthContext (authentication)
│   ├── data/              # Patient data
│   ├── pages/             # Login, Patients pages
│   ├── App.jsx            # Main app
│   ├── main.jsx           # Entry point
│   └── index.css          # Tailwind styles
├── package.json           # Dependencies
├── vite.config.js         # Vite configuration
└── index.html             # HTML template
```

## Deployment

This application can be deployed independently to:
- **Vercel**
- **Netlify**
- **AWS S3 + CloudFront**
- **Any static hosting**

Or run as a **Docker container**:
```bash
# Build
docker build -t patients-portal .

# Run
docker run -p 5000:5000 patients-portal
```

## License

MIT
