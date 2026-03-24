SECTION A — STANDARDS LIST PANEL (LEFT 35%)
A searchable table listing standards:
Columns:
•	Standard Code
•	Standard Name
•	Pavement Type (Paved | Unpaved)
•	Surface Material 
•	Typical Life Extension (years)
•	Default Unit Cost
•	Status (Active/Inactive)
Controls:
•	Search bar
•	Filter: Asset Type
•	Filter: Pavement Type
•	Button: + New Standard
Selecting a row loads its details on the right panel.
________________________________________
SECTION B — STANDARD DETAILS (RIGHT 65%)
CARD: Standard Information
Fields:
•	Standard Name (text)
•	Description (textarea)
•	Asset Category (dropdown)
•	Pavement Type (dropdown)
•	Surface Material (dropdown)
•	Applicable Road Class (multi-select)
•	Expected Life Extension (years)
•	Productivity Rate (m²/day optional)
•	Active toggle
Buttons:
Save | Duplicate | Archive
________________________________________
SECTION C — INTERVENTION TRIGGERS
CARD: Trigger Conditions
Allow multiple rules:
Add Rule button opens row:
Fields per rule:
•	Parameter (PCI / IRI / Rut Depth / Cracking / Potholes / Blocked Drain %)
•	Operator (<, <=, >, >=, Between)
•	Threshold Value
•	Severity Level (Low / Medium / High / Critical)
Example rows shown:
PCI < 40
IRI > 5
Cracking > 25%
________________________________________
SECTION D — RELATED WORK ITEMS
CARD TITLE:
Work Items & Cost Composition
Table Columns:
•	Work Item Code
•	Work Description
•	Feature Type
•	Unit of Measure (m², m, m³, each)
•	Quantity Formula (per m², per km, fixed)
•	Unit Cost
•	Crew Type
•	Equipment
•	Included (checkbox)
•	Subtotal (auto calculated)
Buttons:
•	Add Work Item
Import from Work Item Library
Footer:
TOTAL TREATMENT COST (auto sum)
________________________________________
WORK ITEM MODAL (opens when adding item)
Fields:
•	Work Item Code
•	Description
•	Asset Type
•	Applicable Surface
•	Unit of Measure
•	Default Unit Cost
•	Productivity
•	Resource Group (Labor / Equipment / Material)
Button: Attach to Standard
________________________________________
BOTTOM PANEL — COST PREVIEW
Display example estimate:
"For a 1 km two-lane road (7.3m width)"
Show computed total treatment cost.
________________________________________
UX REQUIREMENTS
•	Editable inline table rows
•	Instant cost recalculation
•	Warning if no trigger defined
•	Warning if cost = 0
•	Standards reusable across budgeting module
•	Clean engineering-software look (not marketing UI)
OUTPUT:
Generate a structured, grid-based desktop interface mockup showing all panels and tables clearly.
