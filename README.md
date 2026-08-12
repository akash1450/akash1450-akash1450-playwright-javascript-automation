# 🚀 Task-016: Web Table Validation | Playwright JavaScript Automation

---

# 📖 Project Overview

This project automates the **Web Table Validation** functionality of **DemoQA** using **Playwright with JavaScript**.

The objective of this task is to add a new user record into the web table, verify that the user record is displayed correctly, and delete the created record.

The automation is developed using the **Page Object Model (POM)** design pattern following IT industry standards.

---

# 📌 Business Requirement

The application should allow users to add a new record to the web table.

The newly added user record should be displayed correctly in the table and should be removable when required.

---

# 🎯 Objective

To verify that a new user record can be added successfully, displayed correctly in the web table, and deleted successfully.

---

# 📋 Test Case Information

| Field                | Details                 |
| -------------------- | ----------------------- |
| **Task ID**          | TASK-016                |
| **Module**           | Web Tables              |
| **Feature**          | Web Table Validation    |
| **Scenario**         | Verify User Record      |
| **Testing Type**     | Functional Testing      |
| **Automation**       | Yes                     |
| **Priority**         | High                    |
| **Severity**         | Medium                  |
| **Framework**        | Playwright              |
| **Language**         | JavaScript              |
| **Design Pattern**   | Page Object Model (POM) |
| **Execution Status** | ✅ Passed                |

---

# 🌐 Application Under Test

| Property    | Value                                  |
| ----------- | -------------------------------------- |
| Application | DemoQA                                 |
| URL         | https://demoqa.com/webtables            |
| Environment | Demo                                   |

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
│   └── webtables
│       └── WebTablesPage.js
│
├── tests
│   └── webtables
│       └── WebTablesPage.spec.js
│
├── testdata
│   └── webtables_data.json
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
- DemoQA website accessible

---

# 📝 Test Steps

| Step | Action                         | Expected Result               |
| ---- | ------------------------------ | ----------------------------- |
| 1    | Launch Browser                 | Browser launches successfully |
| 2    | Navigate to Web Tables Page    | Web Tables page loads         |
| 3    | Click "Add" button             | Registration form opens       |
| 4    | Enter First Name               | First Name is entered         |
| 5    | Enter Last Name                | Last Name is entered          |
| 6    | Enter Email                    | Email is entered              |
| 7    | Enter Age                      | Age is entered                |
| 8    | Enter Salary                   | Salary is entered             |
| 9    | Enter Department               | Department is entered         |
| 10   | Click "Submit"                 | New record is added            |
| 11   | Verify user record in table    | User record is displayed      |
| 12   | Delete the created record      | Record is removed successfully|

---

# 🔄 Test Flow

```text
Launch Browser
       │
       ▼
Navigate to Web Tables Page
       │
       ▼
Click "Add"
       │
       ▼
Enter User Details
       │
       ▼
Click "Submit"
       │
       ▼
Verify User Record
       │
       ▼
Delete Created Record
       │
       ▼
Test Passed
```

---

# ✅ Expected Result

- Web Tables page should load successfully.
- User details should be entered successfully.
- New user record should be added to the table.
- Added user record should be displayed correctly.
- Created record should be deleted successfully.

---

# 📌 Post Conditions

- User record is added and verified successfully.
- Created record is deleted successfully.
- Test executed successfully.

---

# ⚙ Automation Approach

The automation is implemented using:

- Page Object Model (POM)
- External JSON Test Data
- Reusable Methods
- Playwright Assertions
- Async / Await Programming
- Locators
- Separate Page Object and Test files

The Page Object contains reusable methods for:

- Navigating to the Web Tables page
- Adding user data
- Verifying the user record
- Deleting the created record

---

# 🎯 Playwright Concepts Used

- Page Object Model (POM)
- Locators
- Assertions
- `fill()`
- `click()`
- `toContainText()`
- Playwright Test Runner
- Async / Await
- External JSON Test Data

---

# ✔ Assertions Used

- Verify user record is displayed in the web table.
- Verify the expected first name is present in the table.

---

# ▶ Test Execution

## Run all tests

```bash
npx playwright test
```

## Run Task-016

```bash
npx playwright test tests/webtables/WebTablesPage.spec.js --headed
```

## Run on Chromium

```bash
npx playwright test tests/webtables/WebTablesPage.spec.js --project=chromium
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

## Web Table User Record

![Web Table User Record](docs/task-016/webtables-record.png)

---

## Playwright HTML Report

![Playwright HTML Report](docs/task-016/playwright-report.png)

---

# 🌿 Git Information

### Branch

```text
feature/task-016-webtables
```

### Commit Message

```text
feat(task-016): automate web table validation using Playwright POM
```

---

# 💡 Challenges Faced

- Locating fields in the web table registration form.
- Handling multiple input fields.
- Using external JSON data for test input.
- Verifying the newly added record in the table.
- Locating and deleting the created record.

---

# 📚 Learning Outcome

After completing this task, I learned:

- Web Table Handling
- Form Field Automation
- Locators
- Playwright Assertions
- Page Object Model
- JSON Test Data
- Add and Delete Record Operations
- Git Feature Branch Workflow

---

# 🚀 Skills Demonstrated

- Playwright Automation
- JavaScript (ES6)
- Web Table Validation
- Form Automation
- Page Object Model (POM)
- Functional Testing
- JSON Test Data
- Assertions
- Git
- GitHub

---

# 🔜 Next Task

**Task-017**

✅ Handle next Playwright automation scenario

---

# 👨‍💻 Author

**Akash Atnure**

QA Automation Engineer

GitHub

```text
https://github.com/akash1450
```

Repository

```text
https://github.com/akash1450/akash1450-akash1450-playwright-javascript-automation
```

---

# ⭐ If you found this project helpful, don't forget to give it a Star.

---

# 📄 License

This project is created for learning, interview preparation, and portfolio purposes.
