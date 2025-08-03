import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import perfumeData from '../data/perfumes.json'
import { ArrowLeft } from 'lucide-react'
import blackVanilla from '../assets/ProductPage/blackvanilla.png'
import blackVaniala10 from '../assets/ProductPage/Black10ml.png'
import BluArum10ml from '../assets/ProductPage/BluArum10ml.png'
import BluArum30ml from '../assets/ProductPage/BluArum30ml.png'
import Passion10ml from '../assets/ProductPage/Passion10ml.png'
import Passion30ml from '../assets/ProductPage/Passion30ml.png'
import Royal10ml from '../assets/ProductPage/Royal10ml.png'
import Royal30ml from '../assets/ProductPage/Royal30ml.png'

const perfumeImages = {
  p001: { '10ml': blackVaniala10, '30ml': blackVanilla },
  p002: { '10ml': Royal10ml, '30ml': Royal30ml },
  p003: { '10ml': BluArum10ml, '30ml': BluArum30ml },
  p004: { '10ml': Passion10ml, '30ml': Passion30ml }
}

const SearchResult = () => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
  }

  const filteredPerfumes = perfumeData.filter((perfume) => {
    const lowerSearch = searchTerm.toLowerCase()

    // Flatten olfactory notes into one array
    const allNotes = [
      ...(perfume.olfactoryNotes?.top || []),
      ...(perfume.olfactoryNotes?.middle || []),
      ...(perfume.olfactoryNotes?.base || [])
    ].join(' ').toLowerCase()

    return (
      perfume.name.toLowerCase().includes(lowerSearch) ||
      perfume.description.toLowerCase().includes(lowerSearch) ||
      allNotes.includes(lowerSearch)
    )
  })

  const handleCardClick = (id) => {
    navigate(`/product/${id}`)
  }

  return (
    <div className="min-h-screen bg-[#F6F3EC] flex flex-col mt-[68px] ">
      {/* Search Bar */}
      <div className="flex items-center px-4 py-3 ">
        <ArrowLeft
          className="mr-3 cursor-pointer"
          onClick={() => navigate('/')}
        />
        <input
          type="text"
          placeholder="Search perfumes..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="flex-1 bg-white px-4 py-2 rounded-full text-sm outline-none"
        />
      </div>

      {/* Results */}
      <div className="flex flex-col gap-4 p-4 overflow-y-auto">
  {filteredPerfumes.length === 0 && (
    <p className="text-gray-500 text-center">No perfumes found.</p>
  )}

  {filteredPerfumes.map((perfume) => {
    const image = perfumeImages[perfume.id]?.['30ml'] // use 30ml as default
    const price = perfume.prices['30ml']

    return (
      <div
        key={perfume.id}
        onClick={() => handleCardClick(perfume.id)}
        className="flex items-center border   bg-white  border-gray-200 rounded-lg shadow-md p-3 gap-4 cursor-pointer hover:bg-[#F6F3EC]"
      >
        <img
          src={image}
          alt={perfume.name}
          className="w-[90px] h-[90px] object-contain rounded-md"
        />
        <div className="flex flex-col">
          <h2 className="font-[Inknut_Antiqua] text-[#473423] text-[17px] leading-tight">
            {perfume.name}
          </h2>
          <p className="text-[#473423] text-[13px] font-satoshi mt-1 line-clamp-2">
            {perfume.description}
          </p>
          <p className="text-[#473423] text-[15px] font-semibold mt-2">
            ₹{price}
          </p>
        </div>
      </div>
    )
  })}
</div>


      {/* View All Products */}
      <div className="mt-3 px-4 pb-4">
        <button
          onClick={() => navigate('/explore')}
          className="w-full border-[#C8BBA3] text-[#473423] py-2 rounded-full text-sm font-semibold"
        >
          View All Products
        </button>
      </div>
    </div>
  )
}

export default SearchResult
