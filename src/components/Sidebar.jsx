import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ReceiptIndianRupee, 
  Settings, 
  UserCircle, 
  Sun, 
  Moon, 
  LogOut,
  ShieldCheck,
  ShieldAlert
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import './Sidebar.css';

const Sidebar = () => {
  const { userRole, toggleRole } = useFinance();
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo-icon">GS</div>
          <span className="logo-text">FinancePro</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-item active">
          <LayoutDashboard size={20} />
          <span>Overview</span>
        </div>
        <div className="nav-item">
          <ReceiptIndianRupee size={20} />
          <span>Transactions</span>
        </div>
        <div className="nav-item">
          <Settings size={20} />
          <span>Settings</span>
        </div>
      </nav>

      <div className="sidebar-footer">
        <div className="role-card glass-card">
          <div className="role-info">
            {userRole === 'Admin' ? (
              <ShieldCheck className="role-icon admin" size={18} />
            ) : (
              <ShieldAlert className="role-icon viewer" size={18} />
            )}
            <div className="role-details">
              <span className="role-label">Current Role</span>
              <span className="role-name">{userRole}</span>
            </div>
          </div>
          <button className="btn-toggle-role" onClick={toggleRole}>
            Switch to {userRole === 'Admin' ? 'Viewer' : 'Admin'}
          </button>
        </div>

        <div className="user-profile">
          <div className="user-avatar">
            <UserCircle size={32} />
          </div>
          <div className="user-info">
            <span className="user-name">Jay Sharad Zore</span>
            <span className="user-email">jay@example.com</span>
          </div>
          <button className="btn-theme" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <button className="btn-logout">
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
