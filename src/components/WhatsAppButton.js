import React, { useState } from 'react';

const WhatsAppButton = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  // Replace with your actual WhatsApp business number
  const whatsappNumber = process.env.REACT_APP_WHATSAPP_NUMBER || '8489032032';
  const message = encodeURIComponent('Hi! I need help with LOT Platform.');
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-16 right-0 bg-white shadow-lg rounded-lg p-3 mb-2 whitespace-nowrap animate-fade-in">
          <p className="text-sm text-secondary font-semibold">Need help? Chat with us!</p>
          <div className="absolute bottom-0 right-6 transform translate-y-1/2 rotate-45 w-3 h-3 bg-white shadow-lg"></div>
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href={whatsappURL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white">
          <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.502 1.14 6.742 3.072 9.37L1.062 31.004l5.898-1.95c2.52 1.736 5.572 2.75 8.862 2.75h.008c8.822 0 16.004-7.18 16.004-16.008C31.834 7.172 24.826 0 16.004 0zm9.53 22.606c-.4 1.128-2.348 2.156-3.278 2.244-.876.08-1.98.114-3.196-.2-1.216-.314-2.776-.914-4.77-2.514-3.73-3-6.15-6.734-6.336-7.048-.184-.314-1.548-2.06-1.548-3.928 0-1.868.98-2.786 1.328-3.168.348-.382.76-.478.1.014-.478 1.328-.478h.048c.372 0 .624.018.898.688.326.796 1.116 2.726 1.212 2.924.096.198.16.43.032.688-.128.258-.192.418-.382.646-.19.228-.4.51-.572.684-.19.192-.388.4-.166.786.222.386.986 1.628 2.118 2.636 1.454 1.296 2.68 1.698 3.06 1.888.382.19.604.16.826-.096.222-.258.952-1.11 1.206-1.492.254-.382.508-.318.854-.19.348.128 2.202 1.038 2.578 1.228.376.19.628.286.72.446.094.16.094.914-.306 2.042z" />
        </svg>
      </a>
    </div>
  );
};

export default WhatsAppButton;