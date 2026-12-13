# VaultMeter

### Password Strength Analyzer & Secure Password Generator

**VaultMeter** is a lightweight, privacy-focused password security utility designed to help users understand password strength and generate stronger passwords.

The application analyzes password characteristics, provides strength feedback, and offers a password generation feature to help users create more secure credentials.

Built with simplicity, privacy, and accessibility in mind, VaultMeter performs its operations directly in the browser without requiring external APIs, databases, user accounts, or complicated installation procedures.

---

## Overview

Passwords play an important role in protecting personal accounts, digital services, and sensitive information.

However, weak or predictable passwords can make accounts more vulnerable to unauthorized access.

VaultMeter aims to make basic password security awareness easier by providing two essential tools:

- A password strength analyzer.
- A secure password generator.

Users can evaluate password characteristics, understand potential weaknesses, and generate stronger alternatives using the available generation options.

All password processing is designed to happen locally in the browser.

## Key Features

- **Password Strength Analysis:** Evaluate password characteristics and estimate password strength.
- **Strength Indicators:** Display understandable feedback about password quality.
- **Password Generator:** Generate strong passwords using configurable options.
- **Customizable Generation:** Support different password character combinations, according to implemented options.
- **Password Length Control:** Choose a preferred password length.
- **Instant Feedback:** Analyze password input without requiring a server request.
- **Privacy-Focused Design:** No external API keys or database required.
- **Client-Side Processing:** Password operations take place directly in the browser.
- **Lightweight Architecture:** Built using HTML, CSS, and JavaScript.
- **Automated Testing:** Includes unit tests for core functionality.
- **Easy Deployment:** Host the application free using GitHub Pages.

## How It Works

VaultMeter provides a straightforward password security workflow.

### 1. Password Strength Analysis

Users enter a password into the analyzer.

The application evaluates characteristics such as:

- Password length.
- Character variety.
- Uppercase and lowercase letters.
- Numeric characters.
- Special characters.
- Common password patterns, where supported.

It then presents a strength assessment and relevant improvement suggestions.

### 2. Password Generation

Users can generate passwords using the available customization options.

Depending on the implemented settings, users can select:

- Desired password length.
- Uppercase characters.
- Lowercase characters.
- Numbers.
- Special characters.

### 3. Copy Generated Password

Users can copy generated passwords using the available interface controls.

**Security note:** Password strength estimates are educational indicators, not guarantees of account security. Avoid reusing passwords across different services.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive interface |
| JavaScript | Password analysis and generation |
| Node.js | Running automated tests |
| npm | Test command execution |
| GitHub Pages | Free static hosting |

## Project Architecture

VaultMeter follows a modular architecture that separates password-related logic from user-interface functionality.

```text
vaultmeter/
│
├── index.html       # Main application interface
├── style.css        # Application styling
├── core.js          # Password analysis and generation logic
├── app.js           # User interface interactions
├── core.test.js     # Unit tests for core logic
├── package.json     # Project metadata and test scripts
├── LICENSE          # MIT License
└── README.md        # Project documentation
```

### Core Components

**1. index.html**

Provides the structure of the VaultMeter application and its user-facing interface.

**2. style.css**

Controls the application's appearance, typography, layout, and responsive styling.

**3. core.js**

Contains the main password analysis and password generation logic.

This module is designed to operate independently in both browser and Node.js environments.

For password generation, a cryptographically secure random number generator should be used where supported.

**4. app.js**

Handles user interactions, password inputs, generation options, strength feedback, and displaying results.

**5. core.test.js**

Contains automated unit tests to verify the correctness of the core password-related functionality.

## Getting Started

VaultMeter does not require a complicated installation process.

### Requirements

- A modern web browser.
- Node.js 20 or newer (only for running automated tests).
- Git (optional).

### Run Locally

1. Download or clone the repository.
2. Open the project folder.
3. Locate `index.html`.
4. Open the file in your browser.

No backend server, API configuration, database connection, or build process is required.

### Clone the Repository

```bash
git clone https://github.com/manikanta-67/vaultmeter.git
```

```bash
cd vaultmeter
```

Open `index.html` in your browser.

## Running Tests

VaultMeter includes automated tests for its core functionality.

Ensure Node.js 20 or newer is installed.

Run:

```bash
npm test
```

The test suite helps verify password analysis and generation behavior independently of the user interface.

## Deployment with GitHub Pages

VaultMeter can be hosted free using GitHub Pages.

### Deployment Instructions

1. Open the repository on GitHub.
2. Navigate to **Settings**.
3. Select **Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select the `main` branch.
6. Select the `/ (root)` folder.
7. Click **Save**.

GitHub Pages will publish the application as a static website.

No backend hosting or server configuration is required.

## Privacy & Security

VaultMeter is designed to operate without backend infrastructure.

- No API keys are required.
- No database is required.
- No account registration is necessary.
- No external password-analysis API is required.
- Password operations are performed locally in the browser.
- Passwords should never be transmitted to external services.

For stronger security:

- Use unique passwords for different accounts.
- Prefer randomly generated passwords.
- Avoid sharing passwords with anyone.
- Store credentials in a trusted password manager.
- Do not treat a strength score as proof that a password is unbreakable.

## Design Philosophy

VaultMeter is built around three principles.

**Privacy**

Keep password operations local rather than requiring external services.

**Security Awareness**

Help users understand password strength and make better credential choices.

**Simplicity**

Provide useful password tools through an accessible and lightweight interface.

## Potential Future Improvements

Possible future enhancements include:

- Password entropy estimation.
- Improved common-password detection.
- Configurable password generation profiles.
- Passphrase generation.
- Password generation history stored only with explicit user consent.
- Accessibility improvements.
- Enhanced password security explanations.
- Additional automated security tests.

These are potential improvements and are not necessarily implemented in the current version.

## Contributing

Bug reports, security-related feedback, documentation improvements, and code contributions are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Run the available tests.
5. Submit a pull request explaining your contribution.

Please avoid introducing unnecessary dependencies or compromising the application's privacy-focused architecture.

For security-related issues, avoid publicly sharing actual passwords or sensitive credentials in issue reports.

## License

VaultMeter is distributed under the **MIT License**.

You are free to use, modify, distribute, and build upon this project according to the terms of the license.

See the `LICENSE` file for complete details.

---

## Project Information

| Property | Details |
|---|---|
| Project Name | VaultMeter |
| Category | Cybersecurity / Password Utility |
| Architecture | Client-side application |
| Frontend | HTML5, CSS3, JavaScript |
| Core Logic | JavaScript |
| Testing | Node.js |
| Database | Not required |
| External APIs | Not required |
| Build Process | Not required |
| Hosting | GitHub Pages |
| License | MIT |

---

### Stronger passwords. Better awareness. Safer digital habits.

**Developed by Koomal Kumar**

**HEILOS.TECH**

*Engineering Tomorrow.*
