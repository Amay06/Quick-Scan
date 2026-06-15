# QR-Based Event Check-In System

## Overview

This project is a lightweight event management and attendee verification system built using **Google Apps Script**, **Google Sheets**, and a browser-based **QR Scanner Web App**.

The system automates attendee communication by generating QR codes, emailing them to registered participants, and validating entries in real time during the event.

The solution was developed to streamline attendee management for large-scale events conducted by the Entrepreneurship Cell, IIT Madras.

---

## Features

### Automated QR Code Generation

* Generates a unique QR code for every registered participant.
* Uses the participant's email address as the encoded identifier.
* Prevents duplicate QR generation through tracking columns in Google Sheets.

### Bulk Email Distribution

* Sends personalized event reminder emails.
* Attaches attendee-specific QR codes.
* Automatically records email delivery status.

### Real-Time Entry Verification

* Browser-based QR scanner using the device camera.
* Instant validation against attendee database.
* Prevents duplicate entries through one-time QR usage.

### Attendance Tracking

* Marks attendees as checked-in.
* Detects previously used QR codes.
* Flags invalid registrations.

---

## System Architecture

```text
Google Sheets
       │
       ▼
Google Apps Script
       │
 ┌─────┴─────┐
 │           │
 ▼           ▼
QR Generator Email Sender
 │
 ▼
Attendee Inbox

Event Day
    │
    ▼
Web QR Scanner
    │
    ▼
Verification Engine
    │
    ▼
Google Sheets Database
```

---

## Technology Stack

### Backend

* Google Apps Script
* Google Sheets API
* MailApp
* UrlFetchApp

### Frontend

* HTML
* CSS
* JavaScript

### QR Processing

* html5-qrcode
* QR Code Generator API

---

## Workflow

### Registration Database

Attendee information is stored in Google Sheets.

| Column  | Purpose               |
| ------- | --------------------- |
| Name    | Participant Name      |
| Email   | Registered Email      |
| QR_SENT | Email Delivery Status |
| USED    | Attendance Status     |

---

### QR Distribution

For each registered participant:

1. Generate QR code.
2. Encode attendee email.
3. Send personalized email.
4. Mark QR_SENT as YES.

---

### Event Check-In

When a participant arrives:

1. QR code is scanned.
2. Email is extracted.
3. Database lookup is performed.
4. Attendance status is checked.

Possible outcomes:

#### VALID

* Participant exists.
* QR not previously used.
* Entry granted.

#### USED

* Participant exists.
* QR already scanned.
* Entry denied.

#### INVALID

* Participant not found.
* Entry denied.

---

## Key Functionalities

### sendQRCodes()

Responsible for:

* Reading attendee information
* Generating QR codes
* Sending emails
* Updating delivery status

### doGet()

Creates the web-based QR scanner interface.

### verifyEmail()

Performs attendee verification and attendance tracking.

---

## Use Cases

This system can be used for:

* Conferences
* Startup Summits
* University Events
* Closed-Door Founder Sessions
* Workshops
* Networking Events
* Hackathons

---

## Sample Event

The system was deployed for attendee management and access control for an Entrepreneurship Cell IIT Madras event featuring entrepreneur and investor Pratham Mittal.

---

## Future Improvements

* Dynamic attendee IDs instead of email-based QR codes
* Admin dashboard for live attendance monitoring
* Real-time analytics
* Event capacity tracking
* WhatsApp QR distribution
* Attendance export functionality
* Multi-event support
* Secure encrypted QR tokens

---

## Results

* Eliminated manual attendee verification
* Reduced event check-in time
* Prevented duplicate entries
* Enabled scalable attendance management for large events
* Automated participant communication workflow

---

## Author

Harin Raam A

Entrepreneurship Cell, IIT Madras

Interests: Entrepreneurship, Automation, Operations, Venture Capital, and Product Development.
