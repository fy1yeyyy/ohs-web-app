# User Roles & Access Control - PT Sinar Sejahtera OHS Portal

## Overview

The OHS portal uses a role-based access control system with 4 main user types. Each role has specific permissions tailored to their responsibilities.

---

## Role 1: REGULAR EMPLOYEE

### Who are they?
- Full-time and part-time employees
- New contractors
- Visitors (with limited access)

### Access Level
⭐⭐⭐ (Medium - Limited Access)

### Pages They Can Access
```
✓ HOME PAGE
  - View welcome message
  - View latest safety alerts
  - View quick stats
  - See emergency contacts

✓ INCIDENT REPORTING
  - Submit incident reports
  - View their own reports only
  - Upload photos/videos
  - Request anonymous reporting
  - Track report status

✓ DOCUMENTS & POLICIES
  - Read all documents
  - Download all documents
  - Print documents
  - Search documents

✓ TRAINING & E-LEARNING
  - View training schedule
  - Register for trainings
  - Take online modules
  - Download certificates
  - View completion history

✓ EMERGENCY CONTACTS
  - View all emergency numbers
  - Call/SMS emergency numbers
  - View assembly points
  - View first aid locations

✓ ABOUT US
  - View company info
  - View contact information

✗ HSE DASHBOARD
  - NO ACCESS (not permitted)
```

### What They Can Do
```
✓ Submit incident reports
✓ Upload evidence photos/videos
✓ View their own reports
✓ Request anonymous reporting
✓ Download documents
✓ Print documents
✓ Enroll in training
✓ Take online courses
✓ Download certificates
✓ View emergency contacts
✓ Edit their profile
✓ Change their password
```

### What They CANNOT Do
```
✗ View other employees' reports
✗ Approve/close reports
✗ Access HSE dashboard
✗ View incident statistics
✗ Access training results of others
✗ Modify documents
✗ Delete any data
✗ Access management reports
✗ Manage users
✗ Change system settings
```

### How They Login
```
Username: Employee ID (e.g., EMP-2024-001)
Password: Personal password set during induction
Two-Factor Authentication: Not required (optional)
Session Timeout: 30 minutes of inactivity
```

### Dashboard Example
```
┌──────────────────────────────────────────┐
│         MY OHS PORTAL                    │
├──────────────────────────────────────────┤
│ Welcome, Budi Santoso (EMP-2024-001)    │
│                                          │
│ MY ACTIVITY:                             │
│ ├─ Reports Submitted: 2                 │
│ │  ├─ #2401 - In Review (Jun 20)       │
│ │  └─ #2406 - Assigned (Jun 22)        │
│ ├─ Trainings Completed: 3               │
│ │  ├─ New Employee Induction ✓         │
│ │  ├─ Fire Safety Training ✓           │
│ │  └─ General Safety ✓                 │
│ └─ Pending Trainings: 2                 │
│    ├─ First Aid (Due: Jun 25)          │
│    └─ Forklift Operation (Due: Jul 1)  │
│                                          │
│ QUICK ACTIONS:                           │
│ [Report Incident] [View Trainings]      │
│ [Download Certificates] [Emergency]      │
└──────────────────────────────────────────┘
```

---

## Role 2: HSE TEAM / SUPERVISOR

### Who are they?
- HSE Manager: Ir. Bambang Wijaya
- HSE Supervisors
- Department Supervisors
- Safety Officers
- First Aid Officers

### Access Level
⭐⭐⭐⭐ (High - Supervisory Access)

### Pages They Can Access
```
✓ HOME PAGE
  - View all stats
  - View alerts
  - See emergency contacts

✓ INCIDENT REPORTING
  - Submit reports
  - View ALL reports (all employees)
  - Review report details
  - Assign reports
  - Close/resolve reports
  - Mark corrective actions
  - Add notes/comments
  - Track status

✓ DOCUMENTS & POLICIES
  - All employee access PLUS:
  - Upload new documents
  - Update existing documents
  - Delete outdated documents
  - Set document permissions
  - Schedule document reviews

✓ TRAINING & E-LEARNING
  - View all employee training status
  - Generate training reports
  - Track certifications
  - Identify due trainings
  - Mark trainings complete
  - Issue certificates
  - Schedule trainings
  - View attendance records

✓ HSE DASHBOARD (FULL ACCESS)
  - View incident statistics
  - View trends and patterns
  - View department performance
  - Manage corrective actions
  - Generate reports
  - View compliance metrics

✓ EMERGENCY CONTACTS
  - All employee access PLUS:
  - Edit emergency contact list
  - Add new emergency numbers
  - Update first aid locations

✓ USER MANAGEMENT
  - Add new employees
  - Assign roles
  - Reset passwords
  - Deactivate accounts
  - View user activity logs

✗ ADMIN SETTINGS
  - NO system configuration access
  - NO database access
  - NO payment/billing settings
```

### What They Can Do
```
✓ View all incident reports
✓ Assign reports to departments
✓ Close/resolve reports
✓ Track corrective actions
✓ Generate incident statistics
✓ View HSE dashboard
✓ Manage training records
✓ Issue certificates
✓ Schedule trainings
✓ Add/update documents
✓ Upload new policies
✓ View employee compliance
✓ Generate compliance reports
✓ Add/edit emergency contacts
✓ Create safety alerts
✓ View all user activity
✓ Export reports
✓ Generate performance metrics
```

### What They CANNOT Do
```
✗ Access admin panel
✗ Change system settings
✗ Manage plugin configurations
✗ Access payment information
✗ View other HSE team passwords
✗ Delete employees permanently
✗ Access database directly
✗ Change user roles to admin
✗ Modify system code
✗ Disable security features
✗ Access sensitive financial data
```

### How They Login
```
Username: Staff email or ID
Password: Strong password set by admin
Two-Factor Authentication: Required
Session Timeout: 60 minutes of inactivity
Login Recording: All logins logged
```

### Dashboard Example
```
┌─────────────────────────────────────────────────┐
│         HSE TEAM DASHBOARD                      │
├─────────────────────────────────────────────────┤
│ Welcome, Ir. Bambang Wijaya (HSE Manager)      │
│                                                 │
│ INCIDENT MANAGEMENT:                            │
│ ├─ Open Reports: 3                             │
│ │  ├─ #2404 - Warehouse (NEW) [ASSIGN]        │
│ │  ├─ #2405 - Office (REVIEW) [CLOSE]         │
│ │  └─ #2406 - Site A (IN PROGRESS) [VIEW]     │
│ ├─ Resolved This Month: 8                      │
│ └─ Pending Corrective Actions: 5               │
│                                                 │
│ STATISTICS:                                     │
│ ├─ Zero Accident Days: 25                      │
│ ├─ Incidents Trend: ↓ (Down 30%)              │
│ ├─ Compliance Rate: 92%                        │
│ └─ Training Completion: 78%                    │
│                                                 │
│ ACTIONS:                                        │
│ [View Dashboard] [Generate Report]              │
│ [Manage Trainings] [Add Alert]                 │
└─────────────────────────────────────────────────┘
```

---

## Role 3: MANAGEMENT / EXECUTIVE

### Who are they?
- CEO: Dr. Suryanto
- Director of Operations: Ing. Hendra Wijaya
- Department Heads
- Finance Managers
- HR Director

### Access Level
⭐⭐⭐⭐⭐ (Full - Strategic Access)

### Pages They Can Access
```
✓ HOME PAGE
  - View dashboard summary
  - See key metrics

✓ INCIDENT REPORTING
  - View all reports (read-only)
  - View summary statistics
  - See trend analysis
  - View corrective actions
  - See status of all incidents

✓ HSE DASHBOARD (FULL ACCESS)
  - View detailed statistics
  - View trends and patterns
  - View department comparisons
  - View compliance metrics
  - Generate executive reports
  - View year-on-year comparisons
  - See forecasts

✓ TRAINING & E-LEARNING
  - View training statistics
  - See employee compliance
  - View certification status
  - Generate training reports

✓ DOCUMENTS & POLICIES
  - View all documents
  - Approve policy changes
  - Review compliance documents

✓ REPORTS & ANALYTICS
  - Generate custom reports
  - Export data
  - View executive summaries
  - See financial impact analysis
  - View ROI of safety initiatives

✗ INCIDENT MANAGEMENT
  - View only (no modify)
  - Cannot assign or close reports
  - Cannot access detailed details of incidents
```

### What They Can Do
```
✓ View all statistics and reports
✓ Generate executive reports
✓ View trend analysis
✓ Compare department performance
✓ Export data for presentations
✓ View compliance status
✓ See training completion rates
✓ Approve new safety policies
✓ Review incident summaries
✓ View financial impact of incidents
✓ Schedule HSE review meetings
✓ View year-on-year improvements
```

### What They CANNOT Do
```
✗ Access individual incident details
✗ Assign or close reports
✗ Modify incident records
✗ Access HSE team passwords
✗ Modify user roles
✗ Change system settings
✗ Access confidential employee info
✗ Modify policy documents directly
✗ Bypass any security measures
```

### How They Login
```
Username: Email address
Password: Strong password set by admin
Two-Factor Authentication: Required (via email or authenticator)
Session Timeout: 120 minutes of inactivity
Login Recording: All logins logged
```

### Dashboard Example
```
┌────────────────────────────────────────────────┐
│      EXECUTIVE DASHBOARD                       │
├────────────────────────────────────────────────┤
│ Welcome, Dr. Suryanto (CEO)                   │
│                                                │
│ OHS PERFORMANCE SUMMARY:                       │
│ ├─ Zero Accident Days: 25 days ✓              │
│ ├─ YTD Incidents: 12 (↓ 25% vs last year)    │
│ ├─ Compliance Rate: 92% (↑ 8%)               │
│ ├─ Employee Training: 156/200 (78%)          │
│ ├─ Safety Investment ROI: +45%               │
│ └─ Risk Score: LOW (↓ improved)              │
│                                                │
│ TREND ANALYSIS:                                │
│ ├─ Monthly Incidents: [GRAPH]                 │
│ ├─ Department Comparison: [CHART]             │
│ └─ YoY Trend: [CHART]                         │
│                                                │
│ ACTIONS:                                       │
│ [Full Report] [Compare Depts] [Export Data]   │
└────────────────────────────────────────────────┘
```

---

## Role 4: SYSTEM ADMINISTRATOR

### Who are they?
- IT Administrator
- System Administrator
- WordPress Administrator (usually 1-2 people)

### Access Level
⭐⭐⭐⭐⭐+ (FULL - Complete System Access)

### Pages They Can Access
```
✓ ALL PAGES (complete access to everything)
  - All user roles can access
  - Can view/modify all data
  - Can manage users
  - Can configure system
  - Can access database
  - Can view logs
  - Can backup/restore
  - Can install plugins
```

### What They Can Do
```
✓ Create/edit/delete user accounts
✓ Assign roles to users
✓ Reset passwords
✓ View all user activity logs
✓ Configure system settings
✓ Install/update/remove plugins
✓ Manage database
✓ Create backups
✓ Restore from backups
✓ Manage security settings
✓ View server logs
✓ Configure email notifications
✓ Manage SSL certificates
✓ Configure integrations
✓ View system performance
✓ Manage storage/bandwidth
✓ Configure payment systems (if any)
✓ View all financial data
✓ Access WordPress admin panel
✓ Manage website themes/plugins
```

### How They Login
```
Username: Admin username
Password: Very strong password (12+ chars)
Two-Factor Authentication: Required (via authenticator app)
Session Timeout: No automatic timeout (can be set)
Login Recording: Mandatory - all admin actions logged
IP Restriction: Optional - can restrict to office IP
```

---

## Access Control Summary Table

| Feature | Employee | HSE Team | Management | Admin |
|---------|----------|----------|------------|-------|
| Submit Reports | ✓ | ✓ | ✗ | ✓ |
| View Own Reports | ✓ | ✓ | ✗ | ✓ |
| View All Reports | ✗ | ✓ | ✓ (summary) | ✓ |
| Approve Reports | ✗ | ✓ | ✗ | ✓ |
| Close Reports | ✗ | ✓ | ✗ | ✓ |
| HSE Dashboard | ✗ | ✓ | ✓ | ✓ |
| View Statistics | ✗ | ✓ | ✓ | ✓ |
| Manage Users | ✗ | ✗ | ✗ | ✓ |
| Upload Documents | ✗ | ✓ | ✗ | ✓ |
| Edit Documents | ✗ | ✓ | ✗ | ✓ |
| System Settings | ✗ | ✗ | ✗ | ✓ |
| Manage Plugins | ✗ | ✗ | ✗ | ✓ |
| View Logs | ✗ | ✗ | ✗ | ✓ |
| Database Access | ✗ | ✗ | ✗ | ✓ |
| Create Backups | ✗ | ✗ | ✗ | ✓ |

---

## How to Create User Accounts

### Step 1: Administrator Access
1. Go to WordPress Admin Panel
2. Navigate to Users > Add New

### Step 2: Enter User Information
```
Username: emp_surname (e.g., emp_santoso)
Email: firstname.lastname@sinarejahtera.com
First Name: Budi
Last Name: Santoso
Password: [Auto-generate strong password]
Role: [Select appropriate role]
```

### Step 3: Assign Role
- For regular employees → Select "Employee"
- For supervisors → Select "HSE Team"
- For management → Select "Management"
- For IT → Select "Administrator"

### Step 4: Send Welcome Email
- Automatic email with login credentials sent
- Employee clicks link to set personal password
- Account activated

---

## Password Policy

### Requirements for All Users
```
✓ Minimum 12 characters
✓ Include uppercase letters (A-Z)
✓ Include lowercase letters (a-z)
✓ Include numbers (0-9)
✓ Include special characters (!@#$%^&*)
✓ Cannot contain username
✓ Cannot be a common word
✓ Change every 90 days
✓ Cannot reuse last 5 passwords
✓ Account locked after 5 failed attempts
```

### Example of Strong Password
```
Weak: password123
Strong: Sinar@2026SafetyFirst!
```

---

## Session Management

### Auto Logout Times
```
Employee: 30 minutes of inactivity
HSE Team: 60 minutes of inactivity
Management: 120 minutes of inactivity
Admin: No auto-logout (logout manually)
```

### Multiple Login Prevention
```
Default: 1 device per user at a time
If user logs in on new device: Old session automatically logged out
Warning sent to registered email
```

---

## Audit & Logging

All user actions are logged:
```
✓ Login/logout times
✓ Reports submitted/viewed
✓ Documents downloaded
✓ Settings changed
✓ Users created/deleted
✓ Failed login attempts
✓ Password changes
✓ Data exports
✓ Administrative actions
```

Logs kept for: 1 year minimum

---

**Last Updated:** June 22, 2026
**Version:** 1.0
