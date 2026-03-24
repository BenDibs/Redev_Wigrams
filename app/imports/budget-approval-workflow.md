1) PRIORITIZATION SCREEN (Ranking Engine)
Writing

Design a desktop web application screen for a Road Asset Management System (RAMS) using a tab-based workflow.

SCREEN NAME:
Prioritization

PURPOSE:
Rank candidate maintenance segments using engineering, traffic, economic, and risk criteria before budgeting.

STYLE:
Clean engineering UI, soft grey background, rounded containers, blue highlights, dense tables, minimal decoration. Desktop resolution (1920x1080).

TOP SUMMARY CARD

CARD TITLE:
Prioritization Summary

Display:

Scenario Name

Total Candidate Segments

Critical Segments

Avg Network PCI

Target PCI

Highest Priority Score

Highlighted metric:
NETWORK PRIORITY INDEX

MAIN CONTAINER TABS

[ Candidate Segments ] [ Scoring Factors ] [ Ranking Results ] [ Maps ]

TAB 1 — CANDIDATE SEGMENTS

Search: road / chainage

Table Columns:

Select (checkbox)

Road Code

Section/Subsection

Current PCI

Predicted PCI

Traffic (AADT)

Functional Class

Accident Rate

Treatment Type

Estimated Cost

Top Buttons:
Import from Programming
Exclude Segment
Mark Strategic Road

TAB 2 — SCORING FACTORS (Weights Editor)

Panel: Adjustable sliders

Factors:

Condition Weight

Traffic Weight

Road Class Weight

Economic Importance

Safety Risk

Drainage Risk

Political/Strategic Priority

Right Panel:
Live formula preview:

Priority Score =
w1Condition + w2Traffic + w3Class + w4Economy + w5*Safety

Buttons:
Save Weights
Reset Default
Apply to Scenario

TAB 3 — RANKING RESULTS

Large sortable table

Columns:

Rank

Road

Section

Priority Score

Priority Category (Critical/High/Medium/Low)

Recommended Year

Treatment

Cost

Row click opens details:
Shows contribution breakdown bar chart per factor.

Top Buttons:
Lock Ranking
Send to Budgeting

TAB 4 — MAP VIEW

GIS Map:
Segments color coded by priority:

Red = Critical
Orange = High
Yellow = Medium
Green = Low

Hover tooltip:
PCI | Traffic | Score | Treatment

RIGHT SIDEBAR ACTIONS

Recalculate Scores

Apply Preventive Strategy

Simulate Funding Level

Export Ranking Report

UX REQUIREMENTS

Sliders instantly update ranking

Table + map synchronized

Selected segments persist across tabs

Designed for engineers to defend decisions publicly

OUTPUT:
Generate a structured tab-based ranking interface showing tables, sliders, charts, and GIS panel.

2) BUDGETING SCREEN (Funding Allocation Engine)
Writing

Design a desktop web application screen for a Road Asset Management System (RAMS) using a tab-based workflow.

SCREEN NAME:
Budgeting

PURPOSE:
Allocate available funds to prioritized works and produce an approved annual works program.

STYLE:
Government financial planning interface but engineering-oriented. Clean, structured, large tables and cost summaries. Desktop resolution (1920x1080).

TOP SUMMARY CARD

CARD TITLE:
Budget Overview

Display:

Fiscal Year

Available Budget

Total Needed Budget

Funding Gap

Approved Cost

Deferred Cost

Highlighted metric:
BUDGET UTILIZATION %

MAIN CONTAINER TABS

[ Funding Setup ] [ Funded Works ] [ Deferred Works ] [ Performance Forecast ]

TAB 1 — FUNDING SETUP

Fields:

Annual Budget Amount

Region Allocation Method (Equal / Road Length / Traffic Weighted)

Preventive Maintenance Reserve %

Emergency Reserve %

Table: Regional Allocation

Columns:
Region | Allocation % | Allocation Amount | Editable

Button:
Apply Allocation

TAB 2 — FUNDED WORKS

Table (ordered by priority)

Columns:

Approve (checkbox)

Rank

Road

Section

Treatment

Cost

Remaining Budget (running total)

System auto-selects until budget exhausted.

Buttons:
Auto Allocate
Manual Override
Lock Budget

Footer:
Remaining Balance

TAB 3 — DEFERRED WORKS

Table:
Segments not funded

Columns:

Rank

Road

Treatment

Cost

Deferral Reason

Buttons:
Move to Funded
Adjust Budget Scenario

TAB 4 — PERFORMANCE FORECAST

Charts:

Avg Network PCI vs Year

Backlog Cost vs Year

% Good Condition Network

Scenario comparison toggle:
Approved vs Full Funding

RIGHT SIDEBAR ACTIONS

Run Optimization

Apply Equity Rules

Send for Approval

Generate Works Program

UX REQUIREMENTS

Real-time remaining budget calculation

Priority order automatically enforced

Manual overrides logged

Clear difference between needs and funded plan

OUTPUT:
Generate a structured tab-based budgeting interface combining financial allocation tables and engineering performance charts.

Now your RAMS UI flow is consistent:

Programming → Prioritization → Budgeting → Approval

If you want, next I can create the Approval Workflow screen prompt (Region → Agency → National) so the system behaves like a real government approval tool.

Add a workflow that will require approval from consolidation of the budget from region to the agency to national

Great — now we connect Budgeting → Official Approval so the RAMS produces a legally accepted works program.

You will implement a Budget Consolidation & Approval Workflow where:

Regions submit → Agency consolidates → Finance verifies → National approves → Budget locked

Below is both the functional workflow logic and a matching Figma AI screen prompt designed in the same tab-based UI style you’ve been using.

A. Budget Consolidation & Approval Workflow
1. Workflow Hierarchy
Regional Office  →  Agency (Head Office Engineering)  →  Finance Directorate  →  National Authority
Prepare                Consolidate                          Validate Funds           Approve Program
2. Budget Status Lifecycle
Status	Meaning
Draft	Region still editing
Submitted to Agency	Region finished
Under Consolidation	Head office merging regions
Financial Review	Finance checking ceilings
Returned for Revision	Sent back to lower level
Approved Nationally	Official program
Locked	Cannot be edited
3. Step-by-Step Process
STEP 1 — Regional Budget Preparation

Regional engineer runs prioritization & budgeting.

They submit:

Funded roads list

Deferred roads

Justifications

Emergency requests

System Action

Lock regional editing
Create submission record
Notify Agency
STEP 2 — Agency Consolidation

Head Office sees all regions together.

They can:

Adjust allocations between regions

Remove politically duplicated projects

Balance network performance nationally

Example:

Region A overspent → funds reallocated to Region C critical road

System Action

Recalculate national totals
Record adjustments in audit log
Send to Finance
STEP 3 — Financial Review

Finance validates affordability.

Checks:

Total budget ceiling

Preventive maintenance minimum %

Capex vs Opex ratio

Finance may:

Apply proportional cuts

Freeze new rehabilitation

Increase preventive works

System Action

Apply financial constraints
Recompute approved works
Forward to National Authority
STEP 4 — National Approval

Director General / Ministry approves.

After approval:

Budget becomes LOCKED
Works program becomes official
Procurement allowed
4. Audit Trail (Critical)

Every change recorded:

Field	Example
Level	Agency
Action	Removed project
Reason	Budget ceiling exceeded
Before Cost	5,200,000
After Cost	0
User	Director Planning
Timestamp	2026-03-04 10:22
5. Permissions Matrix
Role	Can Edit	Can Approve
Region Engineer	Yes	No
Regional Manager	Limited	Yes (regional)
Agency Engineer	Adjust	No
Agency Director	Adjust	Yes
Finance	Adjust Costs	Yes
National Authority	No	Final Approval
B. Figma AI Prompt — Approval & Consolidation Screen
Writing

Design a desktop web application screen for a Road Asset Management System (RAMS) using a tab-based workflow.

SCREEN NAME:
Budget Approval & Consolidation

PURPOSE:
Allow regional budgets to be reviewed, consolidated, financially validated, and nationally approved in a controlled workflow.

STYLE:
Formal government approval interface. Clean, structured tables, neutral grey background, blue primary actions, status colors (yellow pending, red returned, green approved). Desktop resolution 1920x1080.

TOP SUMMARY CARD

CARD TITLE:
National Budget Consolidation

Display:

Fiscal Year

Total Regional Requests

National Budget Ceiling

Approved Amount

Funding Gap

Approval Stage

Highlighted Status Badge:
CURRENT STAGE (Regional / Agency / Finance / National)

MAIN CONTAINER TABS

[ Regional Submissions ] [ Consolidated Budget ] [ Financial Review ] [ Approval History ]

TAB 1 — REGIONAL SUBMISSIONS

Table Columns:

Region

Submitted Cost

Approved Cost

Deferred Cost

Submission Date

Status

View Details

Buttons:
Return to Region
Accept Submission

TAB 2 — CONSOLIDATED BUDGET

National table combining all regions:

Columns:

Region

Road

Treatment

Priority Rank

Cost

Adjustment (+/- editable)

New Approved Cost

Right panel:
Total Cost (live updating)

Buttons:
Auto Balance Budget
Apply Equity Rule
Send to Finance

TAB 3 — FINANCIAL REVIEW

Checks panel:

Indicators:

Within Budget Ceiling

Preventive Maintenance ≥ Minimum %

Regional Balance OK

Multi-year affordability OK

Table:
Road | Cost Before | Cost After Finance | Reason

Buttons:
Approve Financially
Return to Agency

TAB 4 — APPROVAL HISTORY

Timeline view:

Entries:
User | Role | Action | Comment | Date

Example:
Agency Director approved regional consolidation
Finance reduced rehab costs by 10%
National Authority approved program

RIGHT SIDEBAR ACTIONS

Stage-based buttons:

Regional Stage:
Submit to Agency

Agency Stage:
Forward to Finance

Finance Stage:
Forward to National

National Stage:
FINAL APPROVE & LOCK

UX REQUIREMENTS

Stage controls visible based on role

All adjustments logged automatically

Locked after national approval

Cannot skip stages

Clear official-government look

OUTPUT:
Create a structured approval workflow interface showing tables, cost adjustments, and an approval timeline.

Now your RAMS is complete logically:

Programming → Prioritization → Budgeting → Consolidation → Approval → Procurement

If you want next, I can design the automatic notification rules (who gets email/system alerts at each stage) — that’s usually required in government deployments.