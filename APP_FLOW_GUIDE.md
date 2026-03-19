# Asset Management System - Complete Application Flow

## Overview
This document explains how the Asset Management System works from start to finish, including all user roles and their interactions with the system.

---

## 1. DATABASE SETUP (First Time Only)

### Step 1: Start XAMPP
- Open XAMPP Control Panel
- Start Apache and MySQL services
- Wait for both services to show green "Running" status

### Step 2: Create Database
- Open browser and go to: `http://localhost/phpmyadmin`
- Click "SQL" tab at the top
- Open `scripts/001_create_database.sql` file
- Copy and paste the entire SQL script
- Click "Go" button
- This creates:
  - Database named `asset_management`
  - All tables: users, assets, departments, categories, maintenance, notifications, activity_logs
  - Proper relationships and indexes

### Step 3: Add Initial Data
- Still in phpMyAdmin, make sure `asset_management` database is selected
- Click "SQL" tab again
- Open `scripts/002_seed_data.sql` file
- Copy and paste the entire SQL script
- Click "Go" button
- This adds:
  - Default departments (Admin, IT, Facilities, etc.)
  - Asset categories (Computers, Furniture, etc.)
  - Demo users with different roles
  - Sample assets
  - Sample maintenance schedules

### Step 4: Add Notifications (Optional)
- In phpMyAdmin SQL tab
- Open `scripts/003_add_notifications_data.sql` file
- Copy and paste the script
- Click "Go" button
- This adds sample notifications for testing

---

## 2. APPLICATION SETUP

### Step 1: Install Dependencies
```bash
npm install
```
This installs all required packages including:
- Next.js framework
- React components
- Database drivers (mysql2)
- Authentication libraries (bcryptjs, jsonwebtoken)
- Chart libraries (recharts)

### Step 2: Start Development Server
```bash
npm run dev
```
- Server starts on `http://localhost:3000`
- Open browser and navigate to this URL

---

## 3. USER AUTHENTICATION FLOW

### Initial Login Screen
- User sees the login page with PSU branding
- Two options: Login or Sign Up

### Login Process
1. User enters username and password
2. System validates credentials against database
3. Password is checked using bcrypt hashing
4. If valid:
   - JWT token is generated
   - Token stored in HTTP-only cookie
   - User redirected to dashboard
5. If invalid:
   - Error message displayed
   - User remains on login page

### Demo Accounts Available
```
Admin:
- Username: admin
- Password: admin123
- Access: Full system control

Department Head:
- Username: depthead
- Password: depthead123
- Access: Manage department assets and users

Custodian:
- Username: custodian
- Password: custodian123
- Access: Schedule and complete maintenance

Viewer:
- Username: viewer
- Password: viewer123
- Access: Read-only access
```

### Sign Up Process
1. User clicks "Sign Up" link
2. Fills out registration form:
   - Username (must be unique)
   - Email address
   - Password (hashed before storage)
   - Full name
   - Role (Viewer, Custodian, Department Head - Admin requires existing admin)
   - Department selection
3. System validates:
   - No duplicate username
   - Valid email format
   - All required fields filled
4. Account created with "active" status
5. User redirected to login page with success message

---

## 4. DASHBOARD (HOME PAGE)

### When User Logs In
- Dashboard displays based on user role
- Navigation sidebar shows available features
- Top bar shows:
  - System name and logo
  - Notifications bell icon
  - User profile menu

### Dashboard Components

#### Statistics Cards (Top Row)
- **Total Assets**: Count of all assets in system (or department)
- **Active Maintenance**: Number of scheduled/in-progress tasks
- **Due This Week**: Maintenance tasks due within 7 days
- **Asset Value**: Total monetary value of assets

#### Maintenance Due Widget
- Shows upcoming maintenance schedules
- Sorted by scheduled date
- Displays:
  - Asset name and code
  - Maintenance type
  - Scheduled date
  - Priority level (color-coded badges)
  - Assigned person

#### Maintenance Trend Chart
- Line chart showing maintenance over time
- X-axis: Months (last 6 months)
- Y-axis (left): Number of maintenance tasks
- Y-axis (right): Total cost
- Two lines:
  - Blue: Maintenance count
  - Green: Cost trend
- Data fetched from `/api/reports` endpoint

#### Recent Activity
- Shows last 10 actions in the system
- Displays: User name, action, timestamp
- Real-time updates

---

## 5. ASSET MANAGEMENT MODULE

### Viewing Assets

#### Admin View
- Sees all assets across all departments
- Full asset listing with search and filters

#### Department Head View
- Sees only assets in their department
- Can manage department assets

#### Custodian View
- Sees assets they're responsible for
- Can view maintenance history

#### Viewer View
- Read-only access to assets
- No edit or delete capabilities

### Asset Listing Page (`/dashboard/assets`)

#### Display Components
1. **Search Bar**
   - Real-time search by asset name or code
   - Searches as you type

2. **Filter Options**
   - Status: All, Active, Maintenance, Retired, Disposed
   - Category: All categories plus specific ones (Computers, Furniture, etc.)
   - Department: All or specific department

3. **Asset Cards Grid**
   Each card shows:
   - Asset image (if available)
   - Asset code (unique identifier)
   - Asset name
   - Category badge
   - Status badge (color-coded)
   - Current location
   - Purchase date
   - Condition indicator
   - Action buttons (View, Edit, Delete for authorized users)

### Adding New Asset

#### Who Can Add
- Admin: Can add to any department
- Department Head: Can add to their department

#### Process
1. Click "Add Asset" button (top right)
2. Dialog opens with form fields:
   - **Asset Code** (auto-generated or custom)
   - **Name** (required)
   - **Category** (dropdown: Computers, Furniture, Equipment, Vehicles, etc.)
   - **Department** (dropdown of departments)
   - **Purchase Date** (date picker)
   - **Purchase Cost** (₱ amount)
   - **Supplier** (text)
   - **Warranty Expiry** (date)
   - **Condition** (Excellent, Good, Fair, Poor)
   - **Location** (Building/Room)
   - **Status** (Active, Maintenance, Retired, Disposed)
   - **Description** (text area)
   - **Specifications** (JSON format or text)

3. Click "Add Asset" button
4. System validates all required fields
5. Asset inserted into database
6. Activity logged
7. Success notification shown
8. Asset list refreshed
9. Dialog closes

### Editing Asset

#### Process
1. Click "Edit" button on asset card
2. Dialog opens pre-filled with current data
3. User modifies desired fields
4. Click "Save Changes"
5. System updates database
6. Activity logged
7. Asset list refreshed

### Deleting Asset

#### Process
1. Click "Delete" button on asset card
2. Confirmation dialog appears
3. User confirms deletion
4. System checks for dependent records (maintenance history)
5. If safe, asset deleted
6. Activity logged
7. Asset list refreshed

---

## 6. MAINTENANCE SCHEDULING SYSTEM

### Viewing Maintenance (`/dashboard/maintenance`)

#### Table Display
Shows all maintenance schedules with columns:
- Asset (name and code)
- Maintenance Type (Preventive, Corrective, Predictive, Inspection)
- Scheduled Date
- Priority (Low, Medium, High, Urgent) with color badges
- Status (Scheduled, In Progress, Completed, Cancelled)
- Assigned To (person responsible)

#### Filtering
- By status
- By priority
- By date range
- By assigned person

### Scheduling New Maintenance

#### Who Can Schedule
- Admin: Full access
- Department Head: For department assets
- Custodian: For assets they manage

#### Process
1. Click "Schedule Maintenance" button
2. Dialog opens with form:
   - **Asset** (dropdown of all available assets)
   - **Maintenance Type**:
     - Preventive: Regular scheduled maintenance
     - Corrective: Fix known issues
     - Predictive: Based on condition monitoring
     - Inspection: Routine checks
   - **Priority Level**:
     - Low: Can wait
     - Medium: Normal priority
     - High: Important, schedule soon
     - Urgent: Immediate attention needed
   - **Scheduled Date** (date picker)
   - **Assigned To** (dropdown of users in department)
   - **Description** (what needs to be done)
   - **Estimated Cost** (₱ amount)
   - **Additional Notes** (optional)

3. Click "Schedule Maintenance"
4. System validates:
   - Asset selected
   - Date is valid (not in past)
   - Description provided
5. Maintenance record created with status "scheduled"
6. Notification sent to assigned user
7. Activity logged
8. Maintenance list refreshed

### Completing Maintenance

#### Process
1. Custodian or assigned user performs maintenance
2. Access maintenance record
3. Click "Mark as Complete" or change status to "Completed"
4. Dialog opens for completion details:
   - Actual completion date
   - Actual cost (may differ from estimate)
   - Work performed (description)
   - Parts used
   - Next maintenance date (if applicable)
5. Submit completion
6. Status updated to "completed"
7. Asset status updated if needed
8. Notification sent to department head
9. Activity logged

### Maintenance Status Flow
```
Scheduled → In Progress → Completed
    ↓            ↓
Cancelled    Cancelled
```

---

## 7. REPORTS MODULE (`/dashboard/reports`)

### Report Types

#### 1. Asset Summary Report
- Total assets by category
- Pie chart visualization
- Asset distribution by department
- Current value summary

#### 2. Maintenance Analysis
- Maintenance by type (bar chart)
- Trend over time (line chart)
- Cost analysis
- Average time to completion
- Overdue maintenance tracking

#### 3. Department Reports
- Assets per department
- Maintenance costs by department
- Asset utilization rates

#### 4. Financial Reports
- Total asset value
- Depreciation tracking
- Maintenance costs over time
- Budget vs actual spending

### Using Reports

1. Navigate to Reports page
2. Select report type from tabs
3. Set date range (if applicable)
4. Select filters (department, category, etc.)
5. Click "Generate Report"
6. View visualization (charts/graphs)
7. Review data tables
8. Export options:
   - **Export as PDF**: Formatted document with charts
   - **Export as CSV**: Raw data for Excel/analysis
   - **Print**: Browser print dialog

---

## 8. NOTIFICATIONS SYSTEM

### Notification Bell Icon (Top Right)

#### Functionality
- Shows red badge with unread count
- Click to open notifications dropdown
- Shows last 5 notifications
- Link to view all notifications

### Notification Types

1. **Maintenance Scheduled**
   - When new maintenance assigned to you
   - Shows asset name and date

2. **Maintenance Due Soon**
   - 3 days before scheduled date
   - Reminder notification

3. **Maintenance Overdue**
   - Day after scheduled date if not completed
   - Urgent priority

4. **Asset Status Changed**
   - When asset moves to maintenance or retired
   - Notifies department head

5. **New Asset Added**
   - When asset added to department
   - Notifies department head

6. **System Alerts**
   - Admin notifications
   - Policy changes
   - System maintenance

### Managing Notifications

#### Actions Available
- **Mark as Read**: Changes from bold to normal
- **Mark as Unread**: Brings back to attention
- **Delete**: Removes notification
- **Mark All as Read**: Clears all unread at once

#### Auto-Polling
- System checks for new notifications every 30 seconds
- Badge count updates automatically
- No page refresh needed

---

## 9. USER PROFILE & SETTINGS

### Profile Page (`/dashboard/profile`)

#### Accessible to All Users

**Profile Information Section**
- View current details
- Edit button to modify:
  - Full name
  - Email address
  - Department (admin can change)
  - Profile photo (upload)
- Save changes button

**Change Password Section**
1. Enter current password
2. Enter new password
3. Confirm new password
4. Click "Change Password"
5. System validates:
   - Current password correct
   - New password meets requirements (min 8 characters)
   - Passwords match
6. Password hashed and updated
7. Success message shown

**Notification Preferences**
- Email notifications on/off
- Maintenance reminders on/off
- System alerts on/off
- Notification frequency (immediate, daily digest, weekly)

---

## 10. SETTINGS MODULE (ROLE-BASED ACCESS)

### Admin Settings (`/dashboard/settings`)

#### Three Main Tabs

**1. Users Management**
- View all users in system
- Search and filter users
- Add new user:
  - All fields including role
  - Set initial password
  - Assign department
- Edit user:
  - Change role
  - Update department
  - Activate/deactivate account
- Delete user:
  - Confirmation required
  - Checks for assigned maintenance
  - Transfers ownership if needed

**2. Departments Management**
- View all departments
- Add new department:
  - Department name
  - Description
  - Location
  - Department head assignment
- Edit department:
  - Change name/details
  - Reassign head
- Delete department:
  - Must have no active assets
  - Must have no active users
  - Confirmation required

**3. Categories Management**
- View all asset categories
- Add new category:
  - Category name
  - Description
  - Depreciation rate (%)
  - Typical lifespan (years)
- Edit category:
  - Update details
  - Modify depreciation
- Delete category:
  - Must have no assets using it
  - Confirmation required

### Department Head Settings
- Limited to Users tab
- Can only manage users in their department
- Can view but not modify departments
- No category access

### Custodian & Viewer Settings
- Access to Profile page only
- No user/department/category management
- Can modify own profile
- Can change own password
- Can set notification preferences

---

## 11. ROLE-BASED ACCESS CONTROL

### Admin Role
**Full System Access**
- All modules visible in navigation
- Create, Read, Update, Delete on all data
- User management
- Department management
- Category management
- System-wide reports
- Activity logs access

**Navigation Items**
- Dashboard
- Assets
- Maintenance
- Reports
- Users (admin only)
- Departments (admin only)
- Settings
- Profile

### Department Head Role
**Department-Level Management**
- View all department assets
- Manage department maintenance
- View department reports
- Manage department users (limited)
- Cannot modify other departments

**Navigation Items**
- Dashboard (department view)
- Assets (filtered)
- Maintenance (department)
- Reports (department)
- Settings (profile only)
- Profile

### Custodian Role
**Maintenance Focus**
- View assigned assets
- Schedule maintenance
- Complete maintenance tasks
- Update asset status
- View own reports

**Navigation Items**
- Dashboard (limited stats)
- Assets (read-only)
- Maintenance (can schedule/complete)
- Profile

### Viewer Role
**Read-Only Access**
- View assets (no edit)
- View maintenance schedules (no actions)
- View reports
- View own profile

**Navigation Items**
- Dashboard (read-only)
- Assets (read-only)
- Maintenance (read-only)
- Reports (view-only)
- Profile

---

## 12. DATA FLOW ARCHITECTURE

### Authentication Flow
```
Login Request
    ↓
Validate Credentials (bcrypt)
    ↓
Generate JWT Token
    ↓
Store in HTTP-only Cookie
    ↓
Return User Data
    ↓
Redirect to Dashboard
```

### API Request Flow
```
Client Request
    ↓
Middleware Checks Cookie
    ↓
Verify JWT Token
    ↓
Extract User Info
    ↓
Check Role Permissions
    ↓
Execute Database Query
    ↓
Log Activity (if applicable)
    ↓
Return Response
```

### Asset Creation Flow
```
User Fills Form
    ↓
Validation (Client-side)
    ↓
Submit to /api/assets
    ↓
Check User Permission
    ↓
Validate Data (Server-side)
    ↓
Insert into Database
    ↓
Log Activity
    ↓
Return Success
    ↓
Refresh Asset List
    ↓
Show Notification
```

### Maintenance Scheduling Flow
```
User Opens Schedule Dialog
    ↓
Fetch Assets (GET /api/assets)
    ↓
Fetch Users (GET /api/users)
    ↓
Populate Dropdowns
    ↓
User Fills Form
    ↓
Submit to POST /api/maintenance
    ↓
Validate Data
    ↓
Create Maintenance Record
    ↓
Create Notification for Assigned User
    ↓
Log Activity
    ↓
Return Success
    ↓
Refresh Maintenance List
```

---

## 13. DATABASE RELATIONSHIPS

### Core Tables and Relations

**users**
- Primary table for authentication
- Links to: departments (via department_id)
- Referenced by: assets (created_by), maintenance (assigned_to), activity_logs (user_id)

**assets**
- Central table for asset tracking
- Links to: categories, departments, users (created_by)
- Referenced by: maintenance (asset_id)

**maintenance**
- Tracks all maintenance schedules
- Links to: assets, users (assigned_to)
- Creates notifications automatically

**departments**
- Organizational units
- Referenced by: users, assets

**categories**
- Asset classification
- Referenced by: assets

**notifications**
- User notifications
- Links to: users (user_id)

**activity_logs**
- Audit trail
- Links to: users (user_id)

---

## 14. SECURITY FEATURES

### Password Security
- Passwords hashed using bcrypt (10 salt rounds)
- Never stored in plain text
- Minimum 8 characters required

### Authentication
- JWT tokens for session management
- HTTP-only cookies (prevents XSS attacks)
- Tokens expire after 24 hours
- Secure token generation

### Authorization
- Role-based access control (RBAC)
- Every API endpoint checks user permissions
- Database queries filtered by user role
- Frontend navigation restricted by role

### Activity Logging
- All critical actions logged
- User, action, timestamp, details recorded
- Audit trail for compliance
- Cannot be modified by users

### Input Validation
- Client-side validation (React forms)
- Server-side validation (API routes)
- SQL injection prevention (parameterized queries)
- XSS protection (input sanitization)

---

## 15. COMMON USER WORKFLOWS

### Workflow 1: New Asset Arrives
1. Admin/Department Head logs in
2. Goes to Assets page
3. Clicks "Add Asset"
4. Fills in all details
5. Saves asset
6. System generates asset code
7. Notification sent to department head
8. Asset appears in inventory

### Workflow 2: Schedule Preventive Maintenance
1. Department Head logs in
2. Views maintenance calendar
3. Identifies asset due for maintenance
4. Clicks "Schedule Maintenance"
5. Selects asset
6. Chooses "Preventive" type
7. Assigns to custodian
8. Sets date and priority
9. Saves schedule
10. Custodian receives notification

### Workflow 3: Complete Maintenance Task
1. Custodian logs in
2. Views notifications (maintenance due)
3. Goes to Maintenance page
4. Finds scheduled task
5. Performs maintenance work
6. Clicks "Mark as Complete"
7. Enters completion details
8. Uploads photos if needed
9. Saves completion
10. Department head notified
11. Asset status updated

### Workflow 4: Generate Monthly Report
1. Admin logs in
2. Goes to Reports page
3. Selects "Maintenance Analysis"
4. Sets date range (last month)
5. Applies filters (department, type)
6. Clicks "Generate Report"
7. Reviews charts and data
8. Exports as PDF
9. Shares with management

### Workflow 5: Asset Disposal
1. Department Head identifies old asset
2. Changes asset status to "Retired"
3. Fills disposal form:
   - Reason for disposal
   - Disposal method
   - Disposal date
   - Salvage value
4. Admin approves disposal
5. Asset moved to disposal records
6. Activity logged for audit

---

## 16. TROUBLESHOOTING GUIDE

### Cannot Login
- **Check**: Database is running in XAMPP
- **Check**: Scripts executed successfully
- **Check**: Using correct demo credentials
- **Fix**: Reset password or create new user in phpMyAdmin

### No Assets Showing
- **Check**: User role permissions
- **Check**: Assets exist in database
- **Fix**: Run seed script again or add assets manually

### Users Dropdown Empty in Maintenance
- **Check**: Active users exist in department
- **Check**: User role has permission to view users
- **Check**: Database connection working
- **Fix**: Add users or check user role permissions

### Charts Not Loading
- **Check**: Data exists for selected date range
- **Check**: Browser console for errors
- **Fix**: Ensure maintenance records exist

### Notifications Not Appearing
- **Check**: Database table notifications exists
- **Check**: Script 003 was executed
- **Fix**: Run notification script or check API endpoint

---

## 17. MAINTENANCE AND UPDATES

### Regular Tasks

**Daily**
- Monitor system performance
- Check error logs
- Review notifications sent

**Weekly**
- Backup database
- Review activity logs
- Update asset statuses

**Monthly**
- Generate reports
- Archive old data
- Update documentation

### Database Backup
```bash
# From command line
mysqldump -u root asset_management > backup_YYYY-MM-DD.sql

# Or use phpMyAdmin Export feature
```

### Adding New Features
1. Update database schema if needed
2. Create migration script
3. Update API routes
4. Update frontend components
5. Test thoroughly
6. Update documentation

---

## SUMMARY

This Asset Management System provides comprehensive tracking and management of institutional assets with role-based access control. The workflow is designed to be intuitive with clear separation of concerns between different user roles. All actions are logged for audit purposes, and the system enforces security at every level from authentication to data access.
