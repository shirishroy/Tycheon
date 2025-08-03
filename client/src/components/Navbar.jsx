import { useContext, Fragment, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

import { Disclosure } from '@headlessui/react'

import MenuBar from '../assets/HomePage/MenuBar.svg'
import CrossSign from '../assets/HomePage/CrossSign.svg'
import Logo from '../assets/HomePage/Logo.svg'
import Cart from '../assets/HomePage/Cart.svg'
import SearchIcon from '../assets/HomePage/SearchIcon.svg'
import RightArrow from '../assets/HomePage/RightArrow.svg'
import Logo2 from '../assets/HomePage/Logo2.png'
import LoginIcon from '../assets/HomePage/Login.svg'
import SettingsIcon from '../assets/HomePage/Setting.png'
import InstagramIcon from '../assets/HomePage/Instagram.svg'

const navigation = [
  { name: 'Shop by Mood', href: '/mood' },
  { name: 'Shop by Collection', href: '/collections' },
  { name: 'Explore All', href: '/explore' },
  { name: 'Our Story', href: '/story' },
]

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5011'

export default function Navbar() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const { isLoggedIn, logout } = useContext(AuthContext)
  const { cartItems } = useCart()
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const toggleMenu = () => {
    if (isMobile) setMenuOpen(!menuOpen)
  }

  const handleLogout = async () => {
    const user = JSON.parse(localStorage.getItem('user'))
    if (user?.email) {
      try {
        await fetch(`${API_BASE_URL}/api/cart/clear`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: user.email }),
        })
      } catch (err) {
        console.error('❌ Failed to clear cart from backend:', err)
      }
    }
    localStorage.removeItem('token')
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('user')
    logout()
    window.location.reload()
  }

  return (
    <Disclosure as="nav" className="bg-white fixed top-0 left-0 w-full z-50 shadow">
      {() => (
        <Fragment>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative flex h-16 items-center justify-between">
              <div className="absolute inset-y-0 left-0 flex items-center gap-2 sm:hidden">
                <button onClick={toggleMenu} className="p-2 text-gray-400 hover:bg-gray-200">
                  <img src={menuOpen ? CrossSign : MenuBar} alt="Menu" className="h-6 w-6" />
                </button>
                <img
                  src={SearchIcon}
                  alt="Search"
                  className="h-5 w-5 cursor-pointer"
                  onClick={() => navigate('/search')}
                />
              </div>

              <div className="flex flex-1 items-center justify-center sm:justify-start gap-4">
                <div className="flex items-center gap-4">
                  <img src={SearchIcon} alt="Search" className="h-5 w-5 hidden sm:block" />
                  <button onClick={() => navigate('/')}>
                    <img className="h-8 w-auto cursor-pointer" src={Logo} alt="Logo" />
                  </button>
                </div>
                <div className="hidden sm:block sm:ml-6">
                  <div className="flex space-x-4">
                    {navigation.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className="font-satoshi text-[16px] text-gray-500 hover:text-black px-3 py-2"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute inset-y-0 right-0 flex items-center pr-2">
                <div className="relative">
                  <button
                    onClick={() => navigate('/cart')}
                    className="p-1 text-gray-600 hover:text-black"
                  >
                    <img src={Cart} alt="Cart" className="h-6 w-6" />
                  </button>
                  {totalItems > 0 && (
                    <div className="absolute -top-2 -right-2 w-[21px] h-[21px] bg-white border border-black rounded-full flex items-center justify-center">
                      <span className="text-[12px] text-black font-semibold">{totalItems}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Slide Menu */}
          <div
            className={`fixed top-16 left-0 z-40 flex w-full h-[calc(100vh-4rem)] sm:hidden transform transition-all duration-[500ms] ease-[cubic-bezier(0.72,0,0.31,1)] ${
              menuOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <div className="w-[80vw] h-full bg-white flex flex-col">
              <div className="flex-[0.4] px-4 pt-6">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="flex justify-between items-center w-full text-[16px] text-gray-800 py-3"
                  >
                    {item.name}
                    <img src={RightArrow} alt="arrow" className="w-4 h-4 ml-2" />
                  </a>
                ))}
              </div>

              <div className="flex-[0.6] bg-[#A5998B] relative">
                <div className="absolute top-6 left-4 flex flex-col gap-4">
                  <button
                    className="flex items-center gap-2 text-black text-[14px]"
                    onClick={() => {
                      if (isLoggedIn) handleLogout()
                      else navigate('/login')
                    }}
                  >
                    <img src={LoginIcon} alt="Login" className="w-5 h-5" />
                    {isLoggedIn ? 'Logout' : 'Login'}
                  </button>

                  <button
                    className="flex items-center gap-2 text-black text-[14px]"
                    onClick={() => navigate('/settings')}
                  >
                    <img src={SettingsIcon} alt="Settings" className="w-5 h-5" />
                    Settings
                  </button>

                  <a
                    href="https://www.instagram.com/tycheonperfumes/?utm_source=qr&igsh=azdzaWlrNnlhbGFi#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-black text-[14px] hover:underline"
                  >
                    <img src={InstagramIcon} alt="Instagram" className="w-5 h-5" />
                    <span>Instagram</span>
                  </a>
                </div>

                <div className="flex h-full items-center justify-center">
                  <img src={Logo2} alt="Logo2" className="w-[182px] h-[238px]" />
                </div>
              </div>
            </div>

            <div
              className="w-[20vw] h-full backdrop-blur-sm bg-black/20"
              onClick={toggleMenu}
            />
          </div>
        </Fragment>
      )}
    </Disclosure>
  )
}
