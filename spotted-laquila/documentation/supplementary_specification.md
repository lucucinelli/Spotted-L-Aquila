# Spotted L'Aquila — Supplementary Specification

**Version:** `<1.0>`  
**Date:** 23/dec/2026  
**Document Identifier:** Supp01  
**Company:** `<Company Name>`  

## Revision History

| Date | Version | Description | Author |
| :--- | :--- | :--- | :--- |
| 23/dec/2026 | 1.0 | | Andrea, Ludovica, Leire |

---

## Table of Contents

1. Introduction
   * 1.1 Purpose
2. Usability
3. Reliability
   * 3.1 Availability
   * 3.2 Input Validation and Error Handling
   * 3.3 Data Integrity
4. Performance
   * 4.1 Feed Loading Time
   * 4.2 Map and Marker Rendering
5. Security
   * 5.1 RLS
   * 5.2 Location Privacy
6. Supportability
   * 6.1 Modularity and Maintainability
   * 6.2 Source Control and Standards
7. Design Constraints
   * 7.1 Front-end Technology: React and Vite
   * 7.2 Programming Languages: JavaScript and JSX
   * 7.3 CSS library: TailwindCSS
   * 7.4 Redux and Redux Toolkit
   * 7.5 React Router
   * 7.6 Public deployment with Vercel
8. External Interfaces
   * 8.1 Persistent storage and external data with Supabase
   * 8.2 OpenStreetMap
   * 8.3 Nominatim

---

## 1. Introduction

### 1.1 Purpose

The purpose of this Supplementary Specification is to define the non-functional requirements for Spotted L'Aquila that are not readily captured in the use-case model. Specifically, it covers quality attributes (usability, reliability, performance, and supportability), design constraints, and external interfaces, while legal and regulatory considerations are intentionally omitted.

---

## 2. Usability

The application shall require no formal training or user manual for standard university students. A first-time user shall be able to locate a post by category or publish a new listing within 2 minutes. In other words, it shall provide an intuitive, easy-to-understand, and responsive interface across desktop computers, tablets, and mobile phones, ensuring that content and interactive elements do not overlap or become inaccessible. The UI must clearly display:

* A responsive navigation bar used to switch between various sections of the application;
* Published posts as cards or list items (showing title, category, and publication date) and full post details with associated comments;
* Search, filter (category, time, location, distance), and sorting controls;
* User profile sections (own published posts, liked posts, saved posts, and comments);
* Interactive Lost & Found map with distinguishable markers and pop-ups showing report information;
* Clear error messages when invalid credentials or fields are entered, no search results are found, or external services/requests fail.

---

## 3. Reliability

### 3.1 Availability

As a university community web platform, the system should target high availability. For this reason, a persistent layer has been introduced. Moreover, if the external geocoding service (Nominatim API) or map tile server (OpenStreetMap) is temporarily unreachable, the application must not crash. It shall display a clear error message and still allow users to browse non-map-based posts (Academic Life and Community Support) normally.

### 3.2 Input Validation and Error Handling

All required fields are validated before submission so that invalid or incomplete data cannot be saved, and updates or deletions are accurately reflected in the application. Additionally, the system handles errors and unexpected failures gracefully without becoming unusable, displaying appropriate error messages when requests fail, data cannot be retrieved, or an external service is unavailable.

### 3.3 Data Integrity

Posts, comments, and favorites must be consistently linked to valid `user_id` and `post_id` records as defined in the relational schema. Deleting a post shall gracefully handle its associated comments and favorites (cascade delete or archival).

---

## 4. Performance

### 4.1 Feed Loading Time

Under normal network conditions, the main post feed (list or grid view) and filtered search results shall render immediately.

### 4.2 Map and Marker Rendering

The interactive Lost & Found map using Leaflet/OpenStreetMap shall load map tiles and display active geo-localized markers with pop-ups immediately or within a few seconds.

---

## 5. Security

### 5.1 RLS

The application shall restrict publishing and interactive operations to authenticated users. Unauthenticated visitors cannot create, edit or delete posts, comment, reply or save posts. Access restrictions are enforced by the database, not only by the interface. Moreover, the application shall protect user information and prevent unauthorized access to personal data.

### 5.2 Location Privacy

The application shall use the user position only to find objects nearby without storing it.

---

## 6. Supportability

### 6.1 Modularity and Maintainability

The front-end codebase shall follow a modular, component-based architecture (e.g., reusable UI cards, forms, and map components) with clear separation of concerns between presentation and API communication.

### 6.2 Source Control and Standards

All source code, documentation, and issue tracking shall be maintained in the project's GitHub repository following consistent naming conventions and clean commit histories.

---

## 7. Design Constraints

### 7.1 Front-end Technology: React and Vite

The application shall be developed using React 19 and Vite, following the framework and development environment required by the course.

### 7.2 Programming Languages: JavaScript and JSX

The front-end application is developed using modern JavaScript (ES6+) together with JSX syntax for React 19. JSX allows UI structure and rendering logic to be written declaratively within components, improving code readability and maintainability.

### 7.3 CSS library: TailwindCSS

The application uses TailwindCSS (a utility-first CSS framework integrated as a Vite plugin) for styling the user interface. By applying single-purpose utility classes directly within components, TailwindCSS avoids heavy custom stylesheets, enforces a consistent and responsive design system across desktop and mobile devices, and encourages the development of small, reusable UI components.

### 7.4 Redux and Redux Toolkit

The application uses Redux and Redux Toolkit for centralized state management. Separating application state from UI components ensures predictable data flow, simplifies debugging, and supports a modular code structure.

### 7.5 React Router

The application uses React Router to manage client-side navigation between views (e.g., Home, Post Details, New Post, Lost & Found map, Profile, and Login pages) without requiring full page reloads.

### 7.6 Public deployment with Vercel

The application shall be deployed and hosted on Vercel so that it can be accessed through a public URL.

---

## 8. External Interfaces

### 8.1 Persistent storage and external data with Supabase

The application shall use Supabase as the server-side database and backend solution for persistent data storage (so that posts and user interactions survive page reloads) and integrate at least one external data source for Lost & Found mapping and geolocation.

### 8.2 OpenStreetMap

The application integrates OpenStreetMap as an external mapping service to render the interactive map and display markers for Lost & Found reports. Appropriate loading and error states are shown if the service is unavailable, while all other features remain accessible.

### 8.3 Nominatim

The application uses the Nominatim API as an external geocoding service to handle location search and address-to-coordinate resolution for Lost & Found reports. Appropriate loading and error states are displayed when the service is unavailable, without compromising the usability of other features.