import React from 'react';

const ShippingPolicy = () => {
  return (
    <div className="px-6 py-20 md:px-20 text-center mb-[29vh]">
      <h1
        className="text-[24px] leading-[31.02px] font-medium"
        style={{ fontFamily: 'Inknut Antiqua' }}
      >
        Return and Replacement Policy
      </h1>
      <p
        className="mt-4 text-[14px] leading-[24px] font-medium text-gray-700"
        style={{ fontFamily: 'Satoshi' }}
      >
       We do not offer returns. However, replacements are available only in case of defective or damaged products. To request a replacement, please contact our team within 48 hours of delivery with photo or video evidence. Replacements will be processed after verification by our team.
      </p>
    </div>
  );
};

export default ShippingPolicy;
