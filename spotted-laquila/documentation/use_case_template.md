# Use Cases for Spotted L'Aquila

**Version:** 1.0 approved  
**Prepared by:** Andrea e Ludovica  
**Organization:** `<organization>`  
**Date:** 23/dec/2026  

*Copyright 1999 by Karl E. Wiegers. Permission is granted to use, modify, and distribute this document.*

## Revision History

| Name | Date | Reason For Changes | Version |
| :--- | :--- | :--- | :--- |
| Andrea, Leire, Ludovica | 23/12/2026 | First fill in | 1 |

---

## 1. Use Case Identification

This application will be developed following an incremental approach: the main functionalities will be available at the end of the first iteration, allowing the application to be tested by users. Secondary functionalities will then be developed during the second iteration, until the application is complete.

### 1.1. First Iteration

About the first iteration, we have identified the main sections of our application and, for each one of them, the user's needs together with the system's requirements (functional and non-functional). The main sections are:

* **Authentication section:** since each post is associated to a user, the only one who can edit/cancel it must be registered to the platform; log in/log out must be implemented;
* **Profile section:** the application must be efficient and useful, so the user must be able to access directly to his posts by his user profile;
* **Home section:** posts must be shown to users as they are the crucial point of the application, and they must be distinguishable through the categories and other features;
* **Lost and found section:** this is the aspect that makes our application different from others. For this reason, this section will be fully implemented with the interactive map (usage of APIs), location matching and so on. Here users will be able to see posts about lost and found objects (their posts and of the others) as thumbnails on the map.

In particular, what users can do with the demo has been highlighted by the table below.

---

## 2. Use Case Definition

Here, there is a table which describes what users will be able to do in the final application. In addition, there is the column "Availability (iterations)" that specifies in which iteration a functional requirement will be implemented.

### 2.1. Authentication and access

| ID | Title | User Story | Acceptance Criteria | Priority | Availability (iterations) | Description |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **US01** | Register an account | Alice, as a student, wants to register an account with her credentials so that she can participate in the Spotted L'Aquila community. | The user can submit registration information. The system validates the required fields. An account is created if the information is valid. | High | 1 | Allows eligible users to create an account. |
| **US02** | Log in | Alice, as a registered user, wants to log in using her credentials so that she can access interactive features. | The user can enter their credentials. The system validates them and grants access if they are correct. An error message is displayed otherwise. | High | 1 | Allows registered users to authenticate. |
| **US03** | Log out | Alice, as a logged-in user, wants to log out so that her account is no longer accessible from her current session. | The user can terminate their session. Protected features require authentication again. | Medium | 1 | Allows users to end their sessions. |
| **US04** | Browse without authentication | Alice, as a visitor, wants to browse and view published posts without logging in so that she can access information without creating an account. | Visitors can access the post collection and individual post details without authentication. Interactive features remain restricted. | High | 1 | Provides public access to published content. |

### 2.2. User profile

| ID | Title | User Story | Acceptance Criteria | Priority | Availability (iterations) | Description |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **UP01** | Edit of the profile | Alice, as a registered user, wants to edit her profile by changing username, biography, profile picture, published post | Users edit their profiles. The system verifies if the information is correct. The edit is saved. | Medium | 2 | Allow users to edit their profiles |
| **UP02** | Delete the profile | Alice, as registered user, wants to delete her profile | Users delete their profiles. The system removed all information about them | High | 1 | Allow users to delete their profiles |
| **UP03** | View all posts | Alice, as a registered user, wants to check all of her post in one section | Users publish their posts. The system show to each user his post in the user profile | High | 1 | Allow users to keep track of all his published posts. |
| **UP04** | View all liked posts | Alice, as a registered user, wants to check all the posts she liked in the past | Users like other posts. The system shows them in a dedicated section in the user profile | Medium | 2 | Allow users to keep track of all his liked posts. |
| **UP05** | View all comments done | Alice, as registered user, wants to visualize all comments she did | Users comment posts. The system shows them in a dedicated section in the user profile | High | 1 | Allow users to keep track of all his comments. |
| **UP06** | View all saved posts | Alice, as a registered user, wants to check all the posts she saved in the past | Users save other posts. The system shows them in a dedicated section in the user profile | Medium | 2 | Allow users to keep track of all his saved posts. |

### 2.3. Browsing posts

| ID | Title | User Story | Acceptance Criteria | Priority | Availability (iterations) | Description |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **BP01** | View post collection | Alice, as a visitor, wants to view published posts in a list or grid so that she can discover information shared by other students. | Posts are displayed as cards or list items. Each post displays its title, category and publication date; its detail can be viewed if expressly required | High | 1 | Displays the main collection of published posts. |
| **BP02** | View post details | Alice, as a visitor, wants to open an individual post so that she can read its full description and associated comments. | Selecting a post opens its detail page. The page displays all relevant information and available comments. | High | 2 (comments/like are secondary functionalities) | Provides access to complete post information. |
| **BP03** | Filter posts by category, time, location | Alice, as a visitor, wants to filter posts by category, time and location so that she can find information relevant to her interests. | Users can select a category, specify the time and location. Only posts with the required features are displayed. | High | 1 | Allows users to browse posts by category, time, location. |
| **BP04** | Search posts | Alice, as a visitor, wants to search posts using keywords so that she can quickly find specific information. | Users can enter keywords. The system displays posts matching the search query. An appropriate message is displayed if no results are found. | Medium | 1 | Provides keyword-based post searching. |
| **BP05** | Sort posts | Alice, as a visitor, wants to sort posts by username, publication date or/and popularity so that she can discover useful or recent content. | Users can select an available sorting option. Posts are reordered according to the selected criterion. | Medium | 2, sorting posts by popularity will not be available (it's dependent from like functionality) | Allows users to customize the order of displayed posts. |

### 2.4. Post Management

| ID | Title | User Story | Acceptance Criteria | Priority | Availability (iterations) | Description |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **PM01** | Create a post | Alice, as a registered user, wants to publish a post by completing a form so that she can share information with the student community. | Users can enter a title, description, category and other information according to the post's type. The system validates required fields and publishes the post when the information is valid. | High | 1 | Allows authenticated users to create posts. |
| **PM02** | Edit a post | Alice, as a registered user, wants to edit her own posts so that she can update information when necessary. | Users can modify their own posts. Changes are saved and reflected in the published post. Users cannot edit other users' posts. | High | 1 | Allows authors to modify their published content. |
| **PM03** | Delete a post | Alice, as a registered user, wants to delete her own posts so that she can remove information that is no longer relevant. | Users can delete their own posts. Deleted posts are no longer displayed in the public collection. | Medium | 1 | Allows authors to remove their posts. |
| **PM06** | Comment on a post | Alice, as a registered user, wants to comment on a post so that she can interact with its author and other users. | Authenticated users can submit comments. Comments are displayed under the corresponding post. Visitors cannot comment. | High | 1 | Allow users to have discussions around published posts. |
| **PM07** | Like a post | Alice, as a registered user, wants to like a post | Authenticated users can like a post | Medium | 2 | Allow users to feel part of a group |
| **PM08** | Reply to a comment | Alice, as a registered user, wants to reply to existing comments so that she can participate in conversations. | Authenticated users can submit replies to existing comments. Replies are associated with the corresponding comment. | Medium | 2 | Allows users to participate in comment discussions. |
| **PM09** | Save a post | Alice, as a registered user, wants to save posts so that she can easily access them later. | Authenticated users can save posts. Saved posts are associated with their accounts. | Medium | 2 | Allows users to bookmark posts. |

### 2.5. Lost & Found

| ID | Title | User Story | Acceptance Criteria | Priority | Estimation | Description |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **LF01** | Publish a lost-object report | Alice, as a registered user, wants to report an object she has lost so that other students can help her find it. | Users can provide the object type, description and location. An optional image can be attached. The report is published in the Lost and Found Objects section. | High | 1 | Allows users to report lost belongings. |
| **LF02** | Publish a found-object report | Alice, as a registered user, wants to report an object she has found so that its owner may identify and recover it. | Users can provide the object type, description and location. An optional image can be attached. The report is published in the Lost and Found Objects section | High | 1 | Allows users to report found belongings. |
| **LF03** | Interact with the Lost & Found map | Alice, as a registered user, wants to view lost and found reports on an interactive map so that she can identify where objects were lost or found. | The map displays markers for active Lost and Found reports. Lost and Found reports can be distinguished. Selecting a marker displays a pop-up with the corresponding report information. For the found object, the maps show only the objects that correspond to the one that I lost. | High | 1 | Provides a geographical representation of Lost & Found reports. |
| **LF03** *(dup. nel PDF)* | Search a lost/found post | Alice, as a registered user, wants to search all post about a lost/found object | Users enter keywords in the search bar. The system filters the markers and displays on the map only those matching the entered keywords. | High | 1 | Provides keyword-based marker searching. |
| **LF04** | Filter the markers on the map | Alice, as a registered user, wants to filter the markers on the map by location (city, address) and the distance | The user chooses the filter to apply on the map (distance; location). The system shows the map with the markers expressly required by the user. | High | 1 | Provides a more precise view of the marker in the map. |
| **LF05** | Identify potential matches | Alice, as a registered user, wants to be notified by system when a potential matching on the Lost & Found has been found. | Periodically, the system compares active Lost & Found reports using object type and geographical proximity. Potential matches are identified when relevant criteria are met and notified to the corresponding user. | High | 1 | Implements automatic matching between lost and found reports. |
| **LF06** | Mark a lost object as founded | Alice, as a registered user, wants to mark her lost object as founded | Users can mark their own posts as founded. The post displays its updated status. The system updates the map by removing the marker of the found object. | High | 1 | Allows users to indicate that a post is no longer active. |
| **LF07** | Notify the owner of the found object | Alice, as a registered user, wants to notify the owner of the lost item that she has found it | Users can notify the owners of lost items when they find them. | High | 1 | Allows users to notify the owner when an object has been found |