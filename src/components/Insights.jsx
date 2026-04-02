import React from 'react';
import { 
  Lightbulb, 
  TrendingUp, 
  TrendingDown, 
  AlertCircle,
  CheckCircle2,
  Zap
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useFinance } from '../context/FinanceContext';
import './Insights.css';

const InsightCard = ({ title, value, description, icon: Icon, type, delay }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`glass-card insight-card ${type}`}
    >
      <div className="insight-icon">
        <Icon size={24} />
      </div>
      <div className="insight-content">
        <h3>{title}</h3>
        <div className="insight-value">{value}</div>
        <p>{description}</p>
      </div>
    </motion.div>
  );
};

const Insights = () => {
  const { highestSpendingCategory, stats } = useFinance();
  const highest = highestSpendingCategory();

  const insightsList = [
    {
      title: "Highest Spending",
      value: highest.category,
      description: `You've spent ₹${highest.amount.toLocaleString('en-IN')} on ${highest.category} this month. Consider setting a budget.`,
      icon: TrendingDown,
      type: "warning"
    },
    {
      title: "Savings Potential",
      value: "15.4%",
      description: "Based on your income, you could save an additional ₹240 by reducing 'Dining' expenses.",
      icon: Lightbulb,
      type: "info"
    },
    {
      title: "Monthly Comparison",
      value: "+12%",
      description: "Your income increased by 12% compared to last month. Great job!",
      icon: TrendingUp,
      type: "success"
    },
    {
      title: "Financial Goal",
      value: "75%",
      description: "You are ₹1,200 away from your 'Emergency Fund' goal. Stay consistent!",
      icon: Zap,
      type: "primary"
    }
  ];

  return (
    <div className="insights-container animate-fade-in">
      <div className="insights-header">
        <h2>Smart Insights</h2>
        <p>AI-driven observations based on your spending patterns.</p>
      </div>

      <div className="insights-grid">
        {insightsList.map((insight, index) => (
          <InsightCard key={index} {...insight} delay={index * 0.1} />
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="glass-card deep-insight"
      >
        <div className="deep-insight-header">
          <AlertCircle size={20} className="header-icon" />
          <h3>Critical Observation</h3>
        </div>
        <div className="deep-insight-body">
          <p>
            Your expenses in the <strong>{highest.category}</strong> category have increased by <strong>22%</strong> since last week. 
            This is 15% higher than your average monthly spending in this category.
          </p>
          <div className="action-button">
            <button className="btn-primary">View Breakdown</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Insights;
