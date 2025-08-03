# 🔐 Azure AD Login Integration in Angular SPA

This project demonstrates how to implement secure login functionality in an Angular Single Page Application (SPA) using **Microsoft Azure Active Directory** as the OpenID Connect (OIDC) provider with the help of the `angular-auth-oidc-client` library.

---

## Features

- Azure AD login (OIDC Authorization Code Flow)
- Display user demographics after login (name, email, job title, etc.)
- Secure session handling with logout functionality
- Responsive login UI styled with Azure branding

---

## 📦 Technologies

- Angular 16+
- TypeScript
- Microsoft Entra ID (Azure AD)
- `angular-auth-oidc-client`

---

## Setup Instructions

### 1. Prerequisites

- Node.js v18+
- Angular CLI (`npm install -g @angular/cli`)
- Azure account with Microsoft Entra ID access

### 2. Install Dependencies

```
npm install angular-auth-oidc-client
```

---

### 3. Azure App Registration

1. Go to Azure Portal → Entra ID → App registrations → New registration
2. Set name: `AzureOIDC_SPA`
3. Choose **Single tenant**
4. Add **Redirect URI**: `http://localhost:4200` (SPA type)
5. After registration, copy:
   - **Application (client) ID**
   - **Directory (tenant) ID**

---

### 4. Add API Permissions

Go to **API permissions** tab in Azure:

- Add Microsoft Graph → Delegated permissions:
  - `openid`
  - `profile`
  - `email`
  - `User.Read`
- Click **Grant admin consent**

---

### 5. Angular OIDC Configuration

Update `main.ts`:

```
 authority: 'https://login.microsoftonline.com/d0856b16-8ed2-4aab-9459-3021f60e51f1/v2.0',
  redirectUrl: 'http://localhost:4200',
  postLogoutRedirectUri: 'http://localhost:4200',
  clientId: '7ccae6b3-c6b1-487a-899c-fea6fea5bff4',
  scope: 'openid profile email https://graph.microsoft.com/User.Read',
  responseType: 'code',
  useRefreshToken: false,
```

---

### 6. App Component (`app.component.ts`)

- Handles login, logout, and retrieves user profile
- Subscribe to `checkAuth()` and store `userData`

---

### 7. UI (`app.component.html`)

```html
<div class="login-container" *ngIf="!isAuthenticated">
  <img src="https://upload.wikimedia.org/wikipedia/commons/a/a8/Microsoft_Azure_Logo.svg" alt="Azure Logo" class="azure-logo" />
  <h2>Secure Login via Azure AD</h2>
  <p>Access your dashboard securely using your Microsoft identity.</p>
  <button (click)="login()">Sign in with Microsoft</button>
</div>

<div *ngIf="isAuthenticated" class="user-details">
  <h3>👤 Welcome, {{ userData?.name }}</h3>
  <p><strong>Email:</strong> {{ userData?.email }}</p>
  <p *ngIf="userData?.jobTitle"><strong>Job Title:</strong> {{ userData?.jobTitle }}</p>
  <p *ngIf="userData?.officeLocation"><strong>Office:</strong> {{ userData?.officeLocation }}</p>
  <button (click)="logout()">Logout</button>
</div>
```

---

### 8. Optional Styling (`styles.scss`)

Includes styling for `.login-container` and `.user-details` using Azure theme.

---

### 9. Run the App

```
ng serve
```

Visit: `http://localhost:4200`

---

## Output

After successful login, user profile information such as name, email, and other demographics will be displayed.

---

## Notes

- Ensure Azure Redirect URI exactly matches `http://localhost:4200`
- Avoid calling `checkAuth()` multiple times in component + bootstrap
- Azure App must have delegated `User.Read` and Graph permissions

---
