import React from 'react';
import './BillingForm.css';

const BillingForm = () => {
  return (
    <div className="billing-form-container">
      <h1 className="main-title">Review your details</h1>
      
      <div className="card billing-card">
        <h2 className="section-title">Billing Information</h2>
        
        <form className="form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-grid">
            <div className="input-group">
              <label className="input-label">Company Name</label>
              <input 
                type="text" 
                className="input-field" 
                value="abhigyan" 
                disabled 
              />
            </div>
            <div className="input-group">
              <label className="input-label">Email</label>
              <input 
                type="email" 
                className="input-field" 
                value="abhigyan.pandey@getreelax.com" 
                disabled 
              />
            </div>
            
            <div className="input-group">
              <label className="input-label">GST Number <span className="optional">(Optional)</span></label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="GST Number" 
              />
            </div>
            <div className="input-group">
              <label className="input-label">PAN Number <span className="optional">(Optional)</span></label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="PAN Number" 
              />
            </div>
            
            <div className="input-group">
              <label className="input-label">Premise/House no.</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="Premise/House no." 
              />
            </div>
            <div className="input-group">
              <label className="input-label">Street</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="Street" 
              />
            </div>
            
            <div className="input-group">
              <label className="input-label">State</label>
              <div className="select-wrapper">
                <select className="input-field w-full">
                  <option value="" disabled selected>Select state</option>
                  <option value="maharashtra">Maharashtra</option>
                  <option value="karnataka">Karnataka</option>
                  <option value="delhi">Delhi</option>
                </select>
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">City</label>
              <div className="select-wrapper">
                <select className="input-field w-full">
                  <option value="" disabled selected>Select city</option>
                  <option value="mumbai">Mumbai</option>
                  <option value="bangalore">Bangalore</option>
                  <option value="new_delhi">New Delhi</option>
                </select>
              </div>
            </div>
            
            <div className="input-group">
              <label className="input-label">Country</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="India"
                defaultValue="India"
                disabled
              />
            </div>
            <div className="input-group">
              <label className="input-label">Pin Code</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="Pincode" 
              />
            </div>
          </div>
          
          <div className="form-actions">
            <button type="button" className="btn btn-outline btn-cancel">Cancel</button>
            <button type="submit" className="btn btn-primary btn-save">Save Details</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BillingForm;
