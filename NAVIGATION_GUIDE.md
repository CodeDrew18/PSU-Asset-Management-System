# PSU Asset Management System - Navigation Guide

## Initial Setup Steps

### 1. Database Setup (First Time Only)
1. **Start XAMPP**
   - Open XAMPP Control Panel
   - Click "Start" for Apache and MySQL

2. **Access phpMyAdmin**
   - Open your browser and go to: `http://localhost/phpmyadmin`

3. **Create Database**
   - Click "New" in the left sidebar
   - Database name: `psu_asset_management`
   - Collation: `utf8mb4_general_ci`
   - Click "Create"

4. **Run SQL Scripts** (In Order)
   - Select your database `psu_asset_management`
   - Click "SQL" tab
   - Open `scripts/001_create_database.sql` from the project folder
   - Copy and paste the content into the SQL text area
   - Click "Go" to execute
   - Repeat for `scripts/002_seed_data.sql`

### 2. Application Setup
1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Access Application**
   - Open browser: `http://localhost:3000`

---

## Using the System

### A. Login / Sign Up

#### **New Users - Sign Up**
1. Go to: `http://localhost:3000/signup`
2. Fill in the registration form:
   - Full Name
   - Email (use @psu.edu.ph format)
   - Phone Number (optional)
   - Department (optional)
   - Select Role: Viewer, Custodian, or Department Head
   - Create password (min 6 characters)
   - Confirm password
3. Click "Create Account"
4. You'll be redirected to login page

#### **Existing Users - Login**
1. Go to: `http://localhost:3000/login`
2. Enter your email and password
3. Click "Sign In"

**Demo Accounts Available:**
- Admin: `admin@psu.edu.ph` / `admin123`
- Department Head: `dept.head@psu.edu.ph` / `admin123`
- Custodian: `custodian@psu.edu.ph` / `admin123`

---

### B. Main Navigation (After Login)

The system has a sidebar navigation with the following sections:

#### **1. Dashboard** (`/dashboard`)
- **What you see:**
  - Total assets count
  - Assets in use vs available
  - Maintenance due (next 30 days)
  - Total portfolio value
  - Recent maintenance activities
  - Upcoming maintenance schedule
  - Assets by category (chart)
  - Assets by department (chart)
- **Use for:** Quick overview of entire system

#### **2. Assets** (`/dashboard/assets`)
- **What you see:**
  - Complete list of all assets
  - Search functionality (by name, code, category)
  - Filter by status (Available, In Use, Under Maintenance, etc.)
  - Asset details: name, code, category, location, value, condition
- **Actions available:**
  - View asset details
  - Edit asset information (admin/custodian)
  - Add new assets (admin/custodian)
  - Update asset status
  - Delete assets (admin only)
- **Use for:** Managing and tracking all equipment

#### **3. Maintenance** (`/dashboard/maintenance`)
- **What you see:**
  - All maintenance records
  - Scheduled maintenance tasks
  - Filter by status (Scheduled, In Progress, Completed)
  - Filter by priority (Low, Medium, High, Critical)
- **Actions available:**
  - Schedule new maintenance
  - Update maintenance status
  - Add maintenance notes
  - Record costs
  - Assign custodians
- **Use for:** Tracking repairs and preventive maintenance

#### **4. Departments** (`/dashboard/departments`)
- **What you see:**
  - List of all departments
  - Number of assets per department
  - Department head information
  - Contact details
- **Actions available:**
  - Add new departments (admin)
  - Edit department info (admin/dept head)
  - View department assets
  - Assign assets to departments
- **Use for:** Organizing assets by department

#### **5. Users** (`/dashboard/users` - Admin Only)
- **What you see:**
  - All registered users
  - User roles and status
  - Department assignments
  - Contact information
- **Actions available:**
  - Create new users
  - Edit user roles
  - Activate/deactivate accounts
  - Reset passwords
  - Assign to departments
- **Use for:** User management and access control

---

### C. Common Workflows

#### **Adding a New Asset**
1. Go to **Assets** section
2. Click "Add Asset" button
3. Fill in details:
   - Asset name
   - Asset code (unique identifier)
   - Category
   - Acquisition date
   - Purchase cost
   - Current location
   - Department
   - Condition
   - Description
4. Click "Save"

#### **Scheduling Maintenance**
1. Go to **Maintenance** section
2. Click "Schedule Maintenance"
3. Select asset from dropdown
4. Choose maintenance type (Preventive/Corrective/Inspection)
5. Set scheduled date
6. Set priority level
7. Add description
8. Assign custodian (optional)
9. Click "Save"

#### **Updating Asset Status**
1. Go to **Assets** section
2. Click on an asset
3. Click "Edit" button
4. Change status (Available → In Use, etc.)
5. Update location if needed
6. Add notes
7. Click "Save"

#### **Generating Reports**
1. Go to desired section (Assets, Maintenance, etc.)
2. Apply filters as needed
3. Use export button to download data
4. Reports include: Asset inventory, Maintenance history, Department summary

---

### D. Role-Based Access

**Admin:**
- Full access to all features
- Can manage users, departments, assets, and maintenance
- Can delete records
- Access to all reports

**Department Head:**
- Manage assets in their department
- View all assets
- Schedule maintenance for their assets
- View reports for their department

**Custodian:**
- Add and edit assets
- Perform maintenance tasks
- Update maintenance status
- View assigned maintenance

**Viewer:**
- Read-only access
- View assets and maintenance
- Cannot add, edit, or delete

---

### E. Tips for Navigation

1. **Use Search:** Type in the search bar to quickly find assets
2. **Apply Filters:** Narrow down results by status, category, department
3. **Breadcrumbs:** Use the breadcrumb trail at the top to navigate back
4. **Sidebar:** Click on any menu item to switch sections
5. **User Menu:** Click your profile icon (top right) to logout or view profile
6. **Notifications:** Check bell icon for maintenance alerts and updates

---

## Troubleshooting

**Can't login?**
- Check if XAMPP MySQL is running
- Verify database is created
- Try demo accounts first

**Assets not showing?**
- Ensure seed data script ran successfully
- Check if you have proper role permissions

**Maintenance not scheduling?**
- Verify asset exists in database
- Check if date is in the future
- Ensure required fields are filled

**Need help?**
- Contact your system administrator
- Check activity logs for errors
- Verify environment variables in `.env.local`
