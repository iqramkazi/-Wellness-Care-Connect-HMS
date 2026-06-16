# Care-Connect Wellness Platform
# Complete User Guide

---

## What is Care-Connect?

Care-Connect is a Hospital Management System with 3 types of users:

- **Admin** - Manages the hospital (adds doctors, staff, handles billing, views reports)
- **Doctor** - Treats patients (writes medical records, prescriptions, views own appointments)
- **Patient** - Uses hospital services (books appointments, views own records, pays bills)

---

## Who Can Do What? (Role Access Table)

| Feature | Admin | Doctor | Patient |
|---------|:-----:|:------:|:-------:|
| **Dashboard (stats, charts)** | Yes (all data) | Yes (own data) | No |
| **Add Doctor** | Yes | No | No |
| **Add Staff** | Yes | No | No |
| **View All Appointments** | Yes | No | No |
| **View Own Appointments** | No | Yes | Yes |
| **Complete/Cancel Appointment** | Yes | Yes | No |
| **View All Patients** | Yes | Yes | No |
| **View Patient Profile** | Yes | Yes | Only own |
| **Add Medical Record** | No | Yes | No |
| **Write Prescription** | No | Yes | No |
| **View Diagnosis Records** | Yes (all) | Yes (all) | Only own |
| **View Lab Tests** | Yes (all) | Yes (all) | Only own |
| **View Prescriptions** | Yes (all) | Yes (all) | Only own |
| **Generate Bill** | Yes | No | No |
| **Mark Bill as Paid** | Yes | No | No |
| **View All Bills** | Yes | No | No |
| **View Own Bills** | No | No | Yes |
| **Reports & Analytics** | Yes | No | No |
| **Book Appointment** | No | No | Yes |
| **Write Review for Doctor** | No | No | Yes |
| **Register as Patient** | No | No | Yes (self) |

---

## PART 1: Setting Up The Project (From Scratch)

### What You Need Before Starting
- A computer with internet connection
- No coding knowledge required, just follow the steps

### Step 1: Install Node.js
1. Open browser, go to **https://nodejs.org**
2. Click the big green **"Download"** button (LTS version)
3. Open the downloaded file
4. Click **Next → Next → Next → Install → Finish**
5. Done! Node.js is installed

### Step 2: Get a Free Database (Neon)
1. Open browser, go to **https://neon.tech**
2. Click **"Sign Up"** (use your Google account - quickest)
3. After login, click **"Create Project"**
4. Project name: type `careconnect`
5. Click **"Create"**
6. You will see a **Connection String** box - it looks like this:
   ```
   postgresql://neondb_owner:abc123@ep-something.neon.tech/neondb?sslmode=require
   ```
7. Click the **copy button** next to it
8. **Paste it somewhere safe** (Notepad) - you need it later

### Step 3: Get Free Login System (Clerk)
1. Open browser, go to **https://clerk.com**
2. Click **"Sign Up"** (use Google account)
3. Click **"Create Application"**
4. Application name: type `care-connect`
5. Under "Sign in options", make sure **Email** is checked
6. Click **"Create"**
7. You will see two keys on the next page:
   - **Publishable Key** - starts with `pk_test_...`
   - **Secret Key** - starts with `sk_test_...`
8. **Copy both keys** to Notepad

### Step 4: Set Up The Project
1. Open the `care-connect` project folder
2. Find the file named **`.env`** (if you can't see it, enable "Show hidden files" in folder settings)
3. Open `.env` with Notepad
4. Replace the content with:
   ```
   DATABASE_URL="paste-your-neon-connection-string-here"

   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=paste-your-pk_test-key-here
   CLERK_SECRET_KEY=paste-your-sk_test-key-here

   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
   NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
   ```
5. Replace the three placeholder values with your actual keys from Steps 2 and 3
6. **Save the file** (Ctrl+S)

### Step 5: Start The Project
1. Open **Command Prompt** (search "cmd" in Start Menu)
2. Navigate to the project folder:
   ```
   cd Desktop\Arfa\care-connect
   ```
   (change the path if your folder is somewhere else)
3. Type these commands one by one (press Enter after each):
   ```
   npm install
   ```
   (Wait 1-2 minutes for it to finish)
   ```
   npx prisma migrate dev --name init
   ```
   (Wait for "Database reset successful" or "Your database is now in sync")
   ```
   npm run dev
   ```
   (Wait for "Ready in ...ms")
4. Open browser, go to **http://localhost:3000**
5. You should see the login page!

---

## PART 2: Creating the Admin Account (First Time Only)

The first thing you need is an Admin account. This is a one-time setup.

1. On the login page, click **"Sign Up"**
2. Create an account with your email and password
3. After login, you will see a page with **"Register as Patient"** option
4. **Don't click that!** Instead, type this in the browser address bar:
   ```
   http://localhost:3000/setup
   ```
5. You will see **"Admin Setup"** page with your user ID
6. Click **"Make Me Admin"**
7. You will see **"Admin Account Created!"**
8. Click **"Go to Dashboard"**
9. **Refresh the page** (press F5 or Ctrl+R)
10. You should now see the full Admin sidebar with a **purple "Administrator" badge**

> **Note:** You can create maximum 2 admin accounts. For a second admin, use a different email and repeat the steps above.

---

## PART 3: Admin Guide (Hospital Management)

After becoming Admin, your sidebar will show these options:

### 3.1: Adding Doctors

This is the first thing admin should do - add doctors to the hospital.

1. Click **"Doctors"** in the sidebar
2. Click the **"+ Add Doctor"** blue button (top right)
3. Fill in the form:
   - **First Name** and **Last Name** (e.g., Rajesh Sharma)
   - **Email** - VERY IMPORTANT: use the email the doctor will use to login later
   - **Phone** number
   - **Specialization** (e.g., Cardiology, Dermatology, Pediatrics)
   - **License Number** (e.g., MH-CARD-2024-001)
   - **Department** (e.g., Cardiology)
   - **Designation** (e.g., Senior Consultant)
   - **Type** - Full Time or Part Time
   - **Bio** (optional) - short description of the doctor
4. Click **"Add Doctor"**
5. You will see a success message

> **How does the doctor login?** The doctor creates an account on the Sign Up page using the **same email** you entered here. The system automatically recognizes them as a Doctor.

### 3.2: Adding Staff Members

1. Click **"Staff"** in the sidebar
2. Click **"+ Add Staff"** button
3. Fill in:
   - Name, Email, Phone
   - **Role**: Nurse / Lab Technician / Receptionist / Pharmacist / Administrator / Accountant
   - **Department**: which department they work in
4. Click **"Add Staff Member"**

### 3.3: Viewing the Dashboard

1. Click **"Dashboard"** in the sidebar
2. You will see:
   - **4 colored cards** - Total Patients, Doctors, Appointments, Completed Consultations
   - **Bar Chart** - how many appointments per month (last 6 months)
   - **Pie Chart** - appointment breakdown (Pending, Scheduled, Completed, Cancelled)
   - **Recent Appointments** - last 5 appointments
   - **Available Doctors** - list of active doctors

### 3.4: Managing Appointments

1. Click **"Appointments"** in the sidebar
2. You see a table with all appointments
3. Each appointment has two action buttons:
   - **Green checkmark (✓)** - Click to mark appointment as **COMPLETED**
   - **Red cross (✗)** - Click to **CANCEL** the appointment
4. These buttons disappear once an appointment is completed or cancelled

### 3.5: Viewing Patient Profiles

1. Click **"Patients"** in the sidebar
2. You see a table of all registered patients
3. Click **"View Profile"** next to any patient
4. You will see:
   - Patient's photo/initials, name, email
   - Personal details (gender, DOB, blood group, etc.)
   - Emergency contact information
   - Medical history (all diagnosis records)
   - Ratings given by the patient

### 3.6: Generating a Bill

1. Click **"Billing"** in the sidebar
2. Click **"+ Generate Bill"** button
3. **Select the Patient** from dropdown
4. **Add items** (click "+ Add Item" for more rows):
   - Example: "Consultation Fee" - 500
   - Example: "Blood Test (CBC)" - 300
   - Example: "X-Ray" - 800
   - Click the trash icon to remove an item
5. Enter **Discount** amount (if any, e.g., 100)
6. Enter **Tax** amount (if any, e.g., 50)
7. Check the **Grand Total** at the bottom
8. Click **"Generate Bill"**
9. The bill is created with status **UNPAID**

### 3.7: Marking a Bill as Paid

1. Go to **"Billing"** page
2. Find the bill in the table
3. Click **"Mark Paid"** button next to the unpaid bill
4. Status changes from UNPAID (red) to PAID (green)

### 3.8: Viewing Reports

1. Click **"Reports"** in the sidebar
2. You see:
   - Total Patients, Doctors, Appointments, Revenue (in Rupees)
   - Appointment completion rate percentage
   - Completed vs Cancelled count

### 3.9: Viewing Medical Data (Read Only)

Admin can VIEW but NOT create these:
- **"Diagnosis"** - All diagnosis records from doctors
- **"Lab Tests"** - All lab test orders and results
- **"Prescriptions"** - All prescriptions written by doctors

---

## PART 4: Doctor Guide

### How to Get Doctor Access

1. The hospital Admin must first add you as a doctor (using your email)
2. Go to **http://localhost:3000**
3. Click **"Sign Up"**
4. Create account using the **SAME EMAIL** the admin entered for you
5. After sign up, you will **automatically** see the Doctor Dashboard
6. Sidebar will show a **blue "Doctor" badge**

> If you see "Register as Patient" instead of Doctor Dashboard, it means the admin hasn't added you yet, or you used a different email.

### What Doctors See in Sidebar:
- My Dashboard
- My Appointments
- Patients
- Add Medical Record
- Write Prescription
- Diagnosis
- Lab Tests
- Prescriptions
- Settings

### 4.1: Viewing Your Dashboard

1. Click **"My Dashboard"**
2. You see YOUR stats - your patients, your appointments, your consultations
3. Charts show YOUR appointment data

### 4.2: Adding a Medical Record

This is what you do after examining a patient.

1. Click **"Add Medical Record"** in sidebar
2. **Select Patient** from dropdown
3. **Select Doctor** (yourself) from dropdown
4. Fill in **Diagnosis** (e.g., "Mild Hypertension")
5. Fill in **Treatment** (e.g., "Prescribed Amlodipine 5mg daily. Lifestyle changes advised.")
6. Add **Clinical Notes** (optional) (e.g., "Patient BP was 140/90")
7. **Lab Tests section:**
   - Lab Test Ordered (e.g., "Complete Blood Count, Lipid Profile")
   - Lab Result (e.g., "CBC normal. Cholesterol slightly elevated")
8. **Vital Signs section:**
   - Blood Pressure (e.g., 140/90)
   - Heart Rate (e.g., 78 bpm)
   - Temperature (e.g., 98.6 F)
   - Weight (e.g., 72 kg)
   - Height (e.g., 170 cm)
   - SpO2 (e.g., 98%)
9. Click **"Save Medical Record"**

### 4.3: Writing a Prescription

1. Click **"Write Prescription"** (or go to Prescriptions → "+ Write Prescription")
2. Select **Patient** and **Doctor** (yourself)
3. Optionally link to an **Appointment**
4. Write **Medications** (one per line):
   ```
   1. Amlodipine 5mg - Once daily morning
   2. Atorvastatin 10mg - Once daily at night
   3. Paracetamol 500mg - As needed for pain
   ```
5. Enter **Dosage** instructions (e.g., "As prescribed, take with food")
6. Enter **Duration** (e.g., "30 days")
7. Add any **Notes** (e.g., "Review after 1 month. Monitor BP weekly.")
8. Click **"Save Prescription"**

---

## PART 5: Patient Guide

### How to Register as a Patient

1. Go to **http://localhost:3000**
2. Click **"Sign Up"**
3. Create account with your email and password
4. After login, you will see **"Register as Patient"** in the sidebar
5. Click on it and fill in:
   - **First Name** and **Last Name**
   - **Email** and **Phone**
   - **Date of Birth** (click and select date)
   - **Gender** (Male/Female/Other)
   - **Marital Status** (optional)
   - **Blood Group** (optional, e.g., B+)
   - **Address** (optional)
   - **Emergency Contact Name** and **Number** (optional but recommended)
   - **Medical History** (any allergies, past surgeries, conditions)
6. Click **"Register Patient"**
7. **Refresh the page** (F5)
8. Sidebar will change to show Patient options with a **green "Patient" badge**

### What Patients See in Sidebar:
- My Profile
- My Appointments
- My Medical History
- My Prescriptions
- My Bills
- Book Appointment
- Write Review
- Settings

### 5.1: Viewing Your Profile

1. Click **"My Profile"**
2. You see your personal information, appointment count
3. Quick links to jump to different sections
4. Your ratings and reviews

### 5.2: Booking an Appointment

1. Click **"Book Appointment"** in sidebar
2. Your name is **automatically filled** (as the patient)
3. Select a **Doctor** from the dropdown
4. Pick a **Date** (click on the date field)
5. Pick a **Time** (click on the time field)
6. Choose **Appointment Type**:
   - General - regular checkup
   - Specialist - specific specialist consultation
   - Emergency - urgent medical need
   - Follow Up - follow-up visit
7. Write **Notes** (describe your symptoms, e.g., "Having headaches for 3 days")
8. Click **"Book Appointment"**
9. If that time slot is already taken, you'll see an error - try a different time

### 5.3: Viewing Your Appointments

1. Click **"My Appointments"** in sidebar
2. You see a table with all your appointments:
   - Doctor name and specialization
   - Date, Time, Type
   - Status: PENDING (yellow), SCHEDULED (blue), COMPLETED (green), CANCELLED (red)

### 5.4: Viewing Your Medical History

1. Click **"My Medical History"** in sidebar
2. You see all your medical records:
   - Diagnosis and treatment from each visit
   - Lab tests and results
   - Doctor's notes
   - Vital signs (BP, heart rate, temperature, etc.)

### 5.5: Viewing Your Prescriptions

1. Click **"My Prescriptions"** in sidebar
2. You see all prescriptions:
   - Doctor who prescribed
   - List of medications
   - Dosage and duration
   - Special notes

### 5.6: Viewing Your Bills

1. Click **"My Bills"** in sidebar
2. You see:
   - **Total Due** amount (if any unpaid bills) - shown in red at top
   - **Bills table** - items, total, discount, grand total, status (PAID/UNPAID)
   - **Payment History** - all payments made

### 5.7: Writing a Review

1. Click **"Write Review"** in sidebar
2. Select your name (Patient) from dropdown
3. Select the **Doctor** you want to review
4. Click on **stars** (1 to 5) to rate:
   - 1 star = Poor
   - 2 stars = Below Average
   - 3 stars = Average
   - 4 stars = Good
   - 5 stars = Excellent
5. Write a **comment** about your experience
6. Click **"Submit Review"**
7. Your review will appear on the Doctor's profile page

---

## PART 6: Testing Everything (Step by Step)

Follow this exact order to test all features:

### Round 1: Admin Setup
- [ ] Open http://localhost:3000
- [ ] Sign up with email (e.g., admin@test.com)
- [ ] Go to http://localhost:3000/setup
- [ ] Click "Make Me Admin"
- [ ] Refresh page - see purple "Administrator" badge

### Round 2: Admin Adds Doctors & Staff
- [ ] Go to Doctors → "+ Add Doctor" → add a doctor (use email: doctor1@test.com)
- [ ] Add another doctor (email: doctor2@test.com)
- [ ] Go to Staff → "+ Add Staff" → add a Nurse
- [ ] Add a Receptionist
- [ ] Check Dashboard - Doctors count = 2, Staff visible

### Round 3: Patient Registers (use different browser or incognito)
- [ ] Open http://localhost:3000 in **Incognito/Private window**
- [ ] Sign up with new email (e.g., patient1@test.com)
- [ ] Click "Register as Patient" → fill form → submit
- [ ] Refresh → see green "Patient" badge
- [ ] Book an Appointment with Doctor 1
- [ ] Check "My Appointments" - booking visible

### Round 4: Admin Manages Appointments & Billing
- [ ] Go back to Admin browser
- [ ] Appointments → see patient's booking → click ✓ to complete
- [ ] Billing → Generate Bill for the patient (add items) → Generate
- [ ] Billing → click "Mark Paid"
- [ ] Reports → check stats updated

### Round 5: Doctor Logs In (use another incognito window)
- [ ] Open http://localhost:3000 in **new incognito window**
- [ ] Sign up with **doctor1@test.com** (same email admin used)
- [ ] Automatically see Doctor Dashboard with blue badge
- [ ] Add Medical Record for the patient
- [ ] Write Prescription for the patient
- [ ] Check Diagnosis page - record visible

### Round 6: Patient Checks Everything
- [ ] Go back to patient's browser
- [ ] My Medical History → doctor's record visible
- [ ] My Prescriptions → prescription visible
- [ ] My Bills → bill visible with PAID status
- [ ] Write Review → rate the doctor → submit

### Round 7: Final Verification
- [ ] Admin: Dashboard shows all updated stats
- [ ] Admin: Doctor profile shows patient's review
- [ ] Patient: My Profile shows correct appointment count

---

## PART 7: Troubleshooting

| Problem | Solution |
|---------|----------|
| Page shows error | Make sure `npm run dev` is running in command prompt |
| Can't see login page | Check browser URL is http://localhost:3000 |
| "Register as Patient" showing for admin | Go to /setup and click "Make Me Admin", then refresh |
| Doctor sees "Register as Patient" | Admin must add doctor with the SAME email first |
| No doctors in appointment dropdown | Admin needs to add doctors first |
| Sidebar not changing after role change | Press F5 or Ctrl+R to refresh the page |
| Database error | Check .env file has correct DATABASE_URL from Neon |
| "npm" not found | Install Node.js from https://nodejs.org first |
| Project not starting | Run `npm install` first, then `npm run dev` |

---

## PART 8: Quick URLs Reference

| URL | Purpose | Who Can Access |
|-----|---------|---------------|
| http://localhost:3000 | Home (auto-redirects based on role) | Everyone |
| /setup | Create Admin account (first time only) | New users |
| /admin/reset | Clear all database data | Admin |
| /dashboard | Admin Dashboard | Admin only |
| /doctor | Doctor Dashboard | Doctor only |
| /patient/self | Patient Profile | Patient only |
| /patient/registration | Register as Patient | New users |
| /record/doctors/new | Add new Doctor | Admin only |
| /record/staff/new | Add new Staff | Admin only |
| /appointment/new | Book Appointment | Patient |
| /medical-records/new | Add Medical Record | Doctor |
| /prescriptions/new | Write Prescription | Doctor |
| /billing/new | Generate Bill | Admin |
| /reviews/new | Write Doctor Review | Patient |
| /record/appointments | View all Appointments | Admin |
| /record/patients | View all Patients | Admin, Doctor |
| /record/doctors | View all Doctors | Admin |
| /record/staff | View all Staff | Admin |
| /billing | Billing & Payments | Admin |
| /reports | Reports & Analytics | Admin |
| /diagnosis | Diagnosis Records | Admin, Doctor |
| /lab-tests | Lab Tests | Admin, Doctor |
| /prescriptions | All Prescriptions | Admin, Doctor |
| /my-appointments | My Appointments | Patient |
| /my-records | My Medical History | Patient |
| /my-prescriptions | My Prescriptions | Patient |
| /my-bills | My Bills | Patient |
| /settings | Account Settings | Everyone |
