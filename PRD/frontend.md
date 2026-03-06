# Front-End PRD: Collections & Products Dashboard

## 1. Executive Summary
This document outlines the front-end requirements for the **Collections Dashboard**, a web-based administrative interface used to manage inventory and product records. The UI is designed to be clean, minimalist, and highly functional, prioritizing data density and quick bulk actions for administrators.

## 2. Global Layout Structure
The application follows a standard, responsive three-pane layout:
* **Left Sidebar (Navigation):** Fixed width, spanning the full height of the viewport.
* **Top Header Bar:** Fixed height, spanning the remaining width of the viewport next to the sidebar.
* **Main Content Canvas:** The primary workspace occupying the remaining screen real estate.

## 3. Component Requirements

### 3.1. Left Sidebar (Navigation)
* **Branding/Header:** Features a primary application icon (building/factory icon) and the title "**Collections**" in a bold, dark typeface.
* **Navigation Links:**
    * List items must include a standardized icon to the left of the text.
    * Menu items include: *Customers, Products, Region, Orders, Add*.
    * **Active State:** The currently selected menu item (e.g., *Products*) must be visually distinct, using a bold font weight and a vertical black accent line on the far left edge of the sidebar.
* **Utility Icons:** A secondary cluster of icons (grid, chart, hashtag, gear) should sit flush left on the outermost edge of the sidebar, serving as quick-access global tools or alternate workspace toggles.

### 3.2. Top Header Bar
* **Global Search:** A persistent search input field aligned to the left side of the header. It must include a magnifying glass icon and placeholder text reading *"Search dashboard..."*.
* **User Utilities (Right-aligned):**
    * **Notifications:** A bell icon. When active, it must display a prominent red notification badge (dot) in the top-right corner of the icon.
    * **User Profile:** A user avatar/icon accompanied by a downward chevron indicating a dropdown menu for account settings and logout.

### 3.3. Main Content Area (Products Table View)
This view is the core workspace for managing product records.

**A. Page Header & Actions**
* **Breadcrumbs:** Displays the current hierarchy as `Collections / Products`. "Collections" should be slightly muted (gray), while "Products" should be bold/black to indicate the current page.
* **Action Buttons (Right-aligned):**
    * **`+ New record`**: A default secondary button (light gray/white background, dark text).
    * **`Delete selected`**: A contextual destructive button. 
        * *State Requirement:* It should feature a trash can icon. Upon user hover, the button background must transition to a distinct red warning color to indicate a destructive action.

**B. Data Table Component**
* **Column Headers:** All caps, muted gray text, left-aligned (except potentially numeric columns).
    * Columns required: `[Checkbox]`, `ID`, `TITLE`, `DATE ADDED`, `NO. OF VOTERS`, `RATING`, `RANK`, `STOCK`.
* **Row Interactions & States:**
    * **Default State:** White background, light gray bottom border.
    * **Hover State:** Rows should likely have a subtle gray background shift on mouse hover (standard data table UX).
    * **Selected State:** When a user clicks the row's checkbox, the entire row background must change to a light blue tint.
* **Data Formatting:**
    * **Typography:** Standard dark gray/black text for most data points (IDs, Titles, Dates).
    * **Stock Status Badges (Pills):** The `STOCK` column utilizes colored background pills to instantly communicate inventory health.
        * *Healthy/High Stock:* Light green background with dark green text (e.g., 148, 209, 334).
        * *Low/Critical Stock:* Light red/pink background with dark red text (e.g., 87, 88).
        * *Selected State Overrides:* If a row is selected, the stock badge must adapt to the row's selected color scheme (light blue background with darker blue text, e.g., 21, 12, 95) to maintain visual harmony and avoid color clashing.

## 4. Design System & Styling Notes
* **Corner Radii:** Buttons, search bars, stock badges, and the main data table container utilize rounded corners (approx. 4px - 8px border-radius) to soften the interface.
* **Shadows:** The main data table container sits on a white canvas and requires a very subtle, diffuse drop shadow to lift it slightly from the background.
* **Color Palette Constraints:**
    * *Primary Background:* Off-white/very light gray `#F8F9FA` (approximate).
    * *Workspace/Containers:* Pure white `#FFFFFF`.
    * *Text:* High contrast dark gray/black for primary text; medium gray for headers/placeholders.
    * *Accents:* Primary Blue (for selections), Alert Red (for deletions and low stock), Success Green (for healthy stock).