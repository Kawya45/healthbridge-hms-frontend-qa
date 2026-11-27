# Health Bridge HMS – Frontend QA (Doctor & Patient Modules)

Manual and automated testing of the **Doctor** and **Patient** modules of the *Health Bridge Hospital Management System*. Pages were tested manually in Chrome and with **Playwright** end-to-end tests on **Chromium, Firefox and WebKit**.

**46 executed tests · 2 modules · 3 browsers · 1 high-severity defect found**

---

## Results at a Glance

| Module | Type | Executed | Passed | Failed |
|---|---|:---:|:---:|:---:|
| Doctor | Manual | 10 | 9 | 1 |
| Doctor | Playwright (4 tests × 3 browsers) | 12 | 11 | 1 |
| Patient | Manual | 9 | 9 | 0 |
| Patient | Playwright (5 tests × 3 browsers) | 15 | 15 | 0 |
| **Total** | | **46** | **44** | **2** |

| Playwright browser | Doctor | Patient |
|---|:---:|:---:|
| Chromium (Chrome) | 4 / 4 | 5 / 5 |
| WebKit | 4 / 4 | 5 / 5 |
| Firefox | 3 / 4 | 5 / 5 |

Full reports with every test case and the execution screenshots:
- [Doctor Module QA Report](reports/QA_Report_Doctor_Module.pdf)
- [Patient Module QA Report](reports/QA_Report_Patient_Module.pdf)

## Scope

| Module | Pages / features tested |
|---|---|
| Doctor | Login, Dashboard, Doctor Directory, Medical Records, Schedule, Appointments, Telemedicine, Leave, Earnings, Prescription |
| Patient | Login, Dashboard, Health Metrics, Medical Records, Appointments, Insurance, Emergency SOS, Notifications, Reminders |

**Environment:** Next.js frontend on `localhost:3000`, Spring Boot backend on port `8088`, MongoDB database. The backend ran independently for the whole test session.

## Defect Found

| ID | Page | Severity | Status |
|---|---|:---:|---|
| BUG-DOC-001 | Doctor Directory (`/doctor/doctors`) | High | Open / reported |

Opening the Doctor Directory from the side menu shows "This page couldn't load". The console shows a runtime `TypeError` (*Cannot read properties of undefined, reading `toLocaleString`*) in the `DoctorCard` component, caused by a missing numeric or date value in at least one doctor record. The report includes steps to reproduce, the error details and a recommendation (null checks and default values, plus complete API data).

### Firefox login failure
The Doctor login test failed once on Firefox (intermittent "backend is slow" or "invalid credentials" message), while the same account logged in manually. The other three Firefox tests passed. It was treated as a timing or backend-response issue and not as an application defect, but it was not investigated further.

## Playwright Automation

| Spec | Tests |
|---|---|
| [`tests/doctor.spec.js`](tests/doctor.spec.js) | T001 Login · T002 Dashboard · T003 Medical Records · T004 Appointments |
| [`tests/patient.spec.js`](tests/patient.spec.js) | T001 Login · T002 Dashboard · T003 Health Metrics · T004 Appointments · T005 Emergency SOS |

Each test logs in through a shared helper (with a retry when the backend is slow), opens a page, and checks that it loads without the "This page couldn't load" error.

### Run the tests
Prerequisites: Node.js 18 or newer, Google Chrome, and the Health Bridge frontend and backend running locally (**not included** in this repository).

```bash
npm install
npx playwright install
cp .env.example .env     # then fill in your own test accounts
npm test                 # all browsers
npm run test:doctor      # doctor tests only
npm run test:patient     # patient tests only
npm run report           # open the HTML report
```

Test accounts are read from a `.env` file that is ignored by Git, so no credentials are stored in this repository.

## Repository Structure

```
healthbridge-hms-frontend-qa/
├── README.md
├── reports/
│   ├── QA_Report_Doctor_Module.pdf
│   └── QA_Report_Patient_Module.pdf
├── tests/
│   ├── doctor.spec.js
│   ├── patient.spec.js
│   └── env.js
├── playwright.config.js
├── package.json
├── .env.example
└── .gitignore
```

## Highlights

- Found and documented a high-severity crash (BUG-DOC-001) with reproduction steps, error details and a fix recommendation.
- Ran the same flows on three browser engines and reported the failed Firefox run honestly, with its likely cause.
- Login helpers handle a slow backend by waiting and retrying, as a user would.

## Limitations & Next Steps

- Tests use long fixed waits (8 to 28 seconds). Replacing them with auto-retrying assertions would make the suite faster and more stable.
- The page-load checks only confirm that the error message is absent. Stronger checks (for example, specific content on each page) would catch blank pages.
- The Doctor Directory page, where BUG-DOC-001 was found, is not covered by an automated test yet. A regression test for it is a natural next step.
- The config runs the browsers in headed mode and uses the installed Chrome for the Chromium project.
- Doctor runs were recorded on 29–30 October 2026 and Patient runs on 2 November 2026.

## Note on Test Data

Testing was done in a local development environment with test accounts. Credentials, personal data and signatures were removed from the reports before publishing.

## Author

**Kawya Jinasoma**, Computer Science student and aspiring QA Engineer
GitHub: [@Kawya45](https://github.com/Kawya45) · 
 
LinkedIn: www.linkedin.com/in/kawya-jinasoma-
