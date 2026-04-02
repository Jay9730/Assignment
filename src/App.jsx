import React from 'react';
import { FinanceProvider } from './context/FinanceContext';
import Sidebar from './components/Sidebar';
import Overview from './components/Overview';
import Transactions from './components/Transactions';
import Insights from './components/Insights';
import Footer from './components/Footer';
import './styles/Dashboard.css';

function App() {
  return (
    <FinanceProvider>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <section id="overview">
            <Overview />
          </section>

          <section id="insights">
            <Insights />
          </section>
          
          <section id="transactions">
            <Transactions />
          </section>

          <Footer />
        </main>
      </div>
    </FinanceProvider>
  );
}

export default App;
