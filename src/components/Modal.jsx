import React from 'react';
import '../styles/modal.css'; 

const Modal = ({ isModelOpen, setIsModelOpen, children }) => {
    if (!isModelOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="modal-close-btn" onClick={() => setIsModelOpen(false)}>&times;</button>
                {children}
            </div>
        </div>
    );
};

export default Modal;
