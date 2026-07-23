# BulkSenderPro — WhatsApp Bulk Messaging & CRM Platform
# Project Requirement Document

This document explains the BulkSenderPro web application in a simple way for discussion and approval.

---

## 1. Project Overview

BulkSenderPro is a web-based SaaS platform that allows businesses to send bulk WhatsApp messages to thousands of customers at once. Instead of requiring expensive official WhatsApp Business API accounts from Meta, users simply scan a QR code from their personal or business WhatsApp to connect their number to the platform.

The platform is built on a **multi-tenant architecture**, meaning multiple businesses (tenants) can use the same system independently. Each business gets its own isolated workspace with its own contacts, campaigns, devices, and billing.

Key capabilities include:
- Connecting multiple WhatsApp numbers via QR code scanning
- Importing and managing customer contact lists
- Creating and sending bulk messaging campaigns with personalized content
- Setting up automated keyword-based auto-replies
- Tracking message delivery in real time (Sent, Delivered, Read)
- Built-in anti-ban protection with smart sending delays

---

## 2. User Scenarios

### A. Connecting a WhatsApp Number

**Example:** Rahul owns a retail business. He logs into BulkSenderPro, goes to the "WA Devices" section, and clicks "Add WhatsApp Device." A QR code appears on screen. He opens WhatsApp on his phone, goes to Settings → Linked Devices, and scans the QR code. Within 5 seconds, his WhatsApp number is connected and shows a green "Connected" status. He can now send bulk messages from this number.

### B. Sending a Bulk Campaign

**Example:** Meena runs a clothing store and wants to announce a festive sale to all her customers. She goes to "Bulk Campaigns" and clicks "Launch Campaign." She enters the campaign name as "Diwali Sale 2026", selects her connected WhatsApp device as the sender, chooses "All Stored Contacts" as recipients, and types the message:

> "Hi {first_name}, our Diwali Sale starts tomorrow! Get up to 50% off on all collections. Visit us today!"

She also attaches a promotional image (JPG, under 5MB). She sets the anti-ban delay to 25–50 seconds between each message and clicks "Queue Campaign." The system sends each message one by one with random delays to protect her number from being banned.

### C. Tracking Campaign Progress

**Example:** After Meena starts her campaign, she opens the Campaign Dashboard. She can see a live progress bar showing 76% completion. The dashboard displays real-time counters: Total Recipients (500), Queued (120), Sent (350), Delivered (340), Read (280), and Failed/Skipped (10). She also sees a Recipient Transmission Log table showing each contact's phone number, delivery status, and the exact time the message was dispatched.

### D. Managing Contacts via CRM

**Example:** Vikram manages marketing for a coaching institute. He has 2,000 student phone numbers in an Excel file. He goes to "Contacts CRM", clicks "Import CSV", uploads the file, and all contacts are imported with their names, phone numbers, and email addresses. He then creates contact groups like "Batch A Students" and "Batch B Students" to organize them. When creating a campaign, he can choose to send messages only to a specific group instead of all contacts.

### E. Adding a Single Contact Manually

**Example:** Anita receives a new customer inquiry over the phone. She opens "Contacts CRM", clicks "Add Contact", fills in the customer's first name, last name, phone number (with country code, e.g., 919876543210), email address, assigns the contact to a group (e.g., "Hot Leads"), and checks the "Consent given" checkbox to confirm the customer has opted in to receive messages.

### F. Setting Up Auto-Replies

**Example:** Deepak runs a travel agency. He receives hundreds of WhatsApp messages daily asking about pricing. He goes to "Auto Replies" and creates a rule:

- **Trigger Keyword:** "price"
- **Match Type:** Contains Keyword (triggers if the word "price" appears anywhere in the message)
- **Reply Message:** "Thank you for your interest! Please visit our website for the latest pricing: www.example.com"
- **Cooldown:** 5 minutes (so the same person doesn't get the reply repeatedly)
- **Apply To:** All Connected Devices

Now, whenever any customer sends a message containing the word "price", the system automatically replies without Deepak needing to respond manually.

### G. Blocking a Customer (Opt-out / Suppression)

**Example:** A customer named Suresh requests to stop receiving promotional messages. The admin goes to "Opt-out List", enters Suresh's phone number (e.g., 919812345678), adds a reason ("Customer requested opt-out on July 15th"), and clicks "Add to Block List." From now on, Suresh's number is automatically excluded from all future bulk campaigns.

### H. Inviting a Team Member

**Example:** Priya is the Tenant Admin for her company's workspace. She needs her marketing executive, Karan, to create campaigns. She goes to "Settings", scrolls to "Invite Team Member", enters Karan's name, email, and a temporary password, and selects the role "Marketing User (Create Campaigns & Contacts)." Karan can now log in with his own credentials, but he has limited access — he can create campaigns and manage contacts, but cannot change billing or workspace settings.

### I. Pausing Messages on Weekends

**Example:** A B2B company only wants to send messages during business hours on weekdays. The admin goes to "Settings" → "Restricted Sending Window" and sets:

- **Start Sending At:** 08:00
- **Stop Sending At:** 20:00
- **Block weekend dispatches:** Enabled

Now, even if a campaign is running, no messages will be sent on Saturdays, Sundays, or outside the 8 AM – 8 PM window. This helps comply with TCPA/GDPR messaging regulations.

### J. Upgrading the Subscription Plan

**Example:** Ravi's company is on the Growth Plan (₹6,000/year) but needs more WhatsApp channels and higher contact limits. He goes to "Billing & Plans" and clicks "Upgrade" on the Enterprise Plan (₹10,000/year). The system shows a message: "Your request to upgrade to the Enterprise Plan is currently awaiting Super Admin approval." Once the Super Admin approves, the plan is upgraded and higher limits take effect immediately.

---

## 3. User Roles

BulkSenderPro supports two types of users within each workspace:

### A. Tenant Admin
The primary account owner who has complete control over the workspace. Can manage all modules including billing, settings, devices, team members, campaigns, and contacts.

### B. Marketing User
A team member invited by the Tenant Admin with restricted access. Can create and manage campaigns and contacts but cannot access billing, workspace settings, or device management.

---

## 4. Tenant User Features

- Register and Login with email and password
- View Dashboard with key metrics (Campaigns count, Messages Sent, Success Rate, Read Rate)
- Connect WhatsApp numbers via QR code scanning
- Manage multiple WhatsApp device sessions (Connect, Disconnect, Delete)
- Access WhatsApp Groups from connected devices
- Import contacts via CSV file upload
- Add contacts manually with name, phone, email, group, and consent status
- Create and manage contact groups (e.g., "Hot Leads", "VIP Customers")
- Search and filter contacts by name, phone, email, or group
- View CRM Statistics (Total contacts, Suppressed/Opt-out count)
- Add phone numbers to the Opt-out / Suppression list with reason
- Create bulk messaging campaigns with:
  - Campaign name
  - Optional scheduled date and time
  - Sender device selection
  - Recipient targeting (All Contacts, Select Group, Custom Numbers, or CSV Upload)
  - Message template with merge tags ({first_name}, {last_name}, {var1} to {var5})
  - Media attachment (JPG, PNG, MP4, PDF — max 5MB)
  - Anti-ban delay configuration (Min and Max delay in seconds)
- View real-time campaign progress (Total Recipients, Queued, Sent, Delivered, Read, Failed/Skipped)
- Start, Pause, and Cancel campaigns
- View Recipient Transmission Logs with status and dispatch time
- Create keyword-based auto-reply rules with:
  - Trigger keyword or phrase
  - Match type (Contains, Exact, Starts With, Wildcard)
  - Device-specific or global application
  - Reply message (supports Markdown and emojis)
  - Optional media attachment
  - Cooldown interval and priority order
  - Enable/Disable toggle
- View Auto-Reply dispatch logs and history
- View current subscription plan and billing status
- Request plan upgrades (Starter, Growth, Enterprise)
- View subscription period and plan limits
- Change account password
- Logout

---

## 5. Admin / Super Admin Features

The Super Admin has complete system control over all tenant workspaces:

- Full CRUD (Create, Read, Update, Delete) operations on all data
- Create and manage tenant workspaces
- Manage tenant user accounts and credentials
- Approve or reject plan upgrade requests from tenants
- Define subscription plans and their limits:
  - Number of WhatsApp Device Channels allowed
  - Stored Contacts CRM limit
  - Monthly Bulk Campaigns limit
  - Media Attachment Library storage limit
  - Team Seats limit
- Monitor all tenant activity and usage
- Activate or deactivate tenant accounts
- Manage global system settings
- View system-wide reports and analytics
- Send system-level announcements and notifications

---

## 6. Workspace Settings (Managed by Tenant Admin)

- **Workspace Profile:** Set company/workspace name and description
- **Team Member Access:** Invite team members with name, email, temporary password, and role assignment. View and manage existing team seats (e.g., 2/5 seats used)
- **Restricted Sending Window:** Configure allowed sending hours (e.g., 08:00 to 20:00) and toggle weekend blocking for regulatory compliance
- **Change Password:** Update login credentials with current password verification

---

## 7. Subscription Plans

| Feature | Starter Plan | Growth Plan | Enterprise Plan |
|---|---|---|---|
| Price | ₹4,500 /year | ₹6,000 /year | ₹10,000 /year |
| WhatsApp Device Channels | 1 | 3 | Unlimited |
| Stored Contacts CRM Limit | 1,000 | 5,000 | Unlimited |
| Monthly Bulk Campaigns | 50 | 250 | Unlimited |
| Media Attachment Library | 50MB | 250MB | 1GB |
| Team Seats | 1 | 5 | 20 |
| Description | For small businesses starting with automated messaging | For growing agencies and businesses | Complete suite with unlimited scale and custom support |

Plan upgrades require Super Admin approval.

---

## 8. Suggested Workflow

1. **Super Admin creates a tenant workspace** and provides login credentials to the business owner (Tenant Admin).
2. **Tenant Admin logs in** and sets up the workspace profile (company name, description).
3. **Tenant Admin connects a WhatsApp number** by going to "WA Devices" and scanning a QR code from their phone.
4. **Tenant Admin imports contacts** via CSV upload or adds them manually through the Contacts CRM. Contacts are organized into groups.
5. **Tenant Admin (or Marketing User) creates a bulk campaign**, selects the sender device, chooses recipients, writes a personalized message template using merge tags, optionally attaches a media file, and configures anti-ban delay settings.
6. **The campaign is queued and started.** Messages are dispatched one by one with random delays between each send to avoid WhatsApp banning the number.
7. **The campaign dashboard shows real-time progress** — tracking each message as Queued → Sending → Sent → Delivered → Read, or Failed/Skipped.
8. **Auto-reply rules handle incoming messages** automatically based on configured keyword triggers, reducing manual response effort.
9. **Customers who opt out are added to the Suppression List**, ensuring they are automatically excluded from all future campaigns.
10. **Reports and activity trails are generated** for business analysis, showing campaign performance, delivery rates, and user activity history.

---

## 9. Key Technical Features

- **QR Code WhatsApp Pairing:** No Meta Business API or developer account required. Simply scan and connect.
- **Anti-Ban Jitter Algorithm:** Configurable random sleep delays (e.g., 25–50 seconds) between each message to simulate natural human typing cadence and protect numbers from being banned.
- **Merge Tag Personalization:** Dynamic fields like {first_name}, {last_name}, {var1}–{var5} allow each recipient to receive a personalized message from a single template.
- **Multi-Device Support:** Connect and manage multiple WhatsApp numbers within a single workspace. Each device shows connection status, heartbeat, and daily send count.
- **Real-Time Delivery Tracking:** Live tracking of message states — Queued, Sending, Sent, Delivered, Read, and Failed/Skipped — with exact dispatch timestamps.
- **Restricted Sending Windows:** Enforce business-hour-only sending and block weekend dispatches to comply with TCPA/GDPR regulations.
- **Multi-Tenant Architecture:** Each business workspace is completely isolated with its own contacts, campaigns, devices, and billing.
- **AES-256-GCM Session Encryption:** Every WhatsApp session is encrypted and isolated with unique security tokens.
- **Role-Based Access Control:** Tenant Admin and Marketing User roles with different permission levels.
- **Activity Trail:** Complete audit log of all user actions (login, device created/deleted, campaign created/started, etc.) with timestamps.

---

## 10. Expected Benefits

- Easy bulk WhatsApp messaging without technical complexity
- No expensive Meta Business API account required
- Personalized messages improve customer engagement and read rates
- Anti-ban protection keeps WhatsApp numbers safe
- Automated replies reduce manual customer support workload
- Contact groups and CRM enable targeted, segmented marketing
- Real-time tracking provides immediate campaign performance visibility
- Subscription-based model enables scalable business growth
- Team collaboration with role-based access control
- Compliance-friendly with opt-out management and sending window restrictions
- Activity trail ensures complete audit transparency
- Reduced operational effort through automation and smart scheduling
