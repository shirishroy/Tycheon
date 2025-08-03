import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import perfumeData from '../data/perfumes.json'
import Navbar from '../components/Navbar'
import StarRating from '../assets/ProductPage/reviews.svg'
import { useCart } from '../context/CartContext'

// Toastify
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Imported perfume images
import blackVanilla from '../assets/ProductPage/blackvanilla.png'
import blackVaniala10 from '../assets/ProductPage/Black10ml.png'
import BluArum10ml from '../assets/ProductPage/BluArum10ml.png'
import BluArum30ml from '../assets/ProductPage/BluArum30ml.png'
import Passion10ml from '../assets/ProductPage/Passion10ml.png'
import Passion30ml from '../assets/ProductPage/Passion30ml.png'
import Royal10ml from '../assets/ProductPage/Royal10ml.png'
import Royal30ml from '../assets/ProductPage/Royal30ml.png'

// Mapping for local images
const perfumeImages = {
  p001: { '10ml': blackVaniala10, '30ml': blackVanilla },
  p002: { '10ml': Royal10ml, '30ml': Royal30ml },
  p003: { '10ml': BluArum10ml, '30ml': BluArum30ml },
  p004: { '10ml': Passion10ml, '30ml': Passion30ml }
}

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const perfume = perfumeData.find((p) => p.id === id)
  const { addToCart } = useCart()
  const [selectedSize, setSelectedSize] = useState('30ml')
  const [activeTab, setActiveTab] = useState('Description')

  if (!perfume) {
    return (
      <div className="bg-[#F6F3EC] w-full h-full min-h-screen font-[Satoshi] px-6 pb-16">
        <Navbar />
        <div className="mt-32 text-center text-[#473423] text-xl font-bold">
          Perfume Not Found
        </div>
      </div>
    )
  }

  const price = perfume.prices[selectedSize]
  const image = perfumeImages[perfume.id][selectedSize]

  const handleAddToBag = () => {
    const user = JSON.parse(localStorage.getItem('user'))
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'

    if (!user || !isLoggedIn) {
      navigate('/login')
      return
    }

    const productToAdd = {
      id: perfume.id,
      name: perfume.name,
      size: selectedSize,
      price,
      imageKey: `${perfume.id}-${selectedSize}`,
    }

    addToCart(productToAdd)

    toast.success('👜 Added to Bag successfully!', {
      position: 'top-center',
      autoClose: 2000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: false,
      className: 'custom-toast',
      bodyClassName: 'custom-toast-body',
    })
    
  }

  return (
    <div className="bg-[#F6F3EC] min-h-screen font-[Satoshi] px-6 pb-16">
      <Navbar />

      {/* Perfume Image */}
      <div className="mt-20 flex justify-center">
        <img
          src={image}
          alt={perfume.name}
          className="max-h-[420px] w-auto object-contain drop-shadow-[4px_0px_35px_rgba(24,21,21,0.15)]"
        />
      </div>

      {/* Perfume Name */}
      <h2 className="mt-6 text-center font-[Inknut_Antiqua] font-medium text-[25px] text-[#473423] leading-[31px]">
        {perfume.name}
      </h2>

      {/* Star Rating */}
      <div className="mt-2 flex justify-center">
        <img src={StarRating} alt="Reviews" className="w-[57px] h-[10px]" />
      </div>

      {/* Size Selector */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <p className="text-[#473423] text-[15px] font-thin">Available in</p>
        {['10ml', '30ml'].map((size) => (
          <button
            key={size}
            className={`w-[49px] h-[29px] rounded-[5px] border border-black shadow-md text-[17px] font-medium ${
              selectedSize === size ? 'bg-[#E0D8C4]' : ''
            }`}
            onClick={() => setSelectedSize(size)}
          >
            {size}
          </button>
        ))}
      </div>

      {/* Price and Add to Bag */}
      <div className="mt-6 flex justify-center items-center gap-4">
        <p className="text-[#473423] text-[15px] font-thin">Price</p>
        <p className="text-[#473423] text-[18.75px] font-medium leading-[40.71px]">
          ₹{price}
        </p>
        <button
          onClick={handleAddToBag}
          className="w-[99px] h-[29px] rounded-[5.25px] border border-black shadow-md text-[#473423] text-[17.75px] font-medium"
        >
          Add to Bag
        </button>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex justify-around font-satoshi">
        {['Description', 'Olfactory Notes'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 text-[15px] ${
              activeTab === tab
                ? 'text-[#473423] border-b-2 border-[#473423]'
                : 'text-gray-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="font-satoshi mt-4 text-[#473423] text-[15px] font-medium leading-[26px] text-justify px-3">
        {activeTab === 'Description' && (
          <>
            <h3 className="text-[17px] font-semibold mt-4 mb-1">Fragrance</h3>
            <ul className="list-disc ml-5 mb-4">
              <li>{perfume.fragranceTagline}</li>
            </ul>

            <p className="mb-6 whitespace-pre-line">{perfume.description}</p>

            <h3 className="text-[17px] font-semibold mt-4 mb-2">Why You’ll Love It</h3>
            <ul className="list-disc ml-5">
              {perfume.reasonsToLove.map((point, idx) => (
                <li key={idx} className="mb-1">{point}</li>
              ))}
            </ul>
          </>
        )}

        {activeTab === 'Olfactory Notes' && (
          <>
            <h3 className="text-[17px] font-semibold mt-4 mb-2">Top Notes</h3>
            <ul className="list-disc ml-5">
              {perfume.olfactoryNotes.top.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>

            <h3 className="text-[17px] font-semibold mt-4 mb-2">Heart (Middle) Notes</h3>
            <ul className="list-disc ml-5">
              {perfume.olfactoryNotes.middle.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>

            <h3 className="text-[17px] font-semibold mt-4 mb-2">Base Notes</h3>
            <ul className="list-disc ml-5">
              {perfume.olfactoryNotes.base.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}
