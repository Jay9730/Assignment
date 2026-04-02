# 🚀 FinancePro Dashboard

A professional, clean, and interactive finance management interface built to evaluate frontend development skills. This dashboard focuses on visual excellence, smooth user experience, and robust state management.

## ✨ Features

- **📊 Comprehensive Overview**: Real-time summary cards for Balance, Income, and Expenses.
- **📈 Data Visualization**: Interactive Area Charts for balance trends and Pie Charts for categorical spending.
- **🔄 Role-Based UI (Simulation)**: 
  - **Admin**: Full access to add, edit, and delete transactions.
  - **Viewer**: Read-only access to the dashboard and insights.
- **💡 Smart Insights**: Automated observations like highest spending category and monthly comparisons.
- **🔍 Advanced Filtering**: Search and filter transactions by type (Income/Expense) or category.
- **🌓 Dark Mode**: Modern, sleek dark aesthetic with a toggle for light mode.
- **🎭 Smooth Animations**: Powered by `Framer Motion` for a premium feel.
- **📱 Responsive Design**: Fully optimized for Desktop, Tablet, and Mobile devices.
- **💾 Data Persistence**: Uses Local Storage to keep your data across refreshes.

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite 5
- **Styling**: Vanilla CSS (Custom Design System)
- **Icons**: Lucide React
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Date Handling**: Date-fns

## 🚀 Getting Started

### Prerequisites

- Node.js (v20.17.0 or higher)
- npm

### Installation

1. Clone the repository or download the files.
2. Navigate to the project directory:
   ```bash
   cd Assignment
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to `http://localhost:5173` (or the port specified in your terminal).

## 🧠 Approach & Decisions

- **State Management**: Used React **Context API** for a lightweight yet powerful way to manage transactions, user roles, and UI theme globally.
- **Design System**: Built a custom CSS design system using CSS variables. This allowed for easy dark/light mode implementation and consistent branding.
- **User Experience**: Prioritized "micro-interactions" like hover effects, staggered entrance animations, and glassmorphism cards to make the dashboard feel alive.
- **RBAC Logic**: Implemented a simple conditional rendering logic based on the `userRole` state. Switch roles instantly using the toggle in the sidebar.

---

**Built with ❤️ by Jay Sharad Zore**
