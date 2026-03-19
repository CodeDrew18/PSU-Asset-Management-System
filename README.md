# PSU Asset Management System

A comprehensive Asset Management and Equipment System for Pangasinan State University - Urdaneta City Campus with predictive analytics and adaptive features.

## Features

- **Asset Tracking**: Complete inventory management with detailed asset information
- **Maintenance Scheduling**: Preventive and corrective maintenance management with completion workflow
- **Analytics Dashboard**: Real-time insights and statistics with visual charts
- **Reports**: Comprehensive reporting with graphs and data visualization
- **Department Management**: Multi-department asset allocation and tracking
- **User Roles**: Admin, Department Head, Custodian, and Viewer access levels with role-specific features
- **Settings Management**: Complete user, department, and category management (Admin only)
- **Activity Logging**: Complete audit trail of all system activities
- **Responsive Design**: Modern, professional UI that works on all devices

## Prerequisites

- **XAMPP** (Apache + MySQL + PHP)
- **Node.js** 18+ and npm
- Modern web browser

## Installation Instructions

### Step 1: Setup XAMPP MySQL Database

1. **Start XAMPP**:

   - Open XAMPP Control Panel
   - Start **Apache** and **MySQL** services

2. **Create Database**:
   - Open phpMyAdmin (http://localhost/phpmyadmin)
   - Click "SQL" tab
   - Copy and paste the contents of `scripts/001_create_database.sql`
   - Click "Go" to execute
   - Then copy and paste the contents of `scripts/002_seed_data.sql`
   - Click "Go" to execute

### Step 2: Install and Run the Application

1. **Install Dependencies**:

   ```bash
   npm install
   ```

2. **Configure Environment**:

   - The `.env.local` file is already configured for XAMPP default settings
   - If your MySQL has a password, update `DATABASE_PASSWORD` in `.env.local`

3. **Run the Application**:

   ```bash
   npm run dev
   ```

4. **Access the System**:
   - Open http://localhost:3000 in your browser
   - You'll be redirected to the login page

### Step 3: Login

Use these demo accounts:

**Administrator** (Full Access)

- Email: admin@psu.edu.ph
- Password: admin123

**Department Head** (Department Management)

- Email: dept.head@psu.edu.ph
- Password: admin123

**Custodian** (Maintenance Management)

- Email: custodian@psu.edu.ph
- Password: admin123

**Viewer** (Read-Only Access)

- Email: viewer@psu.edu.ph
- Password: admin123

## System Architecture

Built with:

- **Next.js 16** - Modern React framework with App Router
- **TypeScript** - Type-safe development
- **MySQL** - Relational database via XAMPP
- **Tailwind CSS v4** - Professional styling
- **shadcn/ui** - High-quality UI components
- **Recharts** - Data visualization and charts

## Complete Features Overview

### Dashboard

- Total assets overview with status breakdown
- Maintenance statistics and trends
- Asset distribution by category and department
- Recent and upcoming maintenance activities
- Quick action buttons for common tasks

### Asset Management

- **Add Assets**: Complete form with all asset details
- **View Assets**: Search, filter by category, department, and status
- **Edit Assets**: Update asset information inline
- **Delete Assets**: Remove assets (Admin only)
- **Asset Details**: View complete history and scheduled maintenance
- **Track**: Status, location, condition, warranty, and assignment

### Maintenance System

- **Schedule Maintenance**: Create preventive and corrective maintenance tasks (admins and department heads only)
- **Priority Levels**: Low, Medium, High, Critical
- **Assignment**: Assign tasks to custodians
- **Complete Maintenance**: Record completion with notes and costs
- **History Tracking**: View all past maintenance activities
- **Status Management**: Pending, In Progress, Completed, Cancelled

### Reports & Analytics

- **Asset Overview**: Total assets by status with visual charts
- **Maintenance Trends**: Monthly maintenance completion trends
- **Cost Analysis**: Maintenance costs by type with bar charts
- **Category Distribution**: Asset distribution pie chart
- **Department Statistics**: Assets per department visualization
- **Export Options**: Download reports in various formats

### Department Management

- View all departments with statistics
- Department-specific asset tracking
- Contact information management
- Department head assignments

### Settings (Admin Only)

- **User Management**: Create, edit, delete user accounts
- **Role Assignment**: Assign roles and permissions
- **Department Management**: Add and edit departments
- **Category Management**: Add and edit asset categories
- **System Configuration**: Manage system-wide settings

### Role-Based Features

**Admin**:

- Full system access
- User and settings management
- Create, edit, delete all records
- View all reports and analytics
- System configuration

**Department Head**:

- Manage department assets
- Schedule maintenance for department assets
- View department reports
- Approve asset transfers
- Cannot access system settings

**Custodian**:

- View assigned maintenance tasks
- Complete maintenance work orders
- Update maintenance status
- Add maintenance notes and costs
- View asset information

**Viewer**:

- Read-only access
- View assets and reports
- Cannot create, edit, or delete
- Access to dashboard analytics

## Database Schema

The system includes:

- **users** - User accounts and roles
- **departments** - University departments
- **asset_categories** - Asset classification
- **assets** - Main asset inventory
- **maintenance_schedules** - Scheduled maintenance
- **maintenance_history** - Completed maintenance records
- **asset_transfers** - Asset movement tracking
- **activity_logs** - System audit trail
- **notifications** - User notifications

## Security Features

- Password hashing with bcrypt
- JWT-based authentication
- HTTP-only cookies for session management
- Role-based access control (RBAC)
- Activity logging for audit trail
- SQL injection prevention with parameterized queries

## Navigation Guide

1. **Login**: Start at the login page with your credentials
2. **Dashboard**: See overview of all assets and maintenance
3. **Assets**:
   - Click "Assets" in sidebar
   - Use "Add Asset" button to create new assets
   - Click on any asset to view details or edit
4. **Maintenance**:
   - Click "Maintenance" in sidebar
   - Use "Schedule Maintenance" to create new tasks
   - Click on tasks to update status or complete
5. **Reports**:
   - Click "Reports" for visual analytics
   - View charts and graphs
   - Export data as needed
6. **Departments**:
   - View all departments
   - Click to see department-specific assets
7. **Settings** (Admin only):
   - Manage users, departments, and categories
   - Create new user accounts
   - Configure system settings

## Troubleshooting

**Database Connection Error**:

- Ensure MySQL is running in XAMPP
- Check database credentials in `.env.local`
- Verify database `psu_asset_management` exists
- Ensure all tables are created from SQL scripts

**Port Already in Use**:

- Change the Next.js port: `npm run dev -- -p 3001`

**Module Not Found**:

- Run `npm install` again
- Delete `node_modules` and `.next` folders, then reinstall

**Login Issues**:

- Verify user exists in database
- Check if user is active (is_active = 1)
- Clear browser cookies and try again

**Cannot Add/Edit Assets**:

- Check your user role permissions
- Ensure you're logged in
- Verify database connection

## Testing the System

1. **Login as Admin**: Test full system access
2. **Create Asset**: Add a new asset with all details
3. **Schedule Maintenance**: Create a maintenance task
4. **Complete Maintenance**: Mark a task as complete
5. **View Reports**: Check analytics and charts
6. **Login as Different Roles**: Test role-based access
7. **Manage Users**: Create new user accounts (Admin)

## Future Enhancements

- Predictive maintenance using AI/ML algorithms
- Advanced analytics with trend prediction
- QR code asset tagging and scanning
- Mobile application for field workers
- Document management system
- Asset depreciation tracking
- Email notifications
- PDF report generation
- Asset barcode printing
- Integration with procurement system

## System Requirements Alignment

This system fulfills all requirements from the proposal:

- ✅ Centralized platform for asset recording and monitoring
- ✅ Predictive analytics foundation (data collection in place)
- ✅ Enhanced transparency with role-based access
- ✅ Reduced redundancy through automation
- ✅ Enterprise Architecture framework applied
- ✅ Complete CRUD operations for all entities
- ✅ Professional, responsive design
- ✅ MySQL database with XAMPP integration

## Support

For issues or questions, contact the IT Department at PSU-Urdaneta City Campus.

## Development Team

Developed by:

- Carl Vincent C. Abrio
- Camela Kim C. Arcalas
- Vince C. Bautista
- Denver Deo B. Cabael
- Andrew B. Malubag

## License

This system is developed for Pangasinan State University - Urdaneta City Campus.
