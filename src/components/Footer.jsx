import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="dashboard-footer">
      <div className="footer-content">
        <div className="footer-left">
          <span className="footer-logo">GS</span>
          <span className="copyright">© 2026 FinancePro Dash</span>
        </div>
        <div className="footer-right">
          <span className="designer-tag">Designed & Built by</span>
          <span className="designer-name">Jay Sharad Zore</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
