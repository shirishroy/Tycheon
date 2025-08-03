import React from 'react'
import { useNavigate } from 'react-router-dom'

import NoirImg from '../assets/Mood/Noir.png'
import MuseImg from '../assets/Mood/Muse.png'
import DriftImg from '../assets/Mood/Drift.png'
import PoiseImg from '../assets/Mood/Poise.png'

import FavLeft from '../assets/HomePage/FavLeft.png'
import FavRight from '../assets/HomePage/FavRight.png'

const moods = [
  {
    name: 'Noir',
    image: NoirImg,
    id: 'p002',
    description: 'Mystery, Depth.\n& Confidence',
  },
  {
    name: 'Muse',
    image: MuseImg,
    id: 'p004',
    description: 'Blooming, \n& Soft .',
  },
  {
    name: 'Drift',
    image: DriftImg,
    id: 'p003',
    description: 'Cool, Crisp, & Oceanic.',
  },
  {
    name: 'Poise',
    image: PoiseImg,
    id: 'p001',
    description: 'Balanced  \n& Timeless.',
  },
]

export default function Mood() {
  const navigate = useNavigate()

  return (
    <div className="bg-[#F6F3EC] min-h-screen px-6 py-23">
      {/* Top Heading */}
      <h2
        className="text-[24px] leading-[30px] text-center text-[#473423]"
        style={{ fontFamily: 'Inknut Antiqua', fontWeight: 500 }}
      >
        Parfum d’Émotion
      </h2>

      {/* Subheading */}
      <p
        className="mt-3 text-[14px] leading-[24px] text-center text-[#473423]"
        style={{ fontFamily: 'Satoshi', fontWeight: 500 }}
      >
        Scents that mirror how you feel
      </p>

      {/* Mood Cards */}
      <div className="mt-8 grid grid-cols-4 gap-4 justify-items-center">
        {moods.map((mood) => (
          <div
            key={mood.name}
            className="flex flex-col items-center cursor-pointer"
            onClick={() => navigate(`/product/${mood.id}`)}
          >
            <img
              src={mood.image}
              alt={mood.name}
              className="w-[79px] h-[220px] object-cover"
            />
            <p
              className="mt-2 text-[12px] text-[#473423] text-center"
              style={{ fontFamily: 'Inknut Antiqua', fontWeight: 300 }}
            >
              {mood.name}
            </p>
            <p
              className="mt-1 text-[12px] text-[#000000] whitespace-pre-line text-center"
              style={{ fontFamily: 'Satoshi', fontWeight: 300, lineHeight: '16px' }}
            >
              {mood.description}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom Quote Section */}
      <div className="flex flex-col items-center w-full relative mt-16">
        <div className="flex items-center justify-center w-full relative">
          <img
            src={FavLeft}
            alt="Left Bracket"
            className="absolute left-0 w-[30px] h-[150px] object-contain"
          />
          <div className="flex flex-col items-center px-10 text-center">
            <h2 className="font-['Inknut_Antiqua'] font-bold text-[16px] leading-[16px] text-[#473423]">
              Fragrance is personal
            </h2>
            <p className="font-['Satoshi'] font-medium text-[14.6px] leading-[24px] max-w-[600px] mt-2 text-[#473423]">
              It’s how you express a part of yourself without saying a word. In this section, we invite you to choose by feeling rather than formula. Each visual, the pattern, color, and texture — is crafted 
              to evoke a mood.
            </p>
          </div>
          <img
            src={FavRight}
            alt="Right Bracket"
            className="absolute right-0 w-[30px] h-[150px] object-contain"
          />
        </div>
      </div>
    </div>
  )
}
