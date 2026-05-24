import React, { useState } from 'react';
import { Wallet, Tag, ChevronUp, ChevronDown, ArrowUpRight } from 'lucide-react';
import './OrderSummary.css';

const OrderSummary = () => {
  const [couponOpen, setCouponOpen] = useState(true);
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME20');

  return (
    <div className="order-summary-container">
      <h2 className="summary-title">Order Summary</h2>
      
      {/* Plan Card */}
      <div className="card plan-card">
        <div className="plan-details">
          <div className="plan-price-group">
            <span className="price-symbol">₹</span>
            <span className="price-amount">4,999</span>
            <span className="price-period">/month</span>
          </div>
          <div className="plan-info">
            <span className="plan-badge">SELECTED PLAN</span>
            <h3 className="plan-name">Startup</h3>
          </div>
        </div>
        <p className="plan-description">Includes 5,000 credits/mo.</p>
        
        <button className="btn btn-outline-blue w-full upgrade-btn">
          <ArrowUpRight size={16} style={{ marginRight: '6px' }} />
          Upgrade to Growth Plan
        </button>
      </div>
      
      {/* Additional Features / Coupons */}
      <div className="card features-card">
        
        {/* Wallet Balance */}
        <div className="wallet-section">
          <div className="wallet-info">
            <Wallet size={20} className="icon-blue" />
            <div>
              <p className="wallet-title">Wallet Balance</p>
              <p className="wallet-balance">₹500.00 available</p>
            </div>
          </div>
          <button className="btn btn-outline-blue btn-sm">Apply</button>
        </div>
        
        {/* Coupon Section */}
        <div className="coupon-section">
          <div 
            className="coupon-header" 
            onClick={() => setCouponOpen(!couponOpen)}
          >
            <div className="coupon-title">
              <Tag size={20} className="icon-gray" />
              <span>Apply Coupon</span>
            </div>
            {couponOpen ? <ChevronUp size={20} className="icon-gray" /> : <ChevronDown size={20} className="icon-gray" />}
          </div>
          
          {couponOpen && (
            <div className="coupon-content">
              <div className="coupon-input-group">
                <input 
                  type="text" 
                  placeholder="Enter coupon code" 
                  className="input-field coupon-input"
                />
                <button className="btn btn-outline-blue btn-sm">Apply</button>
              </div>
              
              <div className="coupon-options">
                <label className={`coupon-option ${selectedCoupon === 'WELCOME20' ? 'selected' : ''}`}>
                  <div className="coupon-option-info">
                    <span className="coupon-code">WELCOME20</span>
                    <span className="coupon-desc">20% off on your first month</span>
                  </div>
                  <input 
                    type="radio" 
                    name="coupon" 
                    value="WELCOME20"
                    checked={selectedCoupon === 'WELCOME20'}
                    onChange={() => setSelectedCoupon('WELCOME20')}
                    className="coupon-radio"
                  />
                </label>
                
                <label className={`coupon-option ${selectedCoupon === 'ANNUAL50' ? 'selected' : ''}`}>
                  <div className="coupon-option-info">
                    <span className="coupon-code">ANNUAL50</span>
                    <span className="coupon-desc">50% off on annual plans</span>
                  </div>
                  <input 
                    type="radio" 
                    name="coupon" 
                    value="ANNUAL50"
                    checked={selectedCoupon === 'ANNUAL50'}
                    onChange={() => setSelectedCoupon('ANNUAL50')}
                    className="coupon-radio"
                  />
                </label>
              </div>
            </div>
          )}
        </div>
        
        {/* Price Breakdown */}
        <div className="price-breakdown">
          <div className="price-row">
            <span className="price-label">Subtotal</span>
            <span className="price-value">₹14,999.00</span>
          </div>
          <div className="price-row">
            <span className="price-label">Tax (18% GST)</span>
            <span className="price-value">₹1,079.64</span>
          </div>
          
          <div className="price-row total-row">
            <span className="total-label">Total due today</span>
            <span className="total-value">16,078.64</span>
          </div>
          
          <button className="btn btn-primary w-full btn-proceed">
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
