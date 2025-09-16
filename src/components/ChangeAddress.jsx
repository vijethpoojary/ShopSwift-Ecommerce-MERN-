import React from 'react';
import '../styles/changeAddress.css'; 

const ChangeAddress = () => {
    return (
        <div className="change-address-container">
            <input type="text" placeholder="Enter new Address" className="address-input" />
            <div className="button-container">
                <button className="cancel-btn">Cancel</button>
                <button className="save-btn">Save Address</button>
            </div>
        </div>
    );
};

export default ChangeAddress;
