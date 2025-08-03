import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useState } from 'react'

import CardsUp from '../assets/HomePage/CardsUp.png'
import blackVanilla from '../assets/ProductPage/blackvanilla.png'
import blackVaniala10 from '../assets/ProductPage/Black10ml.png'
import BluArum10ml from '../assets/ProductPage/BluArum10ml.png'
import BluArum30ml from '../assets/ProductPage/BluArum30ml.png'
import Passion10ml from '../assets/ProductPage/Passion10ml.png'
import Passion30ml from '../assets/ProductPage/Passion30ml.png'
import Royal10ml from '../assets/ProductPage/Royal10ml.png'
import Royal30ml from '../assets/ProductPage/Royal30ml.png'

const imageMap = {
  'p001-10ml': blackVaniala10,
  'p001-30ml': blackVanilla,
  'p002-10ml': Royal10ml,
  'p002-30ml': Royal30ml,
  'p003-10ml': BluArum10ml,
  'p003-30ml': BluArum30ml,
  'p004-10ml': Passion10ml,
  'p004-30ml': Passion30ml,
}

const validCoupons = {
  NIH15: 15,
  PNR15: 15,
  PRTV15: 15,
  KUSH10: 10,
  AKSH10: 10,
  'BACK2BUY': 10, // plus free delivery
}

export default function Cart() {
  const navigate = useNavigate()
  const { cartItems, updateQuantity } = useCart()

  const [coupon, setCoupon] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [error, setError] = useState('')

  const deliveryCharge = appliedCoupon === 'BACK2BUY' ? 0 : 80
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  )

  const discountPercent = appliedCoupon ? validCoupons[appliedCoupon] : 0
  const discountAmount = Math.round((subtotal * discountPercent) / 100)
  const finalTotal = subtotal - discountAmount + deliveryCharge

  const handleApplyCoupon = () => {
    const code = coupon.trim().toUpperCase()
    if (validCoupons[code]) {
      setAppliedCoupon(code)
      setError('')
    } else {
      setError('Invalid coupon code')
      setAppliedCoupon(null)
    }
  }

  return (
    <div className="bg-[#F6F3EC] min-h-screen px-6 pb-10 pt-17 font-[Satoshi]">
      <h2 className="text-[24px] text-[#473423] font-[Inknut_Antiqua] font-medium leading-[31px] text-center">
        Your Keeps
      </h2>

      <p className="mt-2 text-center text-[#473423] text-[14px] font-medium leading-[24px]">
        You’ll find all the items added to your Bag here
      </p>

      <div className="flex justify-center mt-4 mb-4">
        <img src={CardsUp} alt="Divider" className="w-[142px] h-[14px] object-contain" />
      </div>

      <div className="flex justify-center mb-6">
        <button
          onClick={() => navigate('/coupon')}
          className="text-[#473423] underline text-[14px] font-medium"
        >
          View Coupons & Offers
        </button>
      </div>

      {cartItems.length > 0 ? (
        <>
          <div className="flex flex-col gap-4">
            {cartItems.map((item, index) => (
              <div
                key={`${item.id}-${item.size}-${index}`}
                className="w-full min-h-[80px] bg-white shadow-sm border border-gray-200 rounded-lg px-4 py-2 flex justify-between items-center"
              >
                <div className="flex gap-3 items-center">
                  <img
                    src={imageMap[`${item.id}-${item.size}`]}
                    alt={item.name}
                    className="w-[32px] h-[60px] object-contain"
                  />
                  <div>
                    <p className="text-[14px] font-medium text-[#473423] leading-[24px] text-left">{item.name}</p>
                    <p className="text-[12px] text-[#473423] text-left">{item.size}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-[14px] font-normal text-[#473423] leading-[16px]">₹{item.price}</p>
                  <div className="mt-[9px] w-[106px] h-[24px] flex items-center justify-between border border-black rounded-[5.25px] shadow-sm px-2">
                    <button onClick={() => updateQuantity(item.id, item.size, -1)} className="text-[16px] font-bold">−</button>
                    <span className="text-[14px]">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.size, +1)} className="text-[16px] font-bold">+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Coupon Input */}
          <div className="mt-6">
            <label className="block mb-1 text-[#473423] text-[14px]">Apply Coupon</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Enter coupon code"
                className="flex-1 px-3 py-2 border border-gray-300 rounded"
              />
              <button
                onClick={handleApplyCoupon}
                className="bg-[#A5998B] text-[#fff] px-4 py-2 rounded text-sm"
              >
                Apply
              </button>
            </div>
            {error && <p className="text-red-500 mt-1 text-sm">{error}</p>}
            {appliedCoupon && (
              <p className="text-green-600 mt-1 text-sm">
                Coupon <strong>{appliedCoupon}</strong> applied! ({discountPercent}% off)
              </p>
            )}
          </div>

          {/* Price Breakdown */}
          <div className="mt-6 flex flex-col gap-2 px-2 text-[#473423]">
            <div className="flex justify-between">
              <p className="text-[16px] font-medium">Subtotal</p>
              <p className="text-[16px] font-medium">₹{subtotal}</p>
            </div>

            {appliedCoupon && (
              <div className="flex justify-between">
                <p className="text-[16px] font-medium">Discount ({discountPercent}%)</p>
                <p className="text-[16px] font-medium">− ₹{discountAmount}</p>
              </div>
            )}

            <div className="flex justify-between">
              <p className="text-[16px] font-medium">Delivery</p>
              <p className="text-[16px] font-medium">₹{deliveryCharge}</p>
            </div>

            <div className="flex justify-between border-t border-[#473423] pt-2 mt-2">
              <p className="text-[18px] font-bold">Total</p>
              <p className="text-[18px] font-bold">₹{finalTotal}</p>
            </div>
          </div>

          {/* Checkout Button */}
          <div className="mt-6 flex justify-center">
            <button
              className="w-[248px] h-[47px] rounded-[23.5px] bg-[#473423] text-white text-[24px] font-bold font-[Inknut_Antiqua] leading-[24px] transition-all duration-400 ease-out"
              onClick={() => navigate('/checkout')}
            >
              Checkout
            </button>
          </div>
        </>
      ) : (
        <div className="mt-10 text-center text-[#473423] text-[16px] font-medium">
          Your cart is empty
        </div>
      )}
    </div>
  )
}
