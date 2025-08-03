import { useNavigate } from 'react-router-dom'
import leftImg from '../assets/HomePage/CollectionHeading_left.png'
import rightImg from '../assets/HomePage/CollectionHeading_right.png'
import Royalty from '../assets/perfumes/Royalty.png'
import Passion from '../assets/perfumes/Passion.png'
import BluArum from "../assets/perfumes/BluArum.png"
import BlackVanile from "../assets/perfumes/BlackVanile.png"

const perfumes = [
  {
    id: 'p001',
    image: BlackVanile,
    name: 'Black Vannile',
    notes: 'Floral, Musky',
    description: 'Black Vanilla is not just a scent. It’s a statement. Bold, smooth, and magnetic — made for those who don’t follow trends, they create them.',
  },
  {
    id: 'p002',
    image: Royalty,
    name: 'Royalty',
    notes: 'Oud, Warm Spicy, Smoky',
    description: 'Royalty is a scent born from power, elegance, and mystery — crafted for those who don’t just arrive, they make an entrance.',
  },
  {
    id: 'p003',
    image: BluArum,
    name: 'Blu Aurum',
    notes: 'Citrus, Fresh Spicy.',
    description: `A splash of bergamot adds a citrusy sparkle that feels like confidence in a bottle.`,
  },
  {
    id: 'p004',
    image: Passion,
    name: 'Passion',
    notes: 'Fruity, Floral',
    description: 'Bright, juicy, and irresistibly playful — Passion is the fragrance that turns heads and lifts hearts',
  },
]

export default function HorizontalCollection() {
  const navigate = useNavigate()

  const goToProduct = (id) => {
    navigate(`/product/${id}`)
  }

  return (
    <div className="bg-[#F6F3EC] w-full py-14 mt-[-140px] sm:mt-[-180px] md:mt-[-200px] lg:mt-[-240px] xl:mt-[-280px]">
      
      {/* Section Heading */}
      <div className="flex items-center justify-center mb-3 gap-4 w-full px-0">
        <img src={leftImg} alt="Left Deco" className="w-[34px] h-[16px]" />
        <h2
          className="text-center text-[16px] leading-[16px] font-bold"
          style={{ fontFamily: 'Inknut Antiqua' }}
        >
          Winter Whispers Collection
        </h2>
        <img src={rightImg} alt="Right Deco" className="w-[34px] h-[16px]" />
      </div>

      {/* ✅ Tycheon Flagship Perfumes Subheading */}
      <p
        className="text-center text-[14px] leading-[16px] font-normal text-[#473423] mb-6"
        style={{
          fontFamily: 'Satoshi',
          fontWeight: 400,
          fontStyle: 'normal',
          letterSpacing: '0%',
        }}
      >
        Tycheon Flagship perfumes
      </p>

      {/* Scrollable Perfume Cards */}
      <div className="relative">
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-6 px-5 w-fit">
            {perfumes.map((perfume) => (
              <button
                key={perfume.id}
                onClick={() => goToProduct(perfume.id)}
                className="flex flex-col items-center min-w-[195px] max-w-[195px] flex-shrink-0 focus:outline-none"
              >
                {/* Image Card */}
                <div className="w-[199px] h-[143px] rounded-[8px] overflow-hidden">
                  <img
                    src={perfume.image}
                    alt={perfume.name}
                    className="block w-full h-full object-cover"
                  />
                </div>

                {/* Perfume Name */}
                <p
                  className="mt-3 text-[16px] leading-[16px] font-bold text-center px-2"
                  style={{
                    fontFamily: 'Inknut Antiqua',
                    backgroundColor: '#F6F3EC',
                    color: '#473423',
                  }}
                >
                  {perfume.name}
                </p>

                {/* Notes */}
                <p
                  className="mt-2 text-[12px] leading-[16px] font-bold text-center px-2"
                  style={{ fontFamily: 'Satoshi' }}
                >
                  {perfume.notes}
                </p>

                {/* Description */}
                <p
                  className="mt-1 text-[12px] leading-[16px] font-normal text-center text-gray-700 px-2"
                  style={{ fontFamily: 'Satoshi' }}
                >
                  {perfume.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
