@AGENTS.md

## Token discipline — follow strictly

1. Investigate once, not iteratively. Before grepping/reading, think through
   what the one or two searches that actually answer the question are. Don't
   grep for a string, fail, then try five variations — read the relevant file
   directly instead.
2. No exploratory narration. Don't explain what you're about to check or why
   step-by-step. State findings, not process.
3. One clarifying question, not a survey. If something is genuinely
   ambiguous, ask one tight question. Don't present three options with
   paragraphs of tradeoffs unless explicitly asked to compare.
4. Don't re-verify what already passed. If tsc/eslint/build passed once after
   a change, don't re-run them again for an unrelated follow-up unless new
   code was touched.
5. Short answers by default. A yes/no or a one-line fact gets a one-line
   reply. Save detail for when it's asked for.
6. No restating the request back. Don't open a reply by paraphrasing what was
   asked — just answer it.
7. Batch, don't drip. If multiple files need the same kind of check, do it in
   one pass, not one file at a time with a status update after each.
8. Stop digging when the answer is found. Don't keep reading "just to be
   thorough" once the root cause or fix is confirmed.

# OneView Review

## Master Product Plan & Development Context

## 1. Product Identity

**Product:** OneView Review

**Product family:**

* OneView Projects
* OneView People
* OneView Finance
* OneView Review

OneView Review is a lightweight internal platform for managing the company's employee performance-feedback collection and distribution process.

It is **not an HRMS**.

It is **not an employee appraisal system**.

It is a focused workflow automation product that replaces a repetitive email-based process.

### Core purpose

> Department Heads submit employee performance feedback through a simple form. HR reviews and confirms the submissions, then sends the appropriate predefined email template to employees in bulk.

The core workflow is:

**Collect → Review → Confirm → Send**

---

# 2. The Problem

Currently, performance reports and employee feedback are handled manually through email.

The general process is:

```text
Department Head
      ↓
Sends performance information to HR
      ↓
HR receives the information
      ↓
HR prepares individual employee emails
      ↓
HR manually sends emails
      ↓
HR tracks who has submitted / who is pending
```

This becomes extremely time-consuming when there are many employees.

HR has to manually manage:

* Employee information
* Email addresses
* Feedback
* Email preparation
* Email sending
* Submission tracking
* Pending employees
* Department completion status

The main problem is not that the process is complicated.

The problem is that it is **repetitive**.

OneView Review should remove that repetitive work.

---

# 3. The New Process

The new workflow should be:

```text
Department Head

Select Employee
       ↓
Employee Email Automatically Loaded
       ↓
Select Template A / B / C
       ↓
Enter Performance Feedback
       ↓
Submit
```

Then:

```text
HR

Select Department
       ↓
View Employee Submission Status
       ↓
Review Feedback
       ↓
Confirm
       ↓
Send All Confirmed Emails
```

The system automatically generates the final employee email.

---

# 4. Important Clarification: A / B / C

A, B, and C are **NOT employee performance grades**.

They are **email template types**.

There are three predefined email templates:

```text
Template A
Template B
Template C
```

The Department Head selects which template applies to the employee.

The Department Head does NOT write the entire email.

They only provide the employee-specific performance feedback.

Therefore:

```text
Employee
+
Template A/B/C
+
Department Head Feedback
        ↓
Final Email
```

The template provides the standard email content.

The feedback entered by the Department Head is inserted into the appropriate section of that template.

---

# 5. Existing Employee Data

The system already has employee information.

At minimum:

```text
Employee
Employee Email
Department
Department Head
```

Do not ask Department Heads to manually enter employee information.

The employee selection must use the existing employee data.

When a Department Head selects an employee:

```text
Employee: Rahul Kumar

Email: rahul@company.com
```

The email should automatically populate.

The Department Head only needs to provide:

1. Employee
2. Template A/B/C
3. Feedback

---

# 6. User Roles

There are two primary user roles.

## Department Head

Responsible for submitting employee performance feedback.

Can:

* See employees in their department
* Select an employee
* Automatically retrieve employee email
* Select A/B/C
* Enter feedback
* Submit feedback
* View their submitted forms/status

Cannot:

* See employees from other departments
* Confirm submissions
* Send employee emails
* Manage templates
* Modify employee master data

---

## HR

Responsible for reviewing, confirming, and distributing feedback.

Can:

* View all departments
* Filter by department
* View employees
* View submission status
* Review feedback
* Preview generated emails
* Confirm submissions
* Send confirmed emails
* Send emails in bulk
* View sending history

---

# 7. Department Head Experience

The Department Head interface should be extremely simple.

## Main page

### Performance Review

Show:

```text
Employee
[ Select Employee ▼ ]

Email
[ Automatically populated ]

Template
[ A ] [ B ] [ C ]

Performance Feedback
[____________________________________]
[____________________________________]
[____________________________________]

[ Submit Feedback ]
```

There should not be unnecessary fields.

---

# 8. Employee Dropdown

The employee dropdown should only show employees belonging to the logged-in Department Head's department.

Example:

Department Head:

**Web Development**

Employees:

```text
Rahul Kumar
Anjali
Niyas
Fathima
```

The Department Head must not be able to select employees from:

* SEO
* Social Media
* Branding
* Finance
* Other departments

The backend must enforce this restriction.

Do not rely only on frontend filtering for permissions.

---

# 9. Automatic Employee Information

When the Department Head selects:

**Rahul Kumar**

the system automatically retrieves:

```text
Employee Name: Rahul Kumar
Email: rahul@company.com
Department: Web Development
```

The email should be displayed as read-only.

The Department Head should not manually type or edit the employee email.

---

# 10. Template Selection

The Department Head chooses:

```text
A
B
C
```

Use clear UI controls such as radio buttons, segmented controls, or cards.

Example:

```text
Email Template

[ A ]    [ B ]    [ C ]
```

Only one template can be selected.

The selected template determines which email structure will later be sent to the employee.

---

# 11. Feedback Field

There is only one unique content field from the Department Head:

### Performance Feedback

This is where the Department Head writes the employee-specific feedback.

Example:

> Rahul has consistently completed his assigned development tasks on time and has demonstrated strong ownership. He should continue improving documentation and communication.

The system should not require the Department Head to write the complete email.

---

# 12. Submission

When the Department Head clicks:

**Submit Feedback**

the system creates a submission record.

Example:

```text
Employee: Rahul Kumar
Email: rahul@company.com
Department: Web Development
Template: B
Feedback: Rahul has consistently...
Status: Submitted
Submitted By: John
Submitted At: 14 Aug 2026
```

The submission should then appear in the HR dashboard.

---

# 13. Submission Lifecycle

Keep the workflow simple.

Recommended statuses:

```text
PENDING
   ↓
SUBMITTED
   ↓
CONFIRMED
   ↓
SENT
```

Optional:

```text
NEEDS_REVISION
```

Only introduce the revision state if HR needs to return feedback to the Department Head.

The primary workflow is:

**Submitted → Confirmed → Sent**

---

# 14. HR Dashboard

The HR dashboard is the main operational screen.

It should answer three questions immediately:

1. How many employees have submitted feedback?
2. How many are still pending?
3. How many emails are ready to send?

Example:

```text
Performance Review
August 2026

Total Employees       48
Submitted             42
Pending                 6
Confirmed               35
Emails Sent             35
```

These are operational counters, not complex analytics.

---

# 15. Department Filter

HR should be able to select a department.

Example:

```text
Department
[ All Departments ▼ ]
```

Options:

* All Departments
* Web Development
* SEO
* Social Media
* Branding
* Project Management

When HR selects a department, the employee list updates accordingly.

---

# 16. Department Progress

The HR dashboard should show department-level completion.

Example:

```text
Department Progress

Web Development      12 / 12
SEO                   8 / 10
Social Media         10 / 10
Branding              6 / 8
Project Management    7 / 8
```

This lets HR immediately identify departments with pending submissions.

---

# 17. HR Employee List

Example:

| Employee    | Department | Template | Submission | Confirmation | Email |
| ----------- | ---------- | -------- | ---------- | ------------ | ----- |
| Rahul Kumar | Web Dev    | A        | Submitted  | Pending      | —     |
| Anjali      | Web Dev    | B        | Confirmed  | Confirmed    | Sent  |
| Niyas       | Web Dev    | C        | Pending    | —            | —     |

The list should clearly distinguish:

* Pending submission
* Submitted
* Confirmed
* Sent

Use appropriate status indicators.

---

# 18. HR Review Screen

HR should be able to open a submission.

Example:

```text
Employee
Rahul Kumar

Department
Web Development

Email
rahul@company.com

Template
B

Performance Feedback

Rahul has consistently completed...
```

Below this, show:

### Generated Email Preview

The system should render the actual email that will be sent.

HR should be able to verify that:

* Employee is correct
* Email is correct
* Template is correct
* Feedback is correct
* Final email looks correct

Then:

**[ Confirm ]**

---

# 19. Confirmation

When HR clicks:

**Confirm**

the submission becomes:

```text
CONFIRMED
```

It becomes eligible for sending.

Confirmation should be recorded with:

```text
Confirmed By
Confirmed At
```

---

# 20. Bulk Email Sending

This is one of the most important features.

HR should NOT have to send every employee email individually.

After confirming the submissions, HR should have:

**[ Send All Confirmed ]**

For example:

```text
Confirmed: 35

[ Send All Confirmed ]
```

The system sends all confirmed employee emails through Resend.

After successful sending:

```text
Emails Sent: 35
```

Each submission becomes:

```text
SENT
```

---

# 21. Email Generation

The system should have a proper template engine.

Example:

```text
Template B

Dear {{employee_name}},

[Standard Template B content]

Performance Feedback:

{{feedback}}

[Remaining Template B content]

Regards,
HR Team
```

Available variables can include:

```text
{{employee_name}}
{{employee_email}}
{{department}}
{{feedback}}
```

The system should dynamically replace the variables.

Do not duplicate email-generation logic throughout the application.

Keep templates centralized.

---

# 22. Resend Integration

Use **Resend** as the email delivery service.

The application should:

1. Generate the final email
2. Send it through Resend
3. Capture the result
4. Store the email/send information
5. Update the submission status

Recommended information to store:

```text
Email Status
Sent At
Resend Message ID
Error Message
```

If sending fails, the submission should not be incorrectly marked as SENT.

---

# 23. Duplicate Email Protection

This is important.

A confirmed submission should be sendable through:

**Send All Confirmed**

but once successfully sent, it should not be included again.

Example:

```text
CONFIRMED → eligible for Send All
SENT → excluded from Send All
```

If HR intentionally wants to send the email again, provide an explicit:

**Resend**

action.

Do not accidentally send duplicate employee emails.

---

# 24. Data Model

A simple conceptual model:

```text
Department
    │
    ├── Department Head
    │
    └── Employees
            │
            └── Feedback Submissions
                    │
                    ├── Template
                    ├── Feedback
                    ├── Status
                    └── Email History
```

Templates:

```text
Email Template
├── A
├── B
└── C
```

---

# 25. Feedback Submission Data

Each submission should contain at least:

```text
id
employee_id
employee_name
employee_email
department_id
department_name
department_head_id
department_head_name
template_type
feedback
status
submitted_at
confirmed_by
confirmed_at
sent_at
resend_message_id
```

Prefer relationships to existing employee/department records rather than duplicating data unnecessarily.

Historical information may still be stored where required for audit/history.

---

# 26. Permissions

Security must be enforced at the backend.

### Department Head

Can access:

```text
Their Department
    ↓
Their Employees
    ↓
Their Submissions
```

Cannot access other departments.

### HR

Can access:

```text
All Departments
    ↓
All Employees
    ↓
All Submissions
```

### Admin

If required, can manage:

* Employees
* Departments
* Department Heads
* Templates
* System settings

Do not build an extensive admin system unless necessary.

---

# 27. Suggested Navigation

## Department Head

```text
OneView Review

Review
My Submissions
```

Keep this extremely small.

## HR

```text
OneView Review

Overview
Submissions
Email History
```

Again, avoid unnecessary navigation.

---

# 28. UI Design Direction

OneView Review should visually belong to the same product family as:

* OneView Projects
* OneView People
* OneView Finance

It should feel like a professional internal business product.

Design principles:

* Clean
* Minimal
* Modern
* Professional
* Information-dense where useful
* Clear hierarchy
* Fast interaction
* Desktop-first but responsive
* Consistent OneView visual language

Avoid making it look like a generic AI dashboard.

Do not add:

* AI chatbots
* AI-generated feedback
* Decorative analytics
* Excessive charts
* Large hero sections
* Unnecessary animations
* Complex HR terminology

This is a workflow product.

---

# 29. Important UX Principle

The Department Head should be able to complete a submission in seconds.

Ideal flow:

```text
Select employee
        ↓
Select A/B/C
        ↓
Enter feedback
        ↓
Submit
```

HR should be able to process an entire department quickly:

```text
Select department
        ↓
Review pending submissions
        ↓
Confirm
        ↓
Send All Confirmed
```

The interface should make the next action obvious.

---

# 30. V1 Scope

## Required

* Authentication
* Department Head role
* HR role
* Employee data
* Department relationships
* Department-based employee filtering
* Employee dropdown
* Automatic email population
* A/B/C template selection
* Feedback input
* Submission
* Submission status
* HR dashboard
* Department filter
* Employee submission list
* Feedback review
* Email preview
* Confirmation
* Bulk sending
* Resend integration
* Email history
* Basic audit timestamps
* Duplicate-send protection

## Out of Scope

Do NOT build:

* Payroll
* Attendance
* Leave management
* Recruitment
* Full HRMS
* Employee appraisal scoring
* KPI management
* Goal management
* AI-generated feedback
* AI chatbot
* Complex performance analytics
* Employee self-service portal
* Compensation management

Keep V1 focused.

---

# 31. End-to-End Example

Assume:

```text
Department:
Web Development

Department Head:
John

Employee:
Rahul Kumar

Email:
rahul@company.com
```

John logs into OneView Review.

He sees his department employees.

He selects:

**Rahul Kumar**

The system automatically fills:

```text
Email:
rahul@company.com
```

John selects:

**Template B**

He enters:

> Rahul has consistently delivered assigned development work on time and has demonstrated strong ownership. He should continue improving documentation and communication.

John clicks:

**Submit Feedback**

The HR dashboard now shows:

```text
Rahul Kumar
Web Development
Template B
Submitted
Pending Confirmation
```

HR opens the submission.

HR reviews the generated email.

HR clicks:

**Confirm**

The status becomes:

```text
CONFIRMED
```

Suppose HR has 20 confirmed submissions.

HR clicks:

**Send All Confirmed**

The system generates the appropriate email for every employee using the selected A/B/C template and unique feedback.

Resend sends the emails.

The system updates each successful submission:

```text
SENT
```

The entire process is complete.

---

# 32. The Core Product Transformation

### Before OneView Review

```text
Department Head
        ↓
Email HR
        ↓
HR manually processes information
        ↓
HR prepares individual emails
        ↓
HR sends emails one by one
        ↓
HR manually tracks everything
```

### After OneView Review

```text
Department Head
        ↓
Select Employee
        ↓
Select A/B/C
        ↓
Enter Feedback
        ↓
Submit
        ↓
HR Reviews
        ↓
Confirm
        ↓
Send All Confirmed
        ↓
Resend
        ↓
Employees Receive Email
```

---

# 33. Product Philosophy

OneView Review should solve **one problem extremely well**.

Do not turn it into a large HR platform.

The product's value is:

> **Remove repetitive HR work from the performance-feedback process.**

The entire product can be understood through four actions:

## Collect → Review → Confirm → Send

Every screen, database decision, API, and UI component should support this workflow.

---

# 34. Instructions for Claude Before Development

Before writing code:

1. Understand this product specification completely.
2. Do not assume A/B/C are performance grades.
3. A/B/C are email template types.
4. Feedback is entered by the Department Head.
5. Employee information already exists in the system.
6. Department Heads only access employees in their department.
7. Employee email is automatically populated.
8. HR reviews submissions.
9. HR confirms submissions.
10. HR can send all confirmed emails through Resend.
11. Prevent accidental duplicate sending.
12. Keep the product lightweight.
13. Do not add unrelated HR features.
14. Design the data model and workflow before generating UI/code.
15. Keep the architecture modular so the product can later integrate with the other OneView products.

Do not begin by generating random pages.

First establish:

```text
Architecture
↓
Data Model
↓
Roles & Permissions
↓
Workflow
↓
API Design
↓
Email Template System
↓
UI Structure
↓
Implementation
```

The final result should feel like a natural fourth product in the OneView ecosystem:

**OneView Projects · OneView People · OneView Finance · OneView Review**

---

# 35. Implementation Notes (current build)

Status as of the initial build session (2026-08-14):

* Stack: Next.js 16 (App Router, TS, Turbopack) + Prisma 6 + PostgreSQL (Neon) + NextAuth v5 (Credentials/JWT) + Tailwind v4 + hand-rolled UI primitives in `src/components/ui/` — mirrors the sibling OneView People/Finance apps' conventions for consistency across the family.
* Roles implemented as `UserRole`: `DEPARTMENT_HEAD`, `HR`, `ADMIN` (§26 — Admin kept minimal, no template-management UI since templates are centralized in code, not DB rows).
* A/B/C templates are hardcoded content in `src/domain/email/templates.ts` (verbatim copy provided by HR) — only `{{feedback}}` varies per submission; `{{employee_name}}`/`{{month_name}}`/`{{year}}` are filled in automatically. Rendering in `src/domain/email/render.ts`.
* The review month (`reviewPeriod`) is derived automatically from `submittedAt` (first-of-month), NOT a form field — keeps the Department Head form exactly to §7's minimal mockup (Employee / Email / Template / Feedback only).
* Backend department-scoping enforced in `src/lib/rbac.ts` (`requireDepartmentHead`, `requireOwnsEmployee`) — never just a filtered dropdown (§8).
* Resend integration in `src/services/email/resend.ts`; bulk + confirm + resend actions in `src/actions/hr.actions.ts`. A failed send never marks a submission SENT (§22); `AuditEvent` (append-only) doubles as the Email History source, avoiding a separate EmailLog table.
* No sidebar — top header nav only, per the sibling OneView Finance project's own lesson (see its memory: a sidebar over-complicates an app with this few destinations). See §27's nav lists.
* Brand accent: violet (`oklch(... 293)`) — distinct from People's green and Finance's blue within the same design-token architecture (`globals.css`).
* Seed data (`prisma/seed.ts`) creates the 5 departments from §15's own example, demo employees, one Department Head user per department, one HR user, one Admin user — all sharing password `ChangeMe123!` (must-change-password on first login).

## 35.1 Second pass (2026-08-14): UI system, revisions, admin, production

**Design system.** Gradient violet→magenta brand (`--brand` / `--brand-2`), full dark theme, and a `--gradient-wash` page backdrop. Theme is set pre-paint by `src/components/shared/theme-script.tsx` (hence `suppressHydrationWarning` on `<html>`) and toggled via `src/lib/theme-store.ts` with `useSyncExternalStore` — not a `setState`-in-effect. Custom UI primitives: `Button` (gradient + lift + press), `Card` (optional `interactive` hover lift), `Dropdown` (hand-rolled listbox replacing native `<select>`, syncs a hidden input so plain `<form action={serverAction}>` still works), `Dialog`, `Badge`, `Input`/`Textarea` (focus glow), `Skeleton`.

**Two gotchas worth remembering:**
1. Utilities that start with `text-` collide in `tailwind-merge`'s font-size group. `text-gradient-brand` silently ate `text-metric`, shrinking the emphasized stat. Renamed to `gradient-text`. Any future gradient/decoration utility should avoid a `text-` prefix.
2. `buttonVariants` had to move out of `button.tsx` into `button-variants.ts` — `button.tsx` is `"use client"`, and server components styling a `<Link>` as a button can't call a client-module export. This only surfaced at `next build` (prerendering `/_not-found`), not in dev.

**NEEDS_REVISION implemented** (§13's optional state). `requestRevision` (HR, with a required note) → `NEEDS_REVISION` + `revisionNote`/`revisionRequestedAt`; `reviseSubmission` (Department Head, scoped to their own department and only from `NEEDS_REVISION`) → back to `SUBMITTED`. `reviewPeriod` is deliberately NOT recomputed on revision — a late fix still belongs to the month being reviewed.

**Admin section** at `/admin/{departments,employees,users}`. NOTE: a route group `(admin)` adds no URL segment, so the pages must live at `src/app/(admin)/admin/...`; the first attempt put them at `/departments` etc. and only the build output revealed it.

**Production hardening.** Security headers in `next.config.ts`; CSP built per-request with a nonce in `src/proxy.ts` (a static `script-src 'self'` breaks App Router hydration). `error.tsx`, `not-found.tsx`, per-section `loading.tsx`, `/api/health`, `robots: noindex`. `mustChangePassword` is now actually enforced by the proxy, with `/change-password`; changing a password **signs the user out** because a JWT session can't be mutated server-side and the stale flag would otherwise loop them back.

**Verification.** Playwright sweep over every route in both themes (see [[playwright-visual-qa]]) plus the full revision round-trip and the forced-password-change flow. Screenshots caught the tailwind-merge sizing bug that tsc/eslint/build all passed over.

## 35.2 Third pass: one app, sidebar, Meta-style blue

**User feedback that drove this:** *"this is 3 app but we need one app with sidebar"* and *"current theme is not look good we need white and blue like meta theme"*, then *"admin show everything and every action to hr, head"*.

**Single shell.** The three per-role header layouts are gone (`app-header.tsx` / `nav-link.tsx` deleted). Every route group now renders through `AppShell` → `AppSidebar`, with nav defined once in `src/lib/navigation.ts` and filtered by role. Same shell, same grouping, different contents — so it reads as one product.

**Theme is now white + Meta blue** (`#0866ff`, dark `#2d88ff`) on Meta's own neutrals (`#f0f2f5` page, white cards/sidebar; `#18191a`/`#242526` in dark). All gradient/glass/glow treatments were removed — flat surfaces, blue only for action/selection/links. Status colors stay reserved (green/amber/red).

**ADMIN is now a superset**, per the user's explicit instruction: it can do everything HR and a Department Head can, plus administration. Implemented as `requireHrAccess()` (HR or ADMIN) and `requireReviewAccess()` (DEPARTMENT_HEAD or ADMIN), with `ROLE_PREFIXES` in proxy.ts listing allowed roles per prefix. Admin's home is `/overview`.
- **Department Heads are still hard-scoped to their own department** — that boundary is untouched and remains the §8 requirement.
- An Admin has no department, so the review form shows a **department picker** for them, and `createSubmission` derives the department **from the employee record**, never from the request — nothing to forge. Verified end-to-end: admin submitted for SEO, row recorded `departmentName: SEO` with the admin as submitter.

**The tailwind-merge collision bit twice**, so it is now fixed at the root: `cn()` in `src/lib/utils.ts` uses `extendTailwindMerge` declaring every custom `text-*` typography utility as a font-size group. Without it, `cn("text-metric", "text-brand")` silently dropped the size. **Any new `text-`prefixed utility added to globals.css must also be listed there.**

## 35.3 Fourth pass: two organizations, real HR data, production ops

**Driven by:** *"make this to production grade for vercel"*, *"this platform is just for a month 2 or 3 days of use only so server or this system dont be iddle"*, and the HR spreadsheet — *"we have two organazation haris&co., haca so this one is from haris&co. so in the hr fields first show this two options"*.

**Organizations.** New `Organization` model (`Haris & Co.` / `HARISCO`, `Haris & Co. Academy` / `HACA`, with fixed ids `org_harisco`/`org_haca` so the migration and importer can rely on them). `Department`, `Employee` and `FeedbackSubmission` all carry `organizationId`; submissions also snapshot `organizationName` alongside the existing employee/department snapshots. Department name/code uniqueness is now **per organization** (`@@unique([organizationId, name])`) — both entities may legitimately run their own "Marketing".

The migration (`20260820100000_organizations`) was **hand-written**, not generated: the new columns are required and the tables already had rows, so each is added nullable, backfilled (departments → Haris & Co.; employees and submissions inherit from their department), then set NOT NULL.

**HR scope picker.** `ScopeFilter` (organization first, then department, per the user's instruction) drives `?org=&department=` on Overview, Submissions and Admin → Employees. `resolveScope()` in `src/services/review/scope.ts` only honours a department that genuinely belongs to the selected organization, so a hand-edited URL can't show one entity's data under another's heading. `sendAllConfirmed` takes the same scope, so "Send All" never reaches past the list HR is looking at.

**Real data.** `prisma/import-hrms.ts` (`npm run db:import -- <xlsx> [ORG]`) imports HR's workbook: one sheet per department, matched on email so re-running converges instead of duplicating. It handles two layouts (`tech`/`CSUITE` use `"Name - Designation"` with no header) and **reports-and-skips rows with no email** rather than inventing one — 89 employees across 12 departments imported; 3 C-suite rows skipped (no mailbox). Employees gained `designation` and `reportingManagerName` (a plain string, deliberately not a self-relation: the sheet references managers who aren't employee records).

`prisma/seed.ts` was rewritten to seed **only the two organizations** plus an optional admin from `SEED_ADMIN_PASSWORD` — no invented employees. `prisma/cleanup-demo.ts` removed the old `@company.com` demo data but deliberately **keeps** `admin@company.com`/`hr@company.com` so nobody is locked out of the live deployment.

**Employee edit finally exists** (`updateEmployee`) — the gap flagged earlier. One `EmployeeDialog` serves both add and edit. Past submissions keep the name/email they were sent with, by design.

**Idle/wake-up — the important tradeoff.** The user asked for the system to "not be idle". A 24/7 pinger is the obvious answer and is **wrong here**: Neon meters compute hours on smaller plans, so keeping it awake all month can exhaust the allowance and suspend the database — worse than the cold start it avoids. Built `GET /api/warm` (unauthenticated, runs dashboard-shaped queries) and documented warming *on the days of use* instead. Measured: cold 2142 ms → warm 64 ms.

**Route-group gotcha repeated:** new admin pages were first written to `src/app/(admin)/departments/` and had to move to `src/app/(admin)/admin/departments/` — a route group adds no URL segment. This is the second time; check the built route list, not the folder name.

## 35.4 Fifth pass: review-month picker, HACA import, role relabel

**Driven by:** live use on 1 September surfacing the exact bug flagged in the review-month design note — a submission written that morning about August was about to be filed under September — plus HACA's spreadsheet arriving, and the observation that "Department Head" overstates the role: teammates other than the literal head also submit on a team's behalf.

**Review month is now chosen, not inferred.** The Team Lead form gained a month dropdown defaulting to the most recently closed month (reviews are normally written in the first days of the next one), server-validated in `parseReviewPeriod` — a future month or a month already submitted for that employee is rejected regardless of the client. HR's Overview gained the matching `PeriodFilter`, since without it the dashboard opens on the fresh calendar month and reports zero while the cycle everyone is actually working sits one month back.

**HACA imported**: 16 departments, 98 employees. Its workbook disagrees with Haris & Co.'s about layout — department is a column per row (`SL. NO | NAME | DESIGNATION | DEPARTMENT | MAIL ID`) rather than the sheet name, and one sheet ("SALES") even renames the NAME column to SALES. `findColumnLayout()` in `prisma/import-hrms.ts` detects a header row and reads columns when present, falling back to the original sheet-name-as-department logic otherwise — both workbooks now import through the one script.

**Role relabelled `DEPARTMENT_HEAD` → "Team Lead"** in `ROLE_LABEL` (`src/lib/roles.ts`) only: the enum value, route group `(department-head)`, and the `departmentHeadName`/`departmentHeadEmail` submission fields are all unchanged — renaming those would mean a schema migration to relabel a role, and access is identical (still scoped to exactly one department, still the person a submission is attributed to). Every other user-facing "Department Head"/"Department Heads" string across the app was updated to match. The real HR-authored email template copy (`src/domain/email/templates.ts`, lowercase "department head" meaning the employee's own real-world manager) was deliberately left untouched — it is unrelated prose, not the app's role name.

**Correction, same session:** the auto-detected leads for Tech School (Ashar) and Design School (Abu Nabhan) were removed per an explicit correction — the user's submitter list is authoritative, and both had zero submissions/audit rows, so the logins were deleted outright rather than deactivated. Their Employee records were left untouched; they remain reviewable, just no longer able to submit for others. Sales' six-lead structure was confirmed correct as-is.

**Trimmed to the six real HACA departments, same session:** removed the 11 departments outside SHO/Sales/Placement/Academics/Design School/Tech School — 33 employees and 1 login (Marketing School's auto-detected head), none referenced by any submission (checked before deleting). `prisma/haca-trim-departments.ts` does this and is safe to re-run (no-ops once only the six remain). Academics is legitimately empty: it's Saheel's general bucket, and Marketing School — the only thing that might have populated it — was itself one of the removed departments, so there's currently nobody to put there.

**Narrowed further, same session:** Tech School, Design School and Placement trimmed to the specific people named for review (deactivated in place, not deleted, for the ones dropped); Neha and Rashid moved into Academics as Saheel's reports. Four Tech School names (Hanna, Nidhin, Safva, Abishna) had no email given and match no existing employee — reported, not created; still waiting on their addresses.
