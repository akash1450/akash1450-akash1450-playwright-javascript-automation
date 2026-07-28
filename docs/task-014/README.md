# 🚀 Task-014: Handle New Browser Tab | Playwright JavaScript Automation

![Playwright](https://img.shields.io/badge/Playwright-Automation-45ba4b?style=for-the-badge&logo=playwright)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![POM](https://img.shields.io/badge/Framework-Page%20Object%20Model-blue?style=for-the-badge)
![Status](https://img.shields.io/badge/Execution-Passed-success?style=for-the-badge)
![Git](https://img.shields.io/badge/Git-Feature%20Branch-orange?style=for-the-badge&logo=git)

---

# 📖 Project Overview

This project automates the **Handle New Browser Tab** functionality of **The Internet Herokuapp** using **Playwright with JavaScript**.

The objective of this task is to verify that clicking the **Click Here** link opens a new browser tab successfully and validates the heading displayed in the new tab.

The automation is developed using the **Page Object Model (POM)** design pattern following IT industry standards.

---

# 📌 Business Requirement

The application should open a new browser tab when the user clicks the provided link.

The newly opened tab should display the expected heading.

---

# 🎯 Objective

To verify that clicking the link opens a new browser tab successfully and validates the heading displayed in the new tab.

---

# 📋 Test Case Information

| Field | Details |
|--------|---------|
| **Task ID** | TASK-014 |
| **Module** | New Browser Tab |
| **Feature** | Handle New Tab |
| **Scenario** | Verify New Browser Tab |
| **Testing Type** | Functional Testing |
| **Automation** | Yes |
| **Priority** | High |
| **Severity** | Medium |
| **Framework** | Playwright |
| **Language** | JavaScript |
| **Design Pattern** | Page Object Model (POM) |
| **Execution Status** | ✅ Passed |

---

# 🌐 Application Under Test

| Property | Value |
|----------|-------|
| Application | The Internet Herokuapp |
| URL | https://the-internet.herokuapp.com/windows |
| Environment | Demo |

---

# 🛠 Technology Stack

| Technology | Details |
|------------|----------|
| Automation Tool | Playwright |
| Programming Language | JavaScript |
| Runtime | Node.js |
| IDE | Visual Studio Code |
| Version Control | Git |
| Repository | GitHub |
| Design Pattern | Page Object Model |

---

# 📁 Project Structure

```text
playwright-javascript-automation
│
├── pages
│   └── newtab
│       └── NewTabPage.js
│
├── tests
│   └── newtab
│       └── NewTabPage.spec.js
│
├── testdata
│   └── new_tab_data.json
│
├── utils
│   └── constants.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

---

# 📂 Folder Description

| Folder | Purpose |
|---------|----------|
| **pages** | Contains Page Object classes |
| **tests** | Contains Playwright test scripts |
| **testdata** | Stores JSON test data |
| **utils** | Stores reusable constants |
| **README.md** | Project documentation |

---

# 📌 Preconditions

- Node.js installed
- Playwright installed
- Browser dependencies installed
- Internet connection available
- The Internet Herokuapp website accessible

---

# 📝 Test Steps

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Launch Browser | Browser launches successfully |
| 2 | Navigate to New Tab Page | Page loads successfully |
| 3 | Click "Click Here" Link | New browser tab opens |
| 4 | Switch to New Tab | New tab becomes active |
| 5 | Verify Heading | Heading displays "New Window" |

---

# 🔄 Test Flow

```
Launch Browser
       │
       ▼
Navigate to New Tab Page
       │
       ▼
Click "Click Here"
       │
       ▼
New Browser Tab Opens
       │
       ▼
Verify Heading
       │
       ▼
Test Passed
```

---

# ✅ Expected Result

- New browser tab should open successfully.
- User should switch to the new tab.
- Expected heading should be displayed.

---

# 📌 Post Conditions

- New browser tab opened successfully.
- Heading verified successfully.
- Test executed successfully.

---

# ⚙ Automation Approach

The automation is implemented using:

- Page Object Model (POM)
- External JSON Test Data
- Reusable Methods
- Playwright Assertions
- Async / Await Programming
- Browser Context
- Multiple Page Handling

---

# 🎯 Playwright Concepts Used

- Page Object Model (POM)
- Locators
- Assertions
- Browser Context
- waitForEvent()
- Promise.all()
- Multiple Tabs
- Playwright Test Runner

---

# ✔ Assertions Used

- Verify New Browser Tab Opened
- Verify Heading Text

---

# ▶ Test Execution

## Run all tests

```bash
npx playwright test
```

## Run Task-014

```bash
npx playwright test tests/newtab/NewTabPage.spec.js --headed
```

## Run on Chromium

```bash
npx playwright test tests/newtab/NewTabPage.spec.js --project=chromium
```

## View HTML Report

```bash
npx playwright show-report
```

---

# 🌍 Browser Support

| Browser | Status |
|----------|---------|
| Chromium | ✅ |
| Firefox | ✅ |
| WebKit | ✅ |

---

# 📊 Test Execution Summary

| Browser | Result |
|----------|---------|
| Chromium | ✅ Passed |

---

# 📷 Execution Evidence

## New Browser Tab

![New Browser Tab](new-browser-tab.png)

---

## Playwright HTML Report

![Playwright Report](playwright-report.png)

---

# 🌿 Git Information

### Branch

```
feature/task-014-new-browser-tab
```

### Commit Message

```
feat(task-014): automate new browser tab handling using Playwright POM
```

---

# 💡 Challenges Faced

- Handling multiple browser tabs.
- Using `Promise.all()` correctly.
- Switching to the newly opened page.
- Validating elements in the new tab.

---

# 📚 Learning Outcome

After completing this task, I learned:

- Browser Context
- Multiple Tab Handling
- Promise.all()
- waitForEvent()
- Playwright Assertions
- Page Object Model
- JSON Test Data
- Git Feature Branch Workflow

---

# 🚀 Skills Demonstrated

- Playwright Automation
- JavaScript (ES6)
- Multiple Browser Tabs
- Browser Context
- Page Object Model (POM)
- Functional Testing
- JSON Test Data
- Assertions
- Git
- GitHub

---

# 🔜 Next Task

**Task-015**

✅ Handle Multiple Browser Windows

---

# 👨‍💻 Author

**Akash Atnure**

QA Automation Engineer

GitHub

```
https://github.com/<YOUR_GITHUB_USERNAME>
```

Repository

```
https://github.com/<YOUR_GITHUB_USERNAME>/playwright-javascript-automation
```

---

# ⭐ If you found this project helpful, don't forget to give it a Star.

---

# 📄 License

This project is created for learning, interview preparation, and portfolio purposes.