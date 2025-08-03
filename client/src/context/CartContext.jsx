import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
import perfumeData from '../data/perfumes.json'
import blackVanilla from '../assets/ProductPage/blackvanilla.png'

const CartContext = createContext()

const perfumeImages = {
  p001: { '10ml': blackVanilla, '30ml': blackVanilla },
  p002: { '10ml': blackVanilla, '30ml': blackVanilla },
  p003: { '10ml': blackVanilla, '30ml': blackVanilla },
  p004: { '10ml': blackVanilla, '30ml': blackVanilla },
}

const getPerfumeDetails = (id, size) => {
  const perfume = perfumeData.find((p) => p.id === id)
  const price = perfume?.prices[size] || 0
  const name = perfume?.name || 'Unknown'
  const image = perfumeImages[id]?.[size] || ''
  return { name, price, image }
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5011'

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([])
  const [userEmail, setUserEmail] = useState(null)
  const [deliveryCharge, setDeliveryCharge] = useState(0)

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'))
    const userState = storedUser?.address?.state?.toLowerCase() || ''

    if (userState === 'karnataka') {
      setDeliveryCharge(50)
    } else if (userState) {
      setDeliveryCharge(100)
    }
  }, [])

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'))
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'

    if (storedUser?.email && isLoggedIn) {
      setUserEmail(storedUser.email)

      axios.get(`${API_BASE_URL}/api/cart/${storedUser.email}`)
        .then((res) => {
          const backendCart = res.data || []
          const enriched = backendCart.map((item) => {
            const details = getPerfumeDetails(item.perfumeId, item.size)
            return {
              id: item.perfumeId,
              size: item.size,
              quantity: item.quantity,
              ...details,
            }
          })
          setCartItems(enriched)
        })
        .catch((err) => console.error('❌ Error fetching cart:', err))
    }
  }, [])

  useEffect(() => {
    const handleStorageChange = () => {
      const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
      const storedUser = JSON.parse(localStorage.getItem('user'))

      if (!isLoggedIn || !storedUser?.email) {
        setUserEmail(null)
        setCartItems([])
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const addToCart = async (product) => {
    const exists = cartItems.find(
      (item) => item.id === product.id && item.size === product.size
    )

    let updatedCart
    if (exists) {
      updatedCart = cartItems.map((item) =>
        item.id === product.id && item.size === product.size
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    } else {
      updatedCart = [...cartItems, { ...product, quantity: 1 }]
    }

    setCartItems(updatedCart)
    await syncCartWithBackend(updatedCart)
  }

  const updateQuantity = async (id, size, delta) => {
    const updated = cartItems
      .map((item) =>
        item.id === id && item.size === size
          ? { ...item, quantity: item.quantity + delta }
          : item
      )
      .filter((item) => item.quantity > 0)

    setCartItems(updated)
    await syncCartWithBackend(updated)
  }

  const clearCart = async () => {
    setCartItems([])

    if (userEmail) {
      try {
        await axios.delete(`${API_BASE_URL}/api/cart/${userEmail}`)
      } catch (err) {
        console.error('❌ Failed to clear cart:', err)
      }
    }
  }

  const syncCartWithBackend = async (updatedCart) => {
    if (!userEmail) return

    try {
      await axios.post(`${API_BASE_URL}/api/cart/${userEmail}`, {
        cartItems: updatedCart.map((item) => ({
          perfumeId: item.id,
          size: item.size,
          quantity: item.quantity,
        })),
      })
    } catch (err) {
      console.error('❌ Failed to sync cart:', err)
    }
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        clearCart,
        deliveryCharge,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
