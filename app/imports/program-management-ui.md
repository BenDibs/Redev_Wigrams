PURPOSE:
Allow planners to open a program scenario and manage candidate maintenance works using tabs: Segments, Treatments, Costs, and Triggers — instead of multiple pages.

STYLE:
Clean engineering system UI, soft grey background, rounded cards, light borders, blue highlights, structured tables. Data-heavy but simple. Desktop resolution (1920x1080).

TOP SUMMARY CARD (like "Avg Cost/Standard")

CARD TITLE:
Program Summary

Display:

Scenario Name

Analysis Period (2025–2029)

Total Network Length

Avg Current PCI

Predicted End PCI

Total Estimated Cost

Backlog Cost

Large highlighted metric:
TOTAL PROGRAM COST (currency)

MAIN PROGRAM CONTAINER

Tabs (centered pill tabs):
[ Segments ] [ Treatments ] [ Cost & Quantities ] [ Intervention Triggers ]

TAB 1 — SEGMENTS (Candidate List)

Search bar: "Search road, section, chainage..."

Table Columns:

Road Code

Road Name

Link/Section/Subsection

Current PCI

Predicted PCI

Traffic Class

Length

Selected (checkbox)

Top Buttons:

Add Segment
Import from Condition Survey
Auto-Generate Candidates

Selecting a row loads details in the next tab.

TAB 2 — TREATMENTS (Assignment)

Header:
Showing treatments for: RD-001 / L02 / S03 / SS05

Table Columns:

Year

Treatment Standard (dropdown from standards library)

Trigger Reason (PCI<40 etc.)

Expected Life Extension

Priority Score

Status (Candidate / Forced / Deferred)

Buttons:
Assign Treatment
Force Year
Remove Treatment

Right side:
Back to Segments

TAB 3 — COST & QUANTITIES

Table Columns:

Work Item Code

Work Description

Unit of Measure

Quantity Formula (per m², per km, fixed)

Quantity (calculated editable)

Unit Cost

Subtotal

Footer:
TOTAL SEGMENT COST

Top Buttons:
Recalculate Quantities
Override Quantity
Apply Inflation Factor

Show cost preview for 1 km example road.

TAB 4 — INTERVENTION TRIGGERS

Table Columns:

Parameter (PCI / IRI / Rutting / Cracking)

Condition Value

Threshold

Severity

Triggered (Yes/No)

Allow editing:
Override Trigger
Add Justification Note
Attach Photo

Warning banner:
“Manual override will affect prioritization score”

RIGHT SIDEBAR (Persistent)

Program Actions:

Recalculate Program

Apply Strategy (Worst-First / Preventive / Balanced)

Run Deterioration Model

Send to Prioritization

BOTTOM TIMELINE

Horizontal yearly bar chart:

Year | Km Treated | Cost | Avg PCI After