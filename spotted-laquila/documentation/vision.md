# Spotted L'Aquila — Vision

**Version:** `<1.0>`  
**Date:** `<dd/mmm/yy>`  
**Company:** `<Company Name>`  
**Document Identifier:** `<document identifier>`  

## Revision History

| Date | Version | Description | Author |
| :--- | :--- | :--- | :--- |
| 23/12/2026 | 1 | Compilazione del template | Andrea, Leire, Ludovica |

---

## Table of Contents

1. Introduction
   * 1.1 Purpose
   * 1.2 References
2. Positioning
   * 2.1 Business Opportunity
   * 2.2 Problem Statement
   * 2.3 Product Position Statement
3. Stakeholder and User Descriptions
   * 3.1 Stakeholder Summary
   * 3.2 User Summary
   * 3.3 User Environment
   * 3.4 Key Stakeholder or User Needs
   * 3.5 Alternatives and Competition
     * 3.5.1 Facebook Groups
     * 3.5.2 AroundU
     * 3.5.3 Quadly
4. Product Overview
   * 4.1 Product Perspective
   * 4.2 Assumptions and Dependencies
   * 4.3 Licensing and Installation
5. Product Features
   * 5.1 Post Feed & Discovery
   * 5.2 Post Lifecycle Management
   * 5.3 Categorized Content Publishing
   * 5.4 Authentication & Community Interaction
   * 5.5 Interactive Lost & Found Map
   * 5.6 Automatic Lost & Found Matching
6. Constraints

---

## 1. Introduction

Our project focuses on the implementation of a web application called SpottedUnivaq. The objective of Spotted L'Aquila is to create a centralized, digital bulletin board where students can interact, exchange resources, and share information about university life and everyday student needs, specifically tailored to the student community at the University of L'Aquila.

### 1.1 Purpose

The purpose of this Vision document is to collect, analyze, and define the high-level needs, goals, and features of Spotted L'Aquila. It specifies what capabilities are required by the University of L'Aquila student community and why they exist, serving as a shared reference before detailed use-case and software requirement specifications.

### 1.2 References

* GitHub Repository: [https://github.com/lucucinelli/Spotted-L-Aquila](https://github.com/lucucinelli/Spotted-L-Aquila)

---

## 2. Positioning

### 2.1 Business Opportunity

Until now, there have been no dedicated apps for this purpose—only fragmented WhatsApp groups focused on specific degree courses or Instagram pages posting about university events. As a result, students from different courses cannot directly communicate and must rely only on a small, isolated network of peers. Moreover, none of these channels or existing alternatives offer a dedicated system to help recover lost belongings—a gap that Spotted L'Aquila uniquely fills through its interactive map and automatic proximity- and type-based matching for Lost & Found reports.

### 2.2 Problem Statement

| Field | Description |
| :--- | :--- |
| **The problem of** | cross-course isolation |
| **affects** | Students |
| **the impact of which is** | The fragmentation of university spaces limits the formation of new social connections beyond one's immediate circle. |
| **a successful solution would be** | A common space where students can chat with strangers |

| Field | Description |
| :--- | :--- |
| **The problem of** | lack of a centralized platform for academic updates about exams, material, professors |
| **affects** | Students |
| **the impact of which is** | Students cannot easily access information such as exam formats, updated study materials, and so on |
| **a successful solution would be** | A common space where students can chat to each other as a solid community |

| Field | Description |
| :--- | :--- |
| **The problem of** | recover lost belongings |
| **affects** | Students |
| **the impact of which is** | Students can rely only on their friends to hope to recover the item in question. |
| **a successful solution would be** | A map-based platform that lets you track whether your lost belongings have been found and notify other users if you recover an item that isn't yours. |

### 2.3 Product Position Statement

| Field | Description |
| :--- | :--- |
| **For** | the student community at the University of L'Aquila |
| **Who** | need a centralized online space to share academic updates, exchange resources, communicate everyday student needs, and report or recover lost and found belongings. |
| **The Spotted L'Aquila** | web application. |
| **That** | consolidates university life into one accessible platform where users can freely browse posts—and, once registered, publish, comment on, edit, delete, and save content across dedicated categories (Academic Life, Community Support, Lost Objects, and Found Objects). |
| **Unlike** | general or partially tailored platforms such as Facebook Groups, AroundU, and Quadly. |
| **Our product** | combines university-focused discussions and a student community section (marketplace, accommodation, jobs, services) with an interactive geographical map and an automatic matching system based on object type and geographical proximity for Lost & Found reports. |

---

## 3. Stakeholder and User Descriptions

This application is tailored for students who find it difficult to socialize, seek information beyond their immediate circle of peers, and wish to recover lost personal belongings. For this reason, the stakeholders are:

* **Students** → participate more actively in their academic life;
* **Student representatives** → gather feedback and real needs from the student community concerning academic information and campus life.
* **Owner of the UNIVAQ Spotted page on instagram** → benefit financially and gain visibility from the success of the application.
* **Project Maintainers/Developers** → create a useful platform and gain from its popularity
* **External Mapping Service Providers** → earns money/visibility from the success of the platform

### 3.1 Stakeholder Summary

| Name | Description | Responsibilities |
| :--- | :--- | :--- |
| **Students** | The target community of the platform, whose everyday academic and campus needs drive the creation and demand for Spotted L'Aquila. | - Defines the need for a centralized space covering Academic Life, Community Support, and Lost & Found.<br>- Create new bonds with student from different courses |
| **Student Representatives** | Elected or active student representatives within the University of L'Aquila community (indirect stakeholder) | - Promotes adoption and visibility of the platform across degree courses.<br>- Relays community feedback on academic information and campus needs. |
| **Owner of the UNIVAQ Spotted page on instagram** | Unknown people who publish as instagram stories students' need, proposals and opportunity | - Integrate the platform into their daily activities to grow their popularity. |
| **Project Maintainers / Developers** | The team developing and maintaining the Spotted L'Aquila application via the project GitHub repository. | - Ensures that the system is developed, maintained and updated.<br>- Integrates external mapping services (OpenStreetMap/Leaflet, Nominatim API) and implements the automatic Lost & Found matching system. |
| **External Mapping Service Providers** | Third-party open-source services (OpenStreetMap, Leaflet, and Nominatim API) relied upon for geographical data and map rendering. | - Provides map visualization and geocoding capabilities used by the Lost & Found section. |

### 3.2 User Summary

| Name | Description | Responsibilities | Stakeholder |
| :--- | :--- | :--- | :--- |
| **Unauthenticated Visitor (Guest)** | Any user who accesses the platform without signing in. | Freely browses, reads, searches, filters, and sorts published posts across categories. | Student |
| **Registered User (Authenticated Student)** | A fully authenticated member of the platform who actively participates in the community. | - Freely browses, reads, searches, filters, and sorts published posts across categories.<br>- Creates, edits, deletes, or marks their own posts as completed.<br>- Comments on, replies to, and saves posts as favourites.<br>- Notify owners that their belongings have been found | Student |

### 3.3 User Environment

Typically, a single student acts individually when browsing, creating, editing, or saving a post, while two or more users become involved during interactions such as commenting, replying, negotiating a Community Support listing (note that the platform only provides visibility and does not manage purchases), or coordinating the recovery of a lost item.

Each task generally takes only a few minutes to complete.

Students access the platform as a web application from both computers and mobile devices, operating seamlessly both on campus and off campus.

### 3.4 Key Stakeholder or User Needs

| Need | Priority | Concerns | Current Solution | Proposed Solutions |
| :--- | :--- | :--- | :--- | :--- |
| **Exchanging and gathering information within the L'Aquila student community** | high | Talk to other users and ask them information | Whatsapp, Instagram, Teams | A centralized repository of posts concerning academic and campus life |
| **Finding lost objects** | high | Hoping that objects lost have been found by other people, in L'Aquila | Doesn't exist | An interactive map showing your lost items via markers, letting users notify the owner if found |
| **Notifying found objects** | high | Notify owners that their belongings have been found in L'Aquila | Doesn't exist | A dedicated section enabling users to publish a found-item post and access existing lost-item listings within the same category, allowing the finder to notify the rightful owner |

### 3.5 Alternatives and Competition

#### 3.5.1 Facebook Groups
Offers general community discussions but lacks dedicated university-focused categories and an integrated Lost & Found map with location-based matching.

#### 3.5.2 AroundU
Offers a comprehensive campus platform with a social feed, marketplace, and Lost & Found section. Unlike Spotted L'Aquila, it does not explicitly advertise an interactive geographical map with proximity-based matching of lost and found items.

#### 3.5.3 Quadly
Focuses on campus discussions and student marketplaces but does not offer the same specialized Lost & Found functionalities.

---

## 4. Product Overview

The product allows guests to freely browse the bulletin board and lets registered students publish, edit, delete, complete, comment on, and save posts as favourites. It is also possible to filter, sort, and search across dedicated categories such as Academic Life, Community Support and Lost & Found. Moreover, an interactive map powered by open-source mapping and geocoding services (OpenStreetMap or Leaflet and the Nominatim API) visualizes lost and found items alongside automatic proximity- and type-based matching, while Community Support remains visibility-only without in-app transactions.

### 4.1 Product Perspective

Spotted L'Aquila is a self-contained web application designed specifically for the University of L'Aquila community. It integrates external open-source mapping and geocoding services, like OpenStreetMap or Leaflet for map rendering and the Nominatim API for retrieving geographical coordinates from user-provided addresses or device locations.

### 4.2 Assumptions and Dependencies

* **External Services Availability:** The Lost & Found map and location lookup depend on the availability of OpenStreetMap/Leaflet and the Nominatim API.
* **Geolocation / Address Input:** Accurate map markers and matching rely on users supplying valid addresses and granting device location access.
* **No Payment Processing:** The platform assumes students arrange purchases off-platform.
* **Only students:** Only the Univaq Student can register to this application.

### 4.3 Licensing and Installation

As a web application utilizing open-source mapping tools (OpenStreetMap/Leaflet and Nominatim), no client-side installation is required for end users. The source code is hosted on GitHub.

---

## 5. Product Features

The system offers several features to support everyday university life and student interaction.

### 5.1 Post Feed & Discovery
Display posts in a list or card grid, filter by category, sort by publication date, popularity, and search by keywords.

### 5.2 Post Lifecycle Management
Allow authenticated users to create, edit, and delete their own post (with optional images, attachments, dates, or locations).

### 5.3 Categorized Content Publishing
Support Academic Life, Student Community and Lost & Found posts.

### 5.4 Authentication & Community Interaction
Permit open browsing for guests while requiring login to publish, comment, reply, and save posts as favourites.

### 5.5 Interactive Lost & Found Map
Render lost and found reports as map markers and pop-ups using OpenStreetMap/Leaflet and the Nominatim API.

### 5.6 Automatic Lost & Found Matching
Periodically or upon report creation/update, search active opposite-category reports and rank potential matches by object type and geographical proximity.

---

## 6. Constraints

* **No In-App Transactions:** For Marketplace and Community Support listings, the platform provides visibility only and does not handle payments.
* **Authentication Boundary:** Guests can browse freely, while any write or interactive action requires full authentication.
* **Open-Source External Integration:** Geocoding and mapping must rely on free public API like OpenStreetMap/Leaflet and Nominatim API.