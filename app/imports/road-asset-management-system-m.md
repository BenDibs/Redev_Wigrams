Design an enterprise Road Asset Management System (RAMS) module.

All screens must exist under ONE sidebar item called:

Survey Management

The module should behave like a workflow workspace — not separate systems.
Use a clean engineering dashboard style similar to pavement condition assessment software:

* white content cards
* grey background
* green/orange/red condition badges
* table + analysis toggle layout
* minimal icons
* dense information tables
* practical government software appearance

Top page layout must include:
Page Title
Short Description text
Tab switcher under the title (like: Table View | Analysis View)

Inside Survey Management create these tabs:

OVERVIEW
CAMPAIGNS
PACKAGES
TEAMS
ASSIGNMENTS
FIELD MONITOR
QA REVIEW

All tabs must share same layout and filters bar.

---

TAB 1 — OVERVIEW
Purpose: high level survey progress

Top KPI cards:
Active Campaigns
Total Assigned Km
Completed Km
Pending QA Sections
Active Teams Today

Below: progress table

Columns:
Campaign
Survey Type
Region
Start Date
End Date
Progress %
Status

---

TAB 2 — CAMPAIGNS
Header: Data Collection Campaigns

Table columns:
Campaign Name
Survey Type
Coverage
Start Date
End Date
Supervisor
Status
Progress %

Button: New Campaign

New Campaign opens right side panel form:
Campaign Name
Survey Type
Road Class
Regions
Start Date
End Date
Data Capture Mode
Collection Method
Inspection Frequency
Supervisor
Instructions

Buttons:
Save Draft
Publish

---

TAB 3 — PACKAGES (Group Sections)
Split layout:
Top filters
Below table + map toggle

Columns:
Package Code
Campaign
Region
No. Sections
Total Length (km)
Estimated Days
Priority
Terrain
Status

Button: Create Package

Create Package opens full page selection:
Left: map placeholder
Right: selectable sections list

Bottom summary card:
Total Length
Estimated Survey Days
Expected Team Size

---

TAB 4 — TEAMS
Table columns:
Team Code
Team Name
Region
Team Leader
Members
Daily Capacity km/day
Assigned Device
Status

Button: Create Team

Create Team opens form page:
Team details
Members sub-table
Device assignment panel

Members columns:
Name
Role
Mobile Login
Training Certified

---

TAB 5 — ASSIGNMENTS
Kanban style board inside main content area:

Unassigned | Assigned | In Progress | Completed

Cards show:
Package Code
Km Length
Estimated Days
Priority Badge

Dragging card opens assignment modal:
Team
Start Date
End Date
Supervisor
Instructions
Offline Map toggle

---

TAB 6 — FIELD MONITOR
Top KPI cards:
Km Assigned
Km Completed
Teams Active
Last Sync Alerts

Below table:
Team
Package
Progress %
Last Sync
Pending Uploads
Issues

Add small map preview panel

---

TAB 7 — QA REVIEW
Approval table:

Section
Road
Inspector
Completeness %
Photos
GPS Accuracy
Submitted
Status

Row actions:
View
Approve
Reject (comment required)

---

GENERAL DESIGN RULES
Use same spacing and table styling as condition assessment screens
Use colored condition badges:
Green = Good
Blue = Fair
Orange = Poor
Red = Critical

No decorative illustrations
Focus on usability for engineers
Dense data tables preferred
Desktop first layout
