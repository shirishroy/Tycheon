import React from 'react'
import { useNavigate } from 'react-router-dom'
import perfumeData from '../data/perfumes.json'

import blackVanilla from '../assets/ProductPage/blackvanilla.png'
import Royalty30ml from '../assets/ProductPage/Royal30ml.png'
import BluArum30ml from '../assets/ProductPage/BluArum30ml.png'
import Passion30ml from '../assets/ProductPage/Passion30ml.png'

import CardsUp from '../assets/HomePage/CardsUp.png'
import CardsDown from '../assets/HomePage/CardsDown.png'

const perfumeImages = {
  p001: blackVanilla,
  p002: Royalty30ml,
  p003: BluArum30ml,
  p004: Passion30ml
}

export default function ExploreAll() {
  const navigate = useNavigate()

  return (
    <div className="bg-[#F6F3EC] min-h-screen px-6 py-19 relative">
      {/* Heading */}
      <h2
        className="text-[24px] leading-[30px] text-center text-[#473423]"
        style={{ fontFamily: 'Inknut Antiqua', fontWeight: 500 }}
      >
        All Our Products
      </h2>

      {/* Subheading */}
      <p
        className="mt-3 text-[14px] leading-[24px] text-center text-[#473423] max-w-sm mx-auto"
        style={{ fontFamily: 'Satoshi', fontWeight: 500 }}
      >
        From Bold to Subtle, Find the Fragrance,<br />
        that Speaks to You.
      </p>

      {/* ⬆️ Decorative Top Image */}
      <div className="flex justify-center mt-7 mb-10">
        <img
          src={CardsUp}
          alt="CardsUp"
          style={{
            width: '142.16px',
            height: '19.99px',
            opacity: 1,
            transform: 'rotate(0deg)'
          }}
        />
      </div>

      {/* Grid of Cards */}
      <div className="mt-4 grid grid-cols-2 gap-6 justify-items-center">
        {perfumeData.map((perfume) => (
          <div
            key={perfume.id}
            className="w-[175px] h-[250px] bg-[#E8E4DA] shadow-md rounded-md relative flex flex-col items-center justify-between py-4 px-3 cursor-pointer"
            onClick={() => navigate(`/product/${perfume.id}`)}
          >
            {/* Price */}
            <div
              className="absolute top-2 left-2 text-[10px] leading-[8px] text-[#473423]"
              style={{ fontFamily: 'Satoshi', fontWeight: 500 }}
            >
              ₹{perfume.prices['30ml']}
            </div>

            {/* Size */}
            <div
              className="absolute top-2 right-2 text-[10px] leading-[8px] text-[#473423]"
              style={{ fontFamily: 'Satoshi', fontWeight: 500 }}
            >
              30ml
            </div>

            {/* Image */}
            <img
              src={perfumeImages[perfume.id]}
              alt={perfume.name}
              className="w-[120px] h-[2000px] object-contain"
            />

            {/* Name */}
            <div
              className="text-[12px] text-center leading-[8px] text-[#473423] mt-2"
              style={{ fontFamily: 'Inknut Antiqua', fontWeight: 300 }}
            >
              {perfume.name}
            </div>
          </div>
        ))}
      </div>

      {/* ⬇️ Decorative Bottom Image */}
      <div className="flex justify-center mt-10 mb-8">
        <img
          src={CardsDown}
          alt="CardsDown"
          style={{
            width: '142.16px',
            height: '19.99px',
            opacity: 1,
            transform: 'rotate(0deg)'
          }}
        />
      </div>
    </div>
  )
}
