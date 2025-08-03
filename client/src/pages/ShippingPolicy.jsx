import React from 'react';

const ShippingPolicy = () => {
  return (
    <div className="px-6 py-20 md:px-20 text-center mb-[29vh]">
      <h1
        className="text-[24px] leading-[31.02px] font-medium"
        style={{ fontFamily: 'Inknut Antiqua' }}
      >
        Shipping Policy
      </h1>
      <p
        className="mt-4 text-[14px] leading-[24px] font-medium text-gray-700"
        style={{ fontFamily: 'Satoshi' }}
      >
        We process and ship all orders within 24 hours of placement. Delivery charges are ₹80 across board.
      </p>
    </div>
  );
};

export default ShippingPolicy;
