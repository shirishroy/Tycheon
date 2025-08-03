import React from 'react';

const ShippingPolicy = () => {
  return (
    <div className="px-6 py-20 md:px-20 text-center mb-[27vh]">
      <h1
        className="text-[24px] leading-[31.02px] font-medium"
        style={{ fontFamily: 'Inknut Antiqua' }}
      >
        About Payments
      </h1>
      <p
        className="mt-4 text-[14px] leading-[24px] font-medium text-gray-700"
        style={{ fontFamily: 'Satoshi' }}
      >
We accept all the payments only from the QR code shown after the checkout. We also send a confirmation mail to the customers within 24 hours of the payment.
      </p>
    </div>
  );
};

export default ShippingPolicy;
