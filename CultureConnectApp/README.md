# CultureConnect

## Project Overview
CultureConnect is a multicultural community event mobile application developed using React Native, Expo, PHP, and MySQL. The application allows users to explore cultural events, RSVP to events, comment on events, receive reminder notifications, and navigate event locations using Google Maps integration.

The application was designed to promote multicultural inclusion, community engagement, and cultural awareness through an interactive and user-friendly mobile platform.

---

# Features

## User Features
- User Registration and Login
- Persistent Login System
- Browse Cultural Events
- RSVP to Events
- Add Live Comments
- Event Reminder Notifications
- Google Maps Integration
- Dark Mode Support

## Admin Features
- Role-Based Admin Access
- Add New Events
- Upload Event Images
- Manage Dynamic Event Content

---

# Technology Stack

## Frontend
- React Native
- Expo
- JavaScript

## Backend
- PHP
- MySQL

## Development Tools
- VS Code
- XAMPP
- phpMyAdmin
- Expo Go
- GitHub

---

# Installed Dependencies

## Frontend Dependencies
- react-navigation
- @react-navigation/native
- @react-navigation/native-stack
- @react-navigation/bottom-tabs
- expo-image-picker
- expo-notifications
- @react-native-async-storage/async-storage
- react-native-safe-area-context
- react-native-screens
- react-native-vector-icons

## Backend Technologies
- PHP
- MySQL
- Apache Server (XAMPP)

---

# Setup Guide

## Frontend Setup

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start Expo

```bash
npm start
```

### Step 3: Run Application
- Press `w` for web testing
- Scan QR code using Expo Go for mobile testing

---

# Backend Setup

### Step 1
Place the `cultureconnect_api` folder inside XAMPP `htdocs`.

### Step 2
Start:
- Apache
- MySQL

using the XAMPP Control Panel.

### Step 3
Open phpMyAdmin and import the provided SQL database file.

---

# Database Tables

The application uses the following MySQL tables:
- users
- events
- comments
- rsvps

---

# API Documentation

## Authentication APIs
- `register.php` → Registers new users
- `login.php` → Authenticates users

## Event APIs
- `get_events.php` → Retrieves all events
- `add_event.php` → Adds new events

## Interaction APIs
- `rsvp.php` → Stores RSVP records
- `get_rsvps.php` → Retrieves RSVP history
- `add_comment.php` → Adds user comments
- `get_comments.php` → Retrieves event comments

---

# Security Features

The following security mechanisms were implemented:
- Password hashing using `password_hash()`
- Password verification using `password_verify()`
- Prepared statements to prevent SQL injection
- Input validation and sanitization
- Role-based access control
- Protected admin functionality
- Image type validation for uploads

---

# Theme Rationale

CultureConnect was designed to encourage multicultural community participation and social interaction. The application allows users from diverse cultural backgrounds to discover festivals, workshops, food markets, and cultural celebrations within their community.

The app theme promotes:
- Diversity
- Inclusion
- Community engagement
- Cultural awareness

The visual design uses warm cultural colors, event imagery, and interactive features to create a welcoming and engaging user experience.

---

# Team Roles and Contributions

## Frontend Development - Ayesha Nadeem
- React Native UI development
- Navigation system
- Dark mode implementation
- Responsive mobile design

## Backend Development - Jay
- PHP API development
- Database integration
- Authentication system
- Event management APIs

## Database Design - Nipa Das
- MySQL database creation
- Table relationships
- Data storage structure

## Security Implementation - Munish
- Password hashing
- Prepared statements
- Input validation
- Role-based admin access

## Testing and Debugging - Ayesha Nadeem
- Web testing
- Mobile testing using Expo Go
- API debugging
- Feature testing

---

# Cross-Platform Support

The application was successfully tested on:
- Web Browser
- Android Mobile Device using Expo Go

---

# Future Improvements

Possible future enhancements include:
- Cloud database hosting
- Real-time push notifications
- Event analytics dashboard
- AI event recommendations
- Chat functionality
- Online ticket booking

---

# References

Expo. (2025). *Expo documentation*. https://docs.expo.dev/

Meta Platforms, Inc. (2025). *React Native documentation*. https://reactnative.dev/

The PHP Group. (2025). *PHP documentation*. https://www.php.net/docs.php

Oracle. (2025). *MySQL documentation*. https://dev.mysql.com/doc/

OpenJS Foundation. (2025). *npm documentation*. https://docs.npmjs.com/