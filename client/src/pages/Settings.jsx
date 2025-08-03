import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Settings() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const token = localStorage.getItem('token')
  const localUser = JSON.parse(localStorage.getItem('user'))

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`http://localhost:5011/api/user/${localUser.email}`)
        const data = res.data

        setUser({
          name: data.name || '',
          email: data.email || '',
          phone: data.phone || '',
          address: {
            line1: data.address?.line1 || '',
            line2: data.address?.line2 || '',
            district: data.address?.district || '',
            state: data.address?.state || '',
            country: data.address?.country || '',
            pincode: data.address?.pincode || '',
          },
        })
      } catch (err) {
        alert('❌ Failed to fetch user info')
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [localUser.email])

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name in user.address) {
      setUser({
        ...user,
        address: {
          ...user.address,
          [name]: value,
        },
      })
    } else {
      setUser({
        ...user,
        [name]: value,
      })
    }
  }

  const handleSubmit = async () => {
    try {
      await axios.patch('http://localhost:5011/api/user/update', user, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      alert('✅ Profile updated successfully!')
      navigate('/')
    } catch (err) {
      alert(err.response?.data || '❌ Failed to update')
    }
  }

  if (loading) {
    return <div className="text-center mt-10 text-[#473423] font-[Satoshi]">Loading...</div>
  }

  if (!user) {
    return <div className="text-center mt-10 text-[#473423] font-[Satoshi]">User not found</div>
  }

  return (
    <div className="min-h-screen bg-[#F6F3EC] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg">
        <h1 className="text-[#473423] font-[Inknut_Antiqua] text-2xl font-bold mb-8 text-center">User Profile</h1>

        {/* Email (Non-editable) */}
        <div className="mb-4">
          <label className="text-[#473423] font-[Satoshi] text-sm mb-1 block">Email</label>
          <input
            type="text"
            name="email"
            value={user.email}
            disabled
            className="w-full bg-transparent border-b border-[#473423] text-[#473423] font-[Satoshi] text-sm py-2 opacity-60 cursor-not-allowed"
          />
        </div>

        {/* Editable Fields */}
        {[
          { name: 'name', label: 'Name' },
          { name: 'phone', label: 'Phone Number' },
          { name: 'line1', label: 'Address Line 1' },
          { name: 'line2', label: 'Address Line 2' },
          { name: 'district', label: 'District' },
          { name: 'state', label: 'State' },
          { name: 'country', label: 'Country' },
          { name: 'pincode', label: 'Pincode' },
        ].map(({ name, label }) => (
          <div key={name} className="mb-4">
            <label className="text-[#473423] font-[Satoshi] text-sm mb-1 block">{label}</label>
            <input
              type="text"
              name={name}
              value={name in user ? user[name] : user.address[name] || ''}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-[#473423] text-[#473423] font-[Satoshi] text-sm py-2 focus:outline-none"
            />
          </div>
        ))}

        <button
          onClick={handleSubmit}
          className="w-full h-10 mt-4 bg-[#E2DCCA] text-[#473423] font-[Satoshi] text-sm rounded-[10px] transition-all"
        >
          Save Changes
        </button>
      </div>
    </div>
  )
}
