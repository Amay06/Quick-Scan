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

