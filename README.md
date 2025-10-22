# Dhanvv Healthcare Microservices

## 🏥 Overview

Dhanvv Healthcare is a **TRUE MICROSERVICES** architecture consisting of 6 completely independent healthcare administration modules. Each module is a **standalone application** that can run, be developed, and deployed independently without ANY dependencies on other modules.

## 🎯 Architecture Philosophy

**TRUE MICROSERVICES** means:
- ✅ Each module is in its own root-level folder
- ✅ Each module has its own `package.json`, dependencies, and configuration
- ✅ Each module can run independently with `cd [module] && npm run dev`
- ✅ Zero cross-module dependencies (no shared packages or workspaces)
- ✅ All shared code is **copied locally** into each module
- ✅ Modules can be deleted without affecting others

## 📦 Available Modules

### 1. **Patients Portal** (`patients/`)
- Patient administration and management
- Simple single-page interface
- **Users:** `superadmin/admin123`, `patientadmin/admin123`, `patientuser/admin123`

### 2. **Super Admin Portal** (`super-admin/`)
- System-wide administration
- 6 sub-pages: System Dashboard, Users, Activity Logs, Settings, Support Tickets, Payments
- **Users:** `superadmin/admin123`, `sectionadmin/admin123`

### 3. **Hospitals Portal** (`hospitals/`)
- Hospital information and operations management
- **Users:** `superadmin/admin123`, `hospitaladmin/admin123`, `hospitaluser/admin123`

### 4. **Doctors Portal** (`doctors/`)
- Doctor profiles and administration
- **Users:** `superadmin/admin123`, `doctoradmin/admin123`

### 5. **Pharmacy Portal** (`pharmacy/`)
- Pharmacy and medicine management
- 6 sub-pages: Overview, Inventory, Prescriptions, Deliveries, Payments, Communications
- **Users:** `superadmin/admin123`, `pharmacyadmin/admin123`, `pharmacyuser/admin123`

### 6. **Laboratories Portal** (`laboratories/`)
- Laboratory operations and data management
- **Users:** `superadmin/admin123`, `labadmin/admin123`

## 🚀 Getting Started

### Run Any Module Independently

Each module is completely standalone. To run any module:

```bash
# Run Patients module
cd patients
npm run dev

# Run Super Admin module
cd super-admin
npm run dev

# Run any other module
cd [module-name]
npm run dev
```

Each module will start on **port 5000** (one at a time).

### Install Dependencies (if needed)

```bash
cd [module-name]
npm install
```

## 🎨 Design System

All modules share a consistent **elegant purple/violet theme**:

- **Primary Colors:** Violet (#8B5CF6), Purple (#9333EA)
- **Gradients:** Sophisticated purple/violet gradients throughout
- **Sidebar:** Dark slate (#1e293b) with violet accents
- **Components:** Consistent styling across all interactive elements

## 🔐 Authentication

Each module has its own **local authentication** using dummy data:

- **Shared Users:** `superadmin/admin123` works across all modules
- **Module-Specific Users:** Each module has its own admin/user accounts
- **Role-Based Access:** Admin vs User permissions per module
- **Local Storage:** Authentication state stored per module

## 📁 Module Structure

Each module follows the same structure:

```
[module-name]/
├── src/
│   ├── components/        # UI components (DataTable, Layout, ProtectedRoute)
│   ├── contexts/          # AuthContext for authentication
│   ├── data/              # Dummy data specific to this module
│   ├── pages/             # Page components (Login, main pages)
│   ├── utils/             # Utilities (if any)
│   ├── App.jsx            # Main app component with routing
│   ├── main.jsx           # Entry point
│   └── index.css          # Tailwind CSS imports
├── public/                # Static assets
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
└── postcss.config.js      # PostCSS configuration
```

## 🔧 Technology Stack

- **Frontend:** React 19.1.1
- **Build Tool:** Vite 7.1.7
- **Styling:** Tailwind CSS 4.1.14
- **Routing:** React Router DOM 7.9.4
- **Icons:** Lucide React 0.545.0
- **Language:** JavaScript (ES Modules)

## 🧪 Testing a Module

To test any module:

1. **Navigate to the module:**
   ```bash
   cd [module-name]
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser** (Replit will show preview automatically)

4. **Login with credentials:**
   - Use `superadmin/admin123` or module-specific credentials
   - Test different user roles to verify permissions

5. **Test functionality:**
   - View data tables
   - Test CRUD operations (if admin)
   - Navigate between pages (for multi-page modules)

## ➕ Adding a New Module

To add a new module to this microservices system:

1. **Create a new folder** at the root level:
   ```bash
   mkdir my-new-module
   ```

2. **Copy from an existing module:**
   ```bash
   # Copy structure from patients (simple) or super-admin (multi-page)
   cp -r patients/* my-new-module/
   ```

3. **Customize the module:**
   - Update `package.json` name
   - Modify `AuthContext.jsx` with module-specific users
   - Create/update page components in `src/pages/`
   - Update dummy data in `src/data/`
   - Customize `Layout.jsx` and `App.jsx`

4. **Install dependencies:**
   ```bash
   cd my-new-module
   npm install
   ```

5. **Run independently:**
   ```bash
   npm run dev
   ```

## 🗑️ Removing a Module

To remove any module:

```bash
# Simply delete the module folder
rm -rf [module-name]
```

Other modules will continue to work independently!

## 🔑 Default Credentials

### Universal Access
- **Username:** `superadmin`
- **Password:** `admin123`
- **Access:** All modules

### Module-Specific Admins
- Patients: `patientadmin/admin123`
- Hospitals: `hospitaladmin/admin123`
- Doctors: `doctoradmin/admin123`
- Pharmacy: `pharmacyadmin/admin123`
- Laboratories: `labadmin/admin123`

## 📝 Notes

- **Port 5000:** All modules run on port 5000 (run one at a time)
- **Independent Data:** Each module has its own dummy data
- **No Coupling:** Modules have zero dependencies on each other
- **Scalable:** Easy to add/remove modules
- **Production Ready:** Each module can be deployed independently

## 🎯 Business Use Cases

This architecture allows:
- 🏢 **Selective Deployment:** Deploy only the modules you need
- 🔄 **Independent Updates:** Update one module without affecting others
- 👥 **Team Autonomy:** Different teams can work on different modules
- 📈 **Scalable Growth:** Add new modules as business needs grow
- 💰 **Cost Effective:** Run only what you need

---

Built with ❤️ using React, Vite, and Tailwind CSS
