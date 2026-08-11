# 🚀 Task-015: Handle IFrame | Playwright JavaScript Automation

![Playwright](https://img.shields.io/badge/Playwright-Automation-45ba4b?style=for-the-badge&logo=playwright)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![POM](https://img.shields.io/badge/Framework-Page%20Object%20Model-blue?style=for-the-badge)
![Status](https://img.shields.io/badge/Execution-Passed-success?style=for-the-badge)
![Git](https://img.shields.io/badge/Git-Feature%20Branch-orange?style=for-the-badge&logo=git)

---

# 📖 Project Overview

This project automates the **Handle IFrame** functionality of **The Internet Herokuapp** using **Playwright with JavaScript**.

The objective of this task is to switch to an iframe, access the text editor inside the iframe, update the text, and verify that the modified text is displayed successfully.

The automation is developed using the **Page Object Model (POM)** design pattern following IT industry standards.

---

# 📌 Business Requirement

The application should allow the user to interact with the text editor available inside an iframe.

The user should be able to update the text inside the iframe successfully.

---

# 🎯 Objective

To verify that the user can switch to an iframe, update the text inside the iframe, and validate that the modified text is displayed successfully.

---

# 📋 Test Case Information

| Field                | Details                   |
| -------------------- | ------------------------- |
| **Task ID**          | TASK-015                  |
| **Module**           | IFrame                    |
| **Feature**          | Handle IFrame             |
| **Scenario**         | Verify IFrame Text Update |
| **Testing Type**     | Functional Testing        |
| **Automation**       | Yes                       |
| **Priority**         | High                      |
| **Severity**         | Medium                    |
| **Framework**        | Playwright                |
| **Language**         | JavaScript                |
| **Design Pattern**   | Page Object Model (POM)   |
| **Execution Status** | ✅ Passed                 |

---

# 🌐 Application Under Test

| Property    | Value |
| ----------- | ----- |
| Application | The Internet Herokuapp |
| URL         | https://the-internet.herokuapp.com/iframe |
| Environment | Demo |

---

# 🛠 Technology Stack

| Technology           | Details            |
| -------------------- | ------------------ |
| Automation Tool      | Playwright         |
| Programming Language | JavaScript         |
| Runtime              | Node.js            |
| IDE                  | Visual Studio Code |
| Version Control      | Git                |
| Repository           | GitHub             |
| Design Pattern       | Page Object Model  |

---

# 📁 Project Structure

```text
playwright-javascript-automation
│
├── pages
│   └── iframe
│       └── IFramePage.js
│
├── tests
│   └── iframe
│       └── IFramePage.spec.js
│
├── testdata
│   └── iframe_data.json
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

| Folder        | Purpose                          |
| ------------- | -------------------------------- |
| **pages**     | Contains Page Object classes     |
| **tests**     | Contains Playwright test scripts |
| **testdata**  | Stores JSON test data            |
| **utils**     | Stores reusable constants        |
| **README.md** | Project documentation            |

---

# 📌 Preconditions

- Node.js installed
- Playwright installed
- Browser dependencies installed
- Internet connection available
- The Internet Herokuapp website accessible
- IFrame page available

---

# 📝 Test Steps

| Step | Action                  | Expected Result               |
| ---- | ----------------------- | ----------------------------- |
| 1    | Launch Browser          | Browser launches successfully |
| 2    | Navigate to IFrame Page | Page loads successfully       |
| 3    | Switch to IFrame        | IFrame becomes accessible     |
| 4    | Locate Text Editor      | Text editor is accessible     |
| 5    | Update Text             | Text is updated successfully  |
| 6    | Verify Modified Text    | Modified text is displayed    |

---

# 🔄 Test Flow

```text
Launch Browser
       │
       ▼
Navigate to IFrame Page
       │
       ▼
Switch to IFrame
       │
       ▼
Locate Text Editor
       │
       ▼
Update Text
       │
       ▼
Verify Modified Text
       │
       ▼
Test Passed
```

---

# ✅ Expected Result

- IFrame page should load successfully.
- IFrame should be accessible.
- Text editor inside the iframe should be accessible.
- Text should be updated successfully.
- Modified text should be displayed successfully.

---

# 📌 Post Conditions

- IFrame accessed successfully.
- Text updated successfully.
- Modified text verified successfully.
- Test executed successfully.

---

# ⚙ Automation Approach

The automation is implemented using:

- Page Object Model (POM)
- External JSON Test Data
- Reusable Methods
- Playwright Assertions
- Async / Await Programming
- IFrame Handling
- Frame Locator

---

# 🎯 Playwright Concepts Used

- Page Object Model (POM)
- Locators
- Assertions
- IFrame Handling
- `frameLocator()`
- `locator()`
- `fill()`
- JSON Test Data
- Playwright Test Runner

---

# ✔ Assertions Used

- Verify IFrame is accessible
- Verify Text Editor is accessible
- Verify Modified Text

---

# ▶ Test Execution

## Run all tests

```bash
npx playwright test
```

## Run Task-015

```bash
npx playwright test tests/iframe/IFramePage.spec.js --headed
```

## Run on Chromium

```bash
npx playwright test tests/iframe/IFramePage.spec.js --project=chromium
```

## View HTML Report

```bash
npx playwright show-report
```

---

# 🌍 Browser Support

| Browser  | Status |
| -------- | ------ |
| Chromium | ✅      |
| Firefox  | ✅      |
| WebKit   | ✅      |

---

# 📊 Test Execution Summary

| Browser  | Result   |
| -------- | -------- |
| Chromium | ✅ Passed |

---

# 📷 Execution Evidence

## IFrame Text Update

![IFrame Text Update](docs/task-015/iframe-text-update.png)

---

## Playwright HTML Report

![Playwright HTML Report](docs/task-015/playwright-report.png)

---

# 🌿 Git Information

### Branch

```text
feature/task-015-iframe
```

### Commit Message

```text
feat(task-015): automate iframe text update using Playwright POM
```

### GitHub Repository

https://github.com/akash1450/akash1450-akash1450-playwright-javascript-automation

---

# 💡 Challenges Faced

- Handling elements inside an iframe.
- Identifying the correct iframe locator.
- Switching to the iframe successfully.
- Accessing the text editor inside the iframe.
- Updating text inside the iframe.
- Validating the modified text.

---

# 📚 Learning Outcome

After completing this task, I learned:

- IFrame Handling
- `frameLocator()`
- Switching and interacting with an iframe
- Locating elements inside an iframe
- Updating text using Playwright
- Playwright Assertions
- Page Object Model
- JSON Test Data
- Git Feature Branch Workflow

---

# 🚀 Skills Demonstrated

- Playwright Automation
- JavaScript (ES6)
- IFrame Handling
- Page Object Model (POM)
- Functional Testing
- JSON Test Data
- Assertions
- Git
- GitHub

---

# 🔜 Next Task

**Task-016**

✅ Continue with the next Playwright automation scenario.

---

# 👨‍💻 Author

**Akash Atnure**

QA Automation Engineer

GitHub

https://github.com/akash1450

Repository

https://github.com/akash1450/akash1450-akash1450-playwright-javascript-automation

---

# ⭐ If you found this project helpful, don't forget to give it a Star.

---

# 📄 License

This project is created for learning, interview preparation, and portfolio purposes.
