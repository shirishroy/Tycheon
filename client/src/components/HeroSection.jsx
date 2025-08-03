import { useNavigate } from 'react-router-dom'
import heroSectionImg from '../assets/HomePage/heroSectionImg.png'
import perfumes from '../data/perfumes.json' // ✅ Import your perfume data

export default function HeroSection() {
  const navigate = useNavigate()
  const firstPerfume = perfumes[0]

  return (
    <div className="w-full"> {/* ✅ changed from fixed to static */}
      <div className="relative w-full h-[80vh]">
        <img
          src={heroSectionImg}
          alt="Hero Background"
          className="w-full h-full object-cover object-center"
        />

        <div className="absolute bottom-[15%] left-1/2 transform -translate-x-1/2">
          <button
            onClick={() => navigate(`/product/${firstPerfume.id}`)}
            className="rounded-[26.5px] bg-[#F6F3EC] text-center px-2.5 py-1.5 cursor-pointer 
                       hover:bg-[#E8E3D7] transition-colors duration-[100ms] ease-in"
            style={{
              fontFamily: '"Inknut Antiqua", serif',
              fontWeight: 500,
              fontSize: '17px',
              lineHeight: '22.99px',
              width: 'auto',
              height: '39px',
              opacity: 1,
            }}
          >
            Shop the scent
          </button>
        </div>
      </div>
    </div>
  )
}
