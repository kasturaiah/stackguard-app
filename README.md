# Stackguard Frontend Authentication App

This project is a React-based frontend for a secure authentication flow inspired by the Stackguard design. It includes signup, signin, configuration key verification, and a protected dashboard page. Fully responsive and styled to match the provided Figma layout.

## 🔧 Tech Stack

* React (Create React App)
* React Router DOM
* Custom CSS (responsive layout)
* Context API for Auth

## 📂 Project Structure

```
src/
├── components/
│   └── ProtectedRoute.js
├── context/
│   └── AuthContext.js
├── pages/
│   ├── SignupPage.js
│   ├── SigninPage.js
│   ├── ConfigPage.js
│   └── DashboardPage.js
├── styles/
│   ├── AuthLayout.css
│   └── globals.css
├── App.js
└── index.js
```

## 🧭 Pages and Flow

1. **Signup Page (default route)**

   * Collects first name, last name, email, password.
   * Responsive layout (2-column desktop, stacked mobile).

2. **Signin Page**

   * Validates email/password via mock context.
   * On success → navigates to config page.

3. **Configuration Page**

   * Enter a public key (between 100 and 1000).
   * Must match the random key stored in context to proceed.

4. **Dashboard Page**

   * Private page accessible only after auth and config.

## 🛠 Setup and Run

```bash
git clone <repo-url>
cd stackguard-auth-app
npm install
npm start
```

## 🚀 Deployment

This project can be deployed to Vercel or Netlify easily.

## ✅ Features

* Responsive form layout
* Public and protected routes
* Basic form validation
* Custom authentication context

## 🔐 Auth Notes

* No real backend – uses in-memory mock auth.
* Extend with API integration or Firebase/Auth0 for production.

---

Made with ❤️ for the Stackguard UI challenge.
