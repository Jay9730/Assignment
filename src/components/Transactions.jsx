import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  ArrowUpCircle, 
  ArrowDownCircle,
  X
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import './Transactions.css';

const Transactions = () => {
  const { 
    transactions, 
    userRole, 
    deleteTransaction, 
    addTransaction 
  } = useFinance();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTransaction, setNewTransaction] = useState({
    description: '',
    amount: '',
    category: 'Food',
    type: 'expense',
    date: new Date().toISOString().split('T')[0]
  });

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || t.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleAdd = (e) => {
    e.preventDefault();
    addTransaction({
      ...newTransaction,
      amount: parseFloat(newTransaction.amount)
    });
    setIsModalOpen(false);
    setNewTransaction({
      description: '',
      amount: '',
      category: 'Food',
      type: 'expense',
      date: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <div className="transactions-container animate-fade-in">
      <div className="transactions-header">
        <div className="header-left">
          <h2>Recent Transactions</h2>
          <p>You have {transactions.length} transactions total.</p>
        </div>
        {userRole === 'Admin' && (
          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} />
            <span>Add Transaction</span>
          </button>
        )}
      </div>

      <div className="filters-bar glass-card">
        <div className="search-wrapper">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-actions">
          <div className="filter-group">
            <Filter size={16} />
            <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </div>
      </div>

      <div className="transactions-list glass-card">
        <div className="list-header">
          <span>Description</span>
          <span>Category</span>
          <span>Date</span>
          <span>Amount</span>
          {userRole === 'Admin' && <span>Actions</span>}
        </div>
        <div className="list-content">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map(t => (
              <div key={t.id} className="transaction-row">
                <div className="transaction-info">
                  <div className={`type-icon ${t.type}`}>
                    {t.type === 'income' ? <ArrowUpCircle size={20} /> : <ArrowDownCircle size={20} />}
                  </div>
                  <span className="description">{t.description}</span>
                </div>
                <span className="category-badge">{t.category}</span>
                <span className="date">{t.date}</span>
                <span className={`amount ${t.type}`}>
                  {t.type === 'income' ? '+' : '-'}₹{Math.abs(t.amount).toLocaleString('en-IN')}
                </span>
                {userRole === 'Admin' && (
                  <div className="actions">
                    <button className="btn-icon">
                      <Edit2 size={16} />
                    </button>
                    <button className="btn-icon delete" onClick={() => deleteTransaction(t.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="empty-state">
              <p>No transactions found matching your filters.</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Transaction Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass-card animate-fade-in">
            <div className="modal-header">
              <h3>Add New Transaction</h3>
              <button className="btn-close" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAdd}>
              <div className="form-group">
                <label>Description</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. Netflix Subscription"
                  value={newTransaction.description}
                  onChange={e => setNewTransaction({...newTransaction, description: e.target.value})}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Amount (₹)</label>
                  <input 
                    type="number" 
                    required 
                    placeholder="0.00"
                    value={newTransaction.amount}
                    onChange={e => setNewTransaction({...newTransaction, amount: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Type</label>
                  <select 
                    value={newTransaction.type}
                    onChange={e => setNewTransaction({...newTransaction, type: e.target.value})}
                  >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <select 
                    value={newTransaction.category}
                    onChange={e => setNewTransaction({...newTransaction, category: e.target.value})}
                  >
                    <option value="Food">Food</option>
                    <option value="Income">Income</option>
                    <option value="Housing">Housing</option>
                    <option value="Utilities">Utilities</option>
                    <option value="Dining">Dining</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Transport">Transport</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input 
                    type="date" 
                    required 
                    value={newTransaction.date}
                    onChange={e => setNewTransaction({...newTransaction, date: e.target.value})}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-ghost" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Add Transaction</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;
