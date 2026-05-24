import React, { useState, useEffect } from 'react'
import api from './api'
import './App.css';

const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    description: '',
    is_income: false,
    date: '',
  });

  const fetchTransactions = async () => { 
    const response = await api.get("/transactions/");
    setTransactions(response.data);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleInputChange = (event) => {
    const value = event.target.type === 'checkbox'
      ? event.target.checked
      : event.target.value;

    setFormData({
      ...formData,
      [event.target.name]: value,
    });
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    await api.post("/transactions/", formData);   // FIXED
    fetchTransactions();

    setFormData({
      amount: '',
      category: '',
      description: '',
      is_income: false,
      date: '',
    });
  };

  return (
  <div className="page">
    <div className="card">
      <h1 className="title">Add Transaction</h1>

      <form onSubmit={handleFormSubmit} className="form">

        <div className="form-group">
          <label htmlFor="amount">Amount</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleInputChange}
            placeholder="Enter amount"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            placeholder="Groceries, Rent, etc."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Optional description"
          />
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            name="is_income"
            checked={formData.is_income}
            onChange={handleInputChange}
          />
          <label htmlFor="is_income">Is Income?</label>
        </div>

        <button type="submit" className="btn">
          Add Transaction
        </button>
      </form>
    </div>

    <div className="transactions">
      <h2 className="subtitle">Transactions</h2>

      <div className="transaction-list">
        {transactions.map((t) => (
          <div key={t.id} className="transaction-item">
            <div>
              <p className="transaction-category">{t.category}</p>
              <p className="transaction-description">{t.description}</p>
              <p className="transaction-date">{t.date}</p>
            </div>

            <p className={`transaction-amount ${t.is_income ? "income" : "expense"}`}>
              {t.is_income ? "+" : "-"}${t.amount}
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

};

export default App;
