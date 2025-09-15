import React, { useEffect } from 'react';
import './SuccessNotification.css';

const SuccessNotification = ({ message, onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className="success-notification">
      <div className="success-icon">✓</div>
      <span className="success-message">{message}</span>
      <button onClick={onClose} className="close-btn">×</button>
    </div>
  );
};

export default SuccessNotification;
