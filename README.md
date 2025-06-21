# H2OWise Admin Dashboard

A modern, responsive admin dashboard for managing users, billing, and analytics for the H2OWise platform.

## 🚀 Features

- **User Management:**
  - View, filter, and sort users by gender, area, status, and last login
  - Bulk actions (email, edit, send notification)
  - Add, edit, and group users
  - Send notifications to individual users via a modern modal
- **Billing Overview:**
  - Track billing cycles, payment status, and invoice history
- **Dashboard Analytics:**
  - Usage charts, area heatmaps, leak alert trends, and more
- **Modern UI:**
  - Built with React, Vite, Tailwind CSS, and shadcn-ui
  - Responsive and accessible design

## 🛠️ Tech Stack

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Lucide Icons](https://lucide.dev/)

## 📦 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm (v9+ recommended)

### Installation

```sh
# 1. Clone the repository
git clone <YOUR_GIT_URL>
cd h2owise-admin-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173` (or as shown in your terminal).

## 📝 Project Structure

```
├── public/                # Static assets
├── src/
│   ├── components/        # Reusable UI and feature components
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utility functions
│   ├── pages/             # Main page components (Dashboard, Users, Bills, etc.)
│   └── App.tsx            # App entry point
├── package.json           # Project metadata and scripts
├── tailwind.config.ts     # Tailwind CSS configuration
├── vite.config.ts         # Vite configuration
└── ...
```

## ✨ Key UI Components
- **User Table:** Filterable, sortable, and actionable user list
- **Send Notification Modal:** Modern dialog for sending custom notifications
- **Billing & Analytics:** Visualize water usage, payment status, and more

## 🖥️ Development Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build for production
- `npm run preview` — Preview the production build
- `npm run lint` — Lint the codebase

## 🌐 Deployment

You can deploy this project to any static hosting provider (Vercel, Netlify, etc.) or use your preferred cloud platform.

## 📄 License

This project is for educational and demonstration purposes. Please contact the author for production/commercial use.

---

**Made with ❤️ for the H2OWise project.**
