import React from 'react';
import Header from './components/Header';
import BillingForm from './components/BillingForm';
import OrderSummary from './components/OrderSummary';
import { ArrowLeft } from 'lucide-react';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      
      <main className="main-content">
        <a href="#" className="back-link">
          <ArrowLeft size={16} />
          Back to plans
        </a>
        
        <div className="grid-layout">
          <BillingForm />
          <OrderSummary />
        </div>
      </main>
    </div>
  );
}

export default App;
