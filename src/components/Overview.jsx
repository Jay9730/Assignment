import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownRight,
  PieChart as PieChartIcon,
  BarChart3
} from 'lucide-react';
import { motion } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';
import { useFinance } from '../context/FinanceContext';
import './Overview.css';

const SummaryCard = ({ title, amount, type, icon: Icon, trend }) => {
  const isIncome = type === 'income';
  const isExpense = type === 'expense';
  const isBalance = type === 'balance';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="glass-card summary-card"
    >
      <div className="summary-header">
        <div className={`summary-icon-container ${type}`}>
          <Icon size={24} />
        </div>
        <div className={`summary-trend ${trend >= 0 ? 'up' : 'down'}`}>
          {trend >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span>{Math.abs(trend)}%</span>
        </div>
      </div>
      <div className="summary-body">
        <span className="summary-label">{title}</span>
        <h2 className="summary-amount">
          ₹{amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </h2>
      </div>
      <div className="summary-footer">
        <span className="footer-text">vs last month</span>
      </div>
    </motion.div>
  );
};

const Overview = () => {
  const { stats, transactions } = useFinance();

  // Prepare data for Trend Chart (Last 7 days or mock)
  const chartData = [
    { name: 'Mon', balance: 2400 },
    { name: 'Tue', balance: 1398 },
    { name: 'Wed', balance: 9800 },
    { name: 'Thu', balance: 3908 },
    { name: 'Fri', balance: 4800 },
    { name: 'Sat', balance: 3800 },
    { name: 'Sun', balance: stats.totalBalance },
  ];

  // Prepare data for Pie Chart
  const expenseData = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      const existing = acc.find(item => item.name === t.category);
      if (existing) existing.value += t.amount;
      else acc.push({ name: t.category, value: t.amount });
      return acc;
    }, []);

  const COLORS = ['#6366f1', '#10b981', '#f43f5e', '#f59e0b', '#3b82f6', '#8b5cf6'];

  return (
    <div className="overview-container">
      <header className="overview-header">
        <div className="header-info">
          <h1>Financial Dashboard</h1>
          <p>Welcome back, Jay. Here's what's happening with your money.</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary">
            <ArrowUpRight size={18} />
            <span>Export Report</span>
          </button>
        </div>
      </header>

      <div className="summary-grid">
        <SummaryCard 
          title="Total Balance" 
          amount={stats.totalBalance} 
          type="balance" 
          icon={Wallet} 
          trend={12.5} 
        />
        <SummaryCard 
          title="Total Income" 
          amount={stats.totalIncome} 
          type="income" 
          icon={ArrowUpRight} 
          trend={8.2} 
        />
        <SummaryCard 
          title="Total Expenses" 
          amount={stats.totalExpenses} 
          type="expense" 
          icon={ArrowDownRight} 
          trend={-2.4} 
        />
      </div>

      <div className="charts-grid">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card chart-card balance-chart"
        >
          <div className="chart-header">
            <h3><BarChart3 size={20} /> Balance Trend</h3>
            <select className="chart-select">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--glass-border)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--text-muted)', fontSize: 12 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                  tickFormatter={(value) => `₹${value}`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--bg-sidebar)', 
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--text-main)' 
                  }}
                  itemStyle={{ color: 'var(--primary)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="balance" 
                  stroke="var(--primary)" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorBalance)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card chart-card category-chart"
        >
          <div className="chart-header">
            <h3><PieChartIcon size={20} /> Spending Breakdown</h3>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expenseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ 
                    backgroundColor: 'var(--bg-sidebar)', 
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--text-main)' 
                  }}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Overview;
