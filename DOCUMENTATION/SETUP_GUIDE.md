# OHS Website Setup Guide - WordPress Implementation
## PT Sinar Sejahtera - Complete Installation & Configuration

---

## 📋 TABLE OF CONTENTS

1. [Pre-Setup Checklist](#pre-setup-checklist)
2. [WordPress Initial Setup](#wordpress-initial-setup)
3. [Essential Plugins Installation](#essential-plugins-installation)
4. [Website Structure Setup](#website-structure-setup)
5. [User Roles Configuration](#user-roles-configuration)
6. [Forms & Incident Reporting Setup](#forms--incident-reporting-setup)
7. [Document Management Setup](#document-management-setup)
8. [Training Module Setup](#training-module-setup)
9. [Email Notifications Setup](#email-notifications-setup)
10. [Security Configuration](#security-configuration)
11. [Testing Checklist](#testing-checklist)
12. [Go Live Checklist](#go-live-checklist)
13. [Maintenance Schedule](#maintenance-schedule)

---

## 🚀 PRE-SETUP CHECKLIST

### Before You Start, Gather:

```
✓ WordPress site URL: https://ohs17.wordpress.com
✓ Admin login credentials (provided by WordPress.com)
✓ Company logo file (PNG or JPG format)
✓ OHS policy documents (PDF files)
✓ HSE Manager information:
   - Name: Ir. Bambang Wijaya
   - Email: hse@sinarejahtera.com
   - Phone: +62-812-3456-7890
✓ Emergency contact list
✓ Evacuation maps (images or PDFs)
✓ Training materials/videos
✓ Sample incident form template
✓ Employee list (for user setup)
✓ Estimated timeline: 4 weeks
✓ Budget for plugins: $100-300 USD
✓ Technical support contact ready
```

---

## 💻 WORDPRESS INITIAL SETUP

### Step 1: Access WordPress Dashboard

1. **Go to WordPress Admin**
   ```
   URL: https://ohs17.wordpress.com/wp-admin
   Username: [Your admin username]
   Password: [Your admin password]
   ```

2. **First Login**
   - Complete any setup wizard
   - Update your profile
   - Change admin password (if default)

### Step 2: Basic Site Settings

1. **Go to:** Settings → General

2. **Update Information:**
   ```
   Site Title: PT Sinar Sejahtera - OHS Portal
   Tagline: Occupational Health & Safety Management System
   Site URL: https://ohs17.wordpress.com
   Home URL: https://ohs17.wordpress.com
   ```

3. **Timezone & Date**
   ```
   Timezone: Asia/Jakarta
   Date Format: d/m/Y (22/06/2026)
   Time Format: H:i (14:30)
   Week Starts: Monday
   ```

4. **Save Changes**

### Step 3: Site Logo & Branding

1. **Go to:** Appearance → Customize

2. **Upload Logo**
   - Click "Site Identity"
   - Upload Company Logo
   - Set logo size: 300x300px recommended
   - Set icon (favicon)

3. **Choose Colors**
   - Primary Color: Professional Blue (#1E5A96)
   - Secondary Color: Safety Red (#E74C3C)
   - Accent: Green (#27AE60)

4. **Save & Publish**

### Step 4: Create Homepage

1. **Go to:** Pages → Add New

2. **Create Homepage**
   ```
   Title: Home
   Content: [Homepage welcome text - see CONTENT_GUIDE.md]
   Permalink: home
   ```

3. **Go to:** Settings → Reading
   ```
   Select: Static Page
   Set Homepage to: Home
   Set Posts page to: News
   ```

4. **Save Changes**

---

## 🔌 ESSENTIAL PLUGINS INSTALLATION

### List of Required Plugins

| # | Plugin | Purpose | Cost |
|---|--------|---------|------|
| 1 | WPForms | Incident reporting forms | Paid |
| 2 | LearnDash | E-learning & training | Paid |
| 3 | Essential Grid | Document gallery | Paid |
| 4 | User Role Editor | Custom user roles | Free |
| 5 | WP Statistics | Analytics & dashboard | Free |
| 6 | BackWPup | Backup & restore | Free |
| 7 | Wordfence | Security | Free (+ Paid) |
| 8 | Elementor | Page builder | Free |
| 9 | Gravity Forms | Alternative forms | Paid |
| 10 | PDF Embedder | Embed PDFs | Free |
| 11 | Akismet | Spam protection | Free |
| 12 | Jetpack | Performance & speed | Free |
| 13 | SendGrid | Email sending | Free |
| 14 | MonsterInsights | Google Analytics | Free |

### Installation Steps for Each Plugin

#### Plugin 1: WPForms (Incident Reporting)

1. **Go to:** Plugins → Add New

2. **Search:** "WPForms"

3. **Install & Activate**

4. **Initial Setup:**
   - Go to WPForms → Settings
   - Enter license key (if purchased)
   - Configure email notifications

#### Plugin 2: LearnDash (Training)

1. **Go to:** Plugins → Add New

2. **Search:** "LearnDash LMS"

3. **Install & Activate**

4. **Initial Setup:**
   - Go to LearnDash → Settings
   - Configure course settings
   - Set up user enrollment options

#### Plugin 3: User Role Editor

1. **Go to:** Plugins → Add New

2. **Search:** "User Role Editor"

3. **Install & Activate**

4. **Initial Setup:**
   - Go to Users → User Role Editor
   - Review default roles
   - Create custom roles (see User Roles section)

#### Plugin 4: WP Statistics

1. **Go to:** Plugins → Add New

2. **Search:** "WP Statistics"

3. **Install & Activate**

4. **Initial Setup:**
   - Go to Dashboard → WP Statistics
   - Configure tracking
   - Set up Google Analytics (optional)

#### Plugin 5: BackWPup

1. **Go to:** Plugins → Add New

2. **Search:** "BackWPup"

3. **Install & Activate**

4. **Initial Setup:**
   - Go to BackWPup → Add New Job
   - Name: "Daily Backup"
   - Select backup location (Dropbox, Google Drive, or email)
   - Schedule: Daily at 2 AM (Jakarta time)

#### Plugin 6: Wordfence (Security)

1. **Go to:** Plugins → Add New

2. **Search:** "Wordfence Security"

3. **Install & Activate**

4. **Initial Setup:**
   - Go to Wordfence → Settings
   - Enable two-factor authentication
   - Configure login security
   - Set up firewall rules

#### Plugin 7: Elementor (Page Builder)

1. **Go to:** Plugins → Add New

2. **Search:** "Elementor Website Builder"

3. **Install & Activate (Free version OK)

4. **Initial Setup:**
   - Go to Elementor → Settings
   - Configure page settings
   - Choose default template

#### Additional Plugins (Quick Setup)

**Installation Process (Same for all):**

1. Plugins → Add New
2. Search for plugin name
3. Click Install Now
4. Click Activate
5. Follow plugin setup wizard

**Plugins to install:**
- PDF Embedder
- Akismet
- Jetpack
- SendGrid
- MonsterInsights

---

## 🏗️ WEBSITE STRUCTURE SETUP

### Create Essential Pages

#### Page 1: HOME

```
Title: Home
URL: /home
Layout: Custom
Visibility: Public
Menu: Main Menu

Content Sections:
- Welcome Banner
- Quick Stats Box
- Latest Safety Alert
- Quick Links
- Featured News
- Footer
```

**Steps:**
1. Pages → Add New
2. Title: "Home"
3. Build with Elementor (drag & drop)
4. Add sections from CONTENT_GUIDE.md
5. Publish

#### Page 2: INCIDENT REPORTING

```
Title: Report an Incident
URL: /incident-reporting
Form: WPForms incident form
Visibility: Public (logged-in users only)
```

**Steps:**
1. Pages → Add New
2. Title: "Report an Incident"
3. Add description/instructions
4. Insert WPForms incident form (see Forms section)
5. Publish

#### Page 3: DOCUMENTS & POLICIES

```
Title: Documents & Policies
URL: /documents
Layout: Document gallery with categories
Visibility: Public
Content: 
  - OHS Policies
  - SOPs
  - Safety Data Sheets
  - Forms & Templates
  - Training Materials
```

**Steps:**
1. Pages → Add New
2. Title: "Documents & Policies"
3. Use Essential Grid plugin
4. Upload documents as PDFs
5. Organize by category
6. Publish

#### Page 4: TRAINING & E-LEARNING

```
Title: Training & E-Learning
URL: /training
Content:
  - New Employee Induction
  - Training Schedule
  - My Trainings
  - E-Certificates
  - Weekly Safety Tips
Plugins: LearnDash
```

**Steps:**
1. Pages → Add New
2. Title: "Training & E-Learning"
3. Add LearnDash courses
4. Set up training schedule
5. Configure certificates
6. Publish

#### Page 5: HSE DASHBOARD

```
Title: HSE Dashboard
URL: /hse-dashboard
Access: HSE Team & Management only
Content:
  - Incident Statistics
  - Zero Accident Days Counter
  - Open Reports Table
  - Corrective Action Tracker
  - Department Performance
Plugins: WP Statistics
```

**Steps:**
1. Pages → Add New
2. Title: "HSE Dashboard"
3. Restrict access to specific roles
4. Add WP Statistics dashboard
5. Add custom charts & graphs
6. Publish

#### Page 6: EMERGENCY CONTACTS

```
Title: Emergency Contacts
URL: /emergency
Access: Public
Content:
  - Emergency Hotline (Red Button)
  - HSE Team Contacts
  - Emergency Services
  - First Aid Locations
  - Evacuation Assembly Points
```

**Steps:**
1. Pages → Add New
2. Title: "Emergency Contacts"
3. Add contact information
4. Make emergency number prominent
5. Add maps for assembly points
6. Publish

#### Page 7: ABOUT US

```
Title: About Us
URL: /about
Content:
  - Company Overview
  - OHS Mission Statement
  - Safety Statistics
  - Contact Information
  - Leadership Team
```

**Steps:**
1. Pages → Add New
2. Title: "About Us"
3. Add company information
4. Add team photos
5. Add statistics
6. Publish

### Set Up Navigation Menu

1. **Go to:** Appearance → Menus

2. **Create Main Menu**
   ```
   Menu Name: Main Navigation
   Display Location: Primary Menu
   ```

3. **Add Pages to Menu**
   ```
   ├─ Home
   ├─ Report Incident
   ├─ Documents
   ├─ Training
   ├─ Emergency Info
   ├─ HSE Dashboard (for admins)
   └─ About Us
   ```

4. **Save Menu**

---

## 👥 USER ROLES CONFIGURATION

### Step 1: Access User Role Editor

1. **Go to:** Users → User Role Editor

2. **Review Existing Roles**
   - Administrator (keep as is)
   - Editor
   - Author
   - Contributor
   - Subscriber

### Step 2: Create Custom Roles

#### Role 1: REGULAR EMPLOYEE

1. **Click:** Add New Role

2. **Settings:**
   ```
   Role Name: Employee
   Display Name: Regular Employee
   Copy Capabilities From: Subscriber
   ```

3. **Grant Capabilities:**
   ```
   ✓ read
   ✓ upload_files
   ✓ edit_posts
   ✓ view_documents
   ✓ submit_incident_reports
   ```

4. **Save Role**

#### Role 2: HSE TEAM

1. **Click:** Add New Role

2. **Settings:**
   ```
   Role Name: hse_team
   Display Name: HSE Team/Supervisor
   Copy Capabilities From: Editor
   ```

3. **Grant Additional Capabilities:**
   ```
   ✓ edit_others_posts
   ✓ delete_others_posts
   ✓ manage_incident_reports
   ✓ view_hse_dashboard
   ✓ manage_users
   ✓ edit_documents
   ✓ export_data
   ✓ generate_certificates
   ```

4. **Save Role**

#### Role 3: MANAGEMENT

1. **Click:** Add New Role

2. **Settings:**
   ```
   Role Name: management
   Display Name: Management/Executive
   Copy Capabilities From: Editor
   ```

3. **Grant Capabilities:**
   ```
   ✓ read_hse_dashboard
   ✓ view_analytics
   ✓ generate_reports
   ✓ export_data
   ✓ approve_policies
   ✓ read (posts/documents only)
   ```

4. **Save Role**

### Step 3: Create User Accounts

#### Add Employee Account

1. **Go to:** Users → Add New

2. **Enter Information:**
   ```
   Username: emp_budi
   Email: budi.santoso@sinarejahtera.com
   First Name: Budi
   Last Name: Santoso
   Password: [Auto-generate]
   Role: Employee
   ```

3. **Send User Invitation**
   - Email sent automatically
   - Employee sets personal password
   - Account activated

#### Add HSE Team Account

1. **Go to:** Users → Add New

2. **Enter Information:**
   ```
   Username: hse_bambang
   Email: bambang.wijaya@sinarejahtera.com
   First Name: Bambang
   Last Name: Wijaya
   Password: [Auto-generate strong]
   Role: HSE Team
   ```

3. **Enable Two-Factor Authentication**
   - Go to Users → Bambang Wijaya
   - Enable 2FA
   - Send setup instructions

4. **Send Invitation**

#### Add Management Account

1. **Go to:** Users → Add New

2. **Enter Information:**
   ```
   Username: mgmt_suryanto
   Email: ceo@sinarejahtera.com
   First Name: Suryanto
   Last Name: [Title: CEO]
   Password: [Auto-generate strong]
   Role: Management
   ```

3. **Send Invitation**

### Step 4: Configure Access Restrictions

1. **Go to:** Plugins → Restrict Content Pro (or similar)

2. **Set Page Restrictions:**
   ```
   HSE Dashboard → HSE Team + Management only
   Admin Settings → Administrators only
   User Directory → Restricted
   ```

---

## 📋 FORMS & INCIDENT REPORTING SETUP

### Create Incident Report Form with WPForms

#### Step 1: Create New Form

1. **Go to:** WPForms → Add New

2. **Name Form:**
   ```
   Form Name: Incident Report Form
   Template: Blank Form
   ```

3. **Start Building**

#### Step 2: Add Form Fields

**Field 1: Incident Type**
```
Type: Dropdown
Label: Incident Type *
Options:
  - Accident
  - Near Miss
  - Unsafe Condition
  - Unsafe Action
  - Other
Required: YES
```

**Field 2: Date & Time**
```
Type: Date (Dual field)
Label: Date of Incident *
Label: Time of Incident *
Required: YES
```

**Field 3: Location**
```
Type: Select
Label: Location *
Options:
  - Office Building
  - Warehouse
  - Construction Site
  - Maintenance Area
  - Other
Required: YES
```

**Field 4: Specific Location**
```
Type: Text
Label: Specific Area/Room
Required: NO
```

**Field 5: Department**
```
Type: Select
Label: Department *
Options:
  - Office/Administration
  - Warehouse & Logistics
  - Construction
  - Maintenance
  - HR
  - Finance
  - Operations
Required: YES
```

**Field 6: Injured Person**
```
Type: Text
Label: Injured Person Name
Required: NO
```

**Field 7: Employee ID**
```
Type: Text
Label: Employee ID
Required: NO
```

**Field 8: Body Part Injured**
```
Type: Select
Label: Body Part Injured
Options:
  - Head
  - Neck
  - Upper Body
  - Arms/Hands
  - Lower Back
  - Legs/Feet
  - Other
Required: NO
```

**Field 9: Severity**
```
Type: Radio
Label: Severity Level
Options:
  - Minor (first aid)
  - Moderate (medical attention needed)
  - Severe (hospitalization needed)
Required: NO
```

**Field 10: Description - What Happened**
```
Type: Textarea
Label: What happened? *
Placeholder: Describe the incident in detail
Required: YES
```

**Field 11: Description - What Caused It**
```
Type: Textarea
Label: What caused it? *
Placeholder: What do you think caused this incident?
Required: YES
```

**Field 12: Description - Prevention**
```
Type: Textarea
Label: What could prevent it? *
Placeholder: What could have prevented this?
Required: YES
```

**Field 13: Photo/Video Upload**
```
Type: File Upload
Label: Upload Photos/Video Evidence
Allowed File Types: jpg, png, mp4, pdf
Max File Size: 10 MB
Required: NO
```

**Field 14: Witness Name**
```
Type: Text
Label: Witness 1 Name
Required: NO
```

**Field 15: Witness Contact**
```
Type: Text
Label: Witness 1 Contact Number
Required: NO
```

**Field 16: Second Witness**
```
Type: Text
Label: Witness 2 Name (optional)
Required: NO
```

**Field 17: Anonymous Reporting**
```
Type: Checkbox
Label: Report anonymously (do not reveal my name)
Required: NO
```

#### Step 3: Configure Form Settings

1. **Go to:** Settings → General
   ```
   Form Title: Incident Report Form
   Form Description: Report workplace incidents
   Post-Submit Message: "Thank you! Your report #[ID] has been submitted."
   ```

2. **Go to:** Settings → Notifications
   ```
   Notification 1:
     To: hse@sinarejahtera.com
     Subject: New Incident Report Submitted - [date]
     Message: Include all form details + incident ID
   
   Notification 2:
     To: {email} (submitter)
     Subject: Incident Report Confirmation
     Message: Thank you for reporting. Your reference #[ID]
   ```

3. **Go to:** Settings → Confirmations
   ```
   Confirmation Type: Message
   Display Message: "Your incident report has been submitted with ID: #[ID]. 
                    The HSE team will contact you within 24 hours."
   ```

4. **Save Form**

#### Step 4: Add Form to Page

1. **Go to:** Pages → Report an Incident

2. **Edit Page**

3. **Add Block:** WPForms

4. **Select Form:** "Incident Report Form"

5. **Publish**

---

## 📚 DOCUMENT MANAGEMENT SETUP

### Upload OHS Documents

#### Step 1: Create Document Categories

1. **Go to:** Media → Add New Category
   ```
   Category 1: OHS Policies
   Category 2: Standard Operating Procedures
   Category 3: Safety Data Sheets
   Category 4: Forms & Templates
   Category 5: Evacuation Maps
   Category 6: Training Materials
   ```

#### Step 2: Upload Documents

1. **Go to:** Media → Library

2. **Upload Each Document:**
   - OHS_Company_Policy_2026.pdf
   - SOP_Safe_Machine_Operation.pdf
   - SOP_Chemical_Handling.pdf
   - SOP_Emergency_Evacuation.pdf
   - Evacuation_Map_Floor_1.pdf
   - Evacuation_Map_Floor_2.pdf
   - [All other documents]

3. **Organize by Category**
   - Assign category while uploading
   - Add descriptions
   - Set featured image if applicable

#### Step 3: Create Document Page

1. **Go to:** Pages → Documents & Policies

2. **Edit with Elementor**

3. **Add Document Sections:**
   ```
   Section 1: OHS Policies
   - Display uploaded policy documents
   - Add download buttons
   - Add PDF preview

   Section 2: SOPs
   - List all Standard Operating Procedures
   - Organized by department
   - Search functionality

   Section 3: Forms
   - Incident Report Form
   - JSA Templates
   - Hazard Assessment Forms
   - Training Forms

   Section 4: Evacuation Maps
   - Floor maps
   - Assembly point locations
   - Emergency routes
   ```

4. **Add PDF Embedder Plugin**
   - Use [pdf url="..." width="100%"] shortcode
   - Allows viewing PDFs in page

5. **Publish Page**

---

## 🎓 TRAINING MODULE SETUP

### Set Up LearnDash LMS

#### Step 1: Create Training Course

1. **Go to:** LearnDash LMS → Courses → Add New

2. **Course 1: New Employee Induction**
   ```
   Title: New Employee Safety Induction
   Slug: employee-induction
   Status: Published
   ```

3. **Course Settings:**
   - Go to LearnDash → Course → Settings
   - Set course length: 30 minutes
   - Set completion requirement: 80% quiz score
   - Enable course certificate

#### Step 2: Add Course Lessons

**Lesson 1: Welcome & Company Overview**
```
Title: Welcome to PT Sinar Sejahtera
Content: 
  - Welcome video (5 min)
  - Company overview text
  - Video player embed
Order: 1
```

**Lesson 2: Safety Rules & Regulations**
```
Title: Safety Rules & Regulations
Content:
  - Safety video (10 min)
  - OHS policy summary
  - PPE requirements
  - Incident reporting process
Order: 2
```

**Lesson 3: Emergency Procedures**
```
Title: Emergency Procedures
Content:
  - Emergency procedures video (8 min)
  - Evacuation map
  - First aid locations
  - Emergency contact list
Order: 3
```

#### Step 3: Add Quiz

1. **Create Quiz:**
   - Title: "Safety Knowledge Quiz"
   - Required Score: 80%
   - Number of Questions: 10

2. **Add Quiz Questions:**
   ```
   Q1: What should you do if you see a hazard?
   A1: (Correct answer with explanation)
   
   Q2: When is PPE required?
   A2: (Correct answer with explanation)
   
   [Add 8 more questions from CONTENT_GUIDE.md]
   ```

3. **Set Passing Score:** 80%

#### Step 4: Generate Certificate

1. **Go to:** LearnDash → Certificates

2. **Create Certificate:**
   - Name: "Safety Induction Certificate"
   - Template: Professional certificate
   - Include fields:
     - Employee name
     - Completion date
     - Trainer name
     - Digital signature

3. **Save Certificate**

#### Step 5: Enroll Users in Course

1. **Go to:** LearnDash → Courses → Induction

2. **Go to:** Enroll Students

3. **Select Users:**
   - Add new employees
   - Bulk enroll option
   - Set enrollment deadline

4. **Send Enrollment Email**

#### Step 6: Create Training Schedule Page

1. **Go to:** Pages → Add New

2. **Title:** "Training Schedule"

3. **Add Training Calendar:**
   ```
   Use calendar plugin (e.g., Event Calendar)
   
   Add Training Events:
   - Date: June 25, 2026
     Title: Fire Safety Training
     Time: 09:00 AM - 12:00 PM
     Location: Conference Room A
     Trainer: Ir. Bambang Wijaya
     Capacity: 20 seats
     [Register Button]
   
   - Date: June 28, 2026
     Title: First Aid Training
     Time: 02:00 PM - 05:00 PM
     Location: Medical Room
     Trainer: Nurse Siti
     Capacity: 15 seats
     [Register Button]
   ```

4. **Publish Page**

---

## 📧 EMAIL NOTIFICATIONS SETUP

### Configure Email Service

#### Step 1: Set Up Email Provider

1. **Go to:** Plugins → SendGrid Integration

2. **Install & Activate**

3. **Get SendGrid API Key:**
   - Go to sendgrid.com
   - Create account or login
   - Go to API Keys
   - Create new API key
   - Copy key

4. **Add API Key to WordPress:**
   - Go to Settings → SendGrid
   - Paste API key
   - Set "From Email": hse@sinarejahtera.com
   - Save

#### Step 2: Configure Incident Report Notifications

Already set up in WPForms section:
```
Email 1: To HSE Team (hse@sinarejahtera.com)
Email 2: To Submitter (confirmation)
```

#### Step 3: Configure Training Notifications

1. **Go to:** LearnDash → Settings → Emails

2. **Set Email Templates:**
   ```
   New Course Enrollment:
     Subject: You're enrolled in [Course Name]
     Body: Welcome! Your training has been scheduled...
   
   Course Completion:
     Subject: Congratulations! You completed [Course Name]
     Body: Your certificate is ready to download...
   
   Quiz Failure:
     Subject: Quiz Attempt - [Course Name]
     Body: You didn't meet the passing score...
   ```

3. **Save Settings**

#### Step 4: Configure Automatic Reminders

1. **Go to:** Plugins → Add New

2. **Search:** "WP Scheduled Posts"

3. **Install & Activate**

4. **Create Reminders:**
   ```
   Reminder 1: Pending trainings (weekly)
   Reminder 2: Incident follow-up (24 hours after report)
   Reminder 3: Certificate expiration (30 days before)
   ```

---

## 🔒 SECURITY CONFIGURATION

### Step 1: Enable HTTPS

1. **Go to:** Settings → General

2. **Ensure URLs start with:**
   ```
   https://ohs17.wordpress.com
   ```

3. **Activate SSL Certificate**
   - Usually done automatically by WordPress.com
   - Verify padlock icon in browser

### Step 2: Configure Wordfence Security

1. **Go to:** Wordfence → Settings

2. **Enable Features:**
   ```
   ✓ Two-Factor Authentication
   ✓ Login Security
   ✓ Firewall
   ✓ Malware Scanner
   ✓ Email Alerts
   ```

3. **Set Login Policy:**
   ```
   Max Failed Logins: 5
   Lock Duration: 60 minutes
   Whitelist IPs: [Your office IP]
   ```

4. **Enable 2FA for Admin:**
   - Go to Users → Administrator
   - Enable Two-Factor Authentication
   - Use authenticator app (Google Authenticator)

### Step 3: Set Password Policy

1. **Go to:** Users → User Role Editor

2. **Configure Passwords:**
   ```
   Minimum Length: 12 characters
   Require: Uppercase, lowercase, numbers, special chars
   Password Expiry: 90 days
   ```

3. **Document Policy**
   - Create password policy document
   - Send to all users
   - Require acknowledgment

### Step 4: Configure Backups

1. **Go to:** BackWPup → Add New Job

2. **Job Settings:**
   ```
   Job Name: Daily Backup
   Start Time: 02:00 (Daily)
   What to backup: Database + Files
   Backup location: Dropbox or Google Drive
   Delete after: 30 days
   Email report to: admin@sinarejahtera.com
   ```

3. **Save & Schedule**

4. **Test Backup:**
   - Go to Jobs
   - Click "Run Now"
   - Verify backup created

### Step 5: Access Restrictions

1. **Go to:** Plugins → Restrict Content Pro

2. **Restrict Pages:**
   ```
   HSE Dashboard → Role: HSE Team, Management
   Admin Settings → Role: Administrator only
   User Directory → Role: Logged-in only
   ```

3. **Save Restrictions**

---

## ✅ TESTING CHECKLIST

### Desktop Testing

- [ ] Home page loads correctly
- [ ] All navigation links work
- [ ] Logo and branding display properly
- [ ] Emergency hotline button is prominent
- [ ] Quick stats dashboard shows data
- [ ] Safety alert displays correctly

### Mobile Testing

- [ ] All pages responsive on mobile
- [ ] Emergency hotline easy to tap
- [ ] Forms work on mobile
- [ ] Documents readable on phone
- [ ] Navigation menu collapses properly
- [ ] Images scale correctly

### Form Testing

- [ ] Incident form submits successfully
- [ ] All required fields validated
- [ ] File upload works
- [ ] Email notifications sent
- [ ] Confirmation message displays
- [ ] Report ID generated correctly
- [ ] Anonymous option works

### Access Control Testing

- [ ] Employees can submit reports
- [ ] Employees cannot access HSE dashboard
- [ ] HSE team can approve reports
- [ ] Management can view analytics
- [ ] Admin has full access
- [ ] Role restrictions working

### Email Testing

- [ ] Incident submission email sent to HSE
- [ ] Confirmation email sent to submitter
- [ ] Training enrollment emails work
- [ ] Password reset emails deliver
- [ ] Notification emails formatted correctly

### Training Module Testing

- [ ] Course enroll button works
- [ ] Video player works
- [ ] Quiz questions display
- [ ] Quiz scoring correct
- [ ] Certificate generates properly
- [ ] Certificate downloadable
- [ ] Completion recorded

### Security Testing

- [ ] Login page secure (HTTPS)
- [ ] Two-factor authentication works
- [ ] Failed login lockout activates
- [ ] Password change works
- [ ] Session timeout enforces
- [ ] SQL injection protected
- [ ] Cross-site scripting protected

### Performance Testing

- [ ] Home page loads <3 seconds
- [ ] Documents load without delay
- [ ] Forms responsive
- [ ] Dashboard loads <5 seconds
- [ ] No broken links
- [ ] Images optimize (not too large)

### Browser Compatibility

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

---

## 🎯 GO LIVE CHECKLIST

### Before Launch

- [ ] All content uploaded and reviewed
- [ ] All forms tested thoroughly
- [ ] User accounts created for first users
- [ ] Backups configured and tested
- [ ] Security hardened
- [ ] SSL certificate active
- [ ] Email notifications working
- [ ] Training modules functional
- [ ] Emergency contacts updated
- [ ] Document library complete
- [ ] Approval from HSE Manager obtained
- [ ] Approval from Management obtained

### Launch Day

- [ ] Announce launch to all employees
- [ ] Send login credentials
- [ ] Provide quick start guide
- [ ] Monitor system for issues
- [ ] Track error logs
- [ ] Respond to user questions quickly
- [ ] Document any bugs
- [ ] Take screenshots for documentation

### Post-Launch

- [ ] Send welcome email to all users
- [ ] Conduct training session on system usage
- [ ] Gather feedback
- [ ] Fix critical issues
- [ ] Create FAQs based on questions
- [ ] Send weekly usage statistics
- [ ] Plan improvements based on feedback
- [ ] Schedule review meeting

---

## 🔧 MAINTENANCE SCHEDULE

### Daily Tasks
```
✓ Monitor system health
✓ Check error logs
✓ Respond to support tickets
✓ Review incident reports
✓ Backup database
```

### Weekly Tasks
```
✓ Review user activity logs
✓ Check for updates/patches
✓ Update safety alerts if needed
✓ Review feedback
✓ Test critical functions
```

### Monthly Tasks
```
✓ Full system backup & restore test
✓ Security audit
✓ Performance optimization
✓ Update plugins/themes
✓ User role review
✓ Compliance check
✓ Send activity report to HSE Manager
```

### Quarterly Tasks
```
✓ Policy review and update
✓ Training content review
✓ Document audit
✓ User access review
✓ Security assessment
✓ Incident trend analysis
✓ Capacity planning
```

### Annual Tasks
```
✓ Full system audit
✓ Policy updates
✓ Security penetration testing
✓ Content refresh
✓ User training updates
✓ Budget review
✓ Strategic planning
```

### Plugin/Theme Updates

**Schedule:**
- Test updates on staging site first
- Schedule updates for low-traffic hours
- Always backup before updating
- Monitor for issues after update

**Workflow:**
1. Backup entire system
2. Update one plugin at a time
3. Test functionality
4. Record update in changelog
5. Repeat for next plugin

---

## 📞 SUPPORT & CONTACT

### Emergency Issues
```
Contact HSE Manager immediately:
Ir. Bambang Wijaya
+62-812-3456-7890
hse@sinarejahtera.com
```

### Technical Support
```
WordPress.com Support: https://wordpress.com/help
Plugin Support: (via individual plugin pages)
Document issues in: ISSUES_LOG.md
```

### User Support
```
Create FAQs document
Schedule weekly help sessions
Email: ohs-support@sinarejahtera.com
```

---

## 📚 Additional Resources

- **WordPress Documentation:** https://wordpress.org/support/
- **WPForms Documentation:** https://wpforms.com/docs/
- **LearnDash Documentation:** https://www.learndash.com/support/
- **Wordfence Documentation:** https://www.wordfence.com/docs/

---

## 🎉 COMPLETION CHECKLIST

- [ ] All pages created and published
- [ ] All forms tested and working
- [ ] User roles configured
- [ ] Security hardened
- [ ] Backups scheduled
- [ ] Email notifications set up
- [ ] Training modules created
- [ ] Content uploaded and organized
- [ ] Mobile responsive verified
- [ ] All testing passed
- [ ] Staff trained on system
- [ ] Approval from management
- [ ] Go-live announcement sent
- [ ] Post-launch monitoring active
- [ ] Feedback collection started
- [ ] First month review scheduled

---

## 📝 DOCUMENT INFORMATION

- **Created:** June 22, 2026
- **Version:** 1.0
- **Status:** Ready for Implementation
- **Last Updated:** June 22, 2026
- **Next Review:** July 22, 2026
- **Document Owner:** HSE Team
- **Contact:** hse@sinarejahtera.com

---

**🚀 YOUR OHS WEBSITE IS READY TO BUILD! 🚀**

**Questions?** Contact GitHub Support or HSE Manager
