# Greenleaf Kerala - Farm Expense Tracker

A mobile-first expense tracking web application built with React, Redux Toolkit, Firebase, and Tailwind CSS. Designed specifically for farming and agriculture businesses in Kerala.

## Features

- 📊 **Dashboard** - Overview of income, expenses, savings, and balance
- 💰 **Expense Tracking** - Record and manage farm expenses
- 📈 **Income Tracking** - Track farm income sources
- 🏦 **Savings Management** - Monitor savings goals
- 📱 **Mobile-First Design** - Optimized for mobile devices
- 🔐 **Firebase Authentication** - Secure login and registration
- 📉 **Monthly Charts** - Visual representation of financial data
- 🌿 **Nature-Themed UI** - Green color scheme inspired by farming

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **State Management**: Redux Toolkit
- **Backend**: Firebase (Auth + Firestore)
- **Charts**: Recharts
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite

## Categories

The app supports the following expense/income categories:
- Seeds
- Fertilizer
- Tools
- Labor
- Transport
- Water
- Electricity
- Other

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Firebase project (for authentication and database)

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd green-leaf
```

2. Install dependencies
```bash
npm install
```

3. Configure Firebase
   - Create a Firebase project at [https://console.firebase.google.com](https://console.firebase.google.com)
   - Enable Authentication (Email/Password)
   - Create a Firestore database
   - Copy your Firebase config and update `src/firebase/config.ts`

4. Run the development server
```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── common/          # Reusable UI components
│   ├── forms/           # Form components
│   ├── charts/          # Chart components
│   └── navigation/      # Navigation components
├── pages/               # Page components
├── store/
│   └── slices/          # Redux slices
├── firebase/            # Firebase configuration
├── hooks/               # Custom hooks
├── types/               # TypeScript types
└── utils/               # Helper functions
```

## Firebase Setup

1. Create collections in Firestore:
   - `expenses`
   - `income`
   - `savings`

2. Add the following indexes (Firestore will prompt you when needed):
   - Collection: `expenses`, Fields: `userId` (Ascending), `date` (Descending)
   - Collection: `income`, Fields: `userId` (Ascending), `date` (Descending)
   - Collection: `savings`, Fields: `userId` (Ascending), `date` (Descending)

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Dashboard**: View summary of all financial data
3. **Add Transactions**: Use the + button on each page to add expenses, income, or savings
4. **Edit/Delete**: Click edit or delete icons on transaction cards
5. **View Charts**: Scroll down on each page to see monthly trends

## License

MIT

## Author

Built with ❤️ for Kerala farmers
# green-leaf
