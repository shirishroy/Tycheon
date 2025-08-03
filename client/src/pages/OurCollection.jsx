import React from 'react'
import CardUp from '../assets/HomePage/CardsUp.png'
import Collection from '../assets/OurCollection/Collection.png'

export default function OurCollection() {
  return (
    <div className="bg-[#F6F3EC] min-h-screen flex flex-col items-center px-6 py-22">
      {/* Heading */}
      <h2
        className="text-[24px] leading-[31.02px] text-center text-[#473423]"
        style={{ fontFamily: 'Inknut Antiqua', fontWeight: 500 }}
      >
        Our Collections
      </h2>

      {/* Subheading */}
      <p
        className="mt-3 text-center text-[14px] leading-[24px] text-[#473423] max-w-sm"
        style={{ fontFamily: 'Satoshi', fontWeight: 500 }}
      >
        From Bold to Subtle,<br />
        Find the Fragrance That Speaks to You.
      </p>

      {/* Decorative line image */}
      <div className="mt-6 mb-8">
        <img
          src={CardUp}
          alt="Decorative Divider"
          className="w-[142px] h-[14px]"
        />
      </div>

      {/* Main Collection Image */}
      <div className="w-[364px] h-[250px]">
        <img
          src={Collection}
          alt="Collection"
          className="w-full h-full object-cover rounded-md"
        />
      </div>
    </div>
  )
}
