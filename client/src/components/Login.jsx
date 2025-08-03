import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'


const LoginSignup = () => {
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState(1)
  const [timer, setTimer] = useState(0)
  const navigate = useNavigate()

  const handleRegister = async () => {
    try {
      await axios.post(`${API_BASE_URL}/api/register`, { email })
      toast.success('✅ Registered! Now login using OTP.', {
        className: 'custom-toast',
        bodyClassName: 'custom-toast-body',
      })
    } catch (err) {
      toast.error(err.response?.data || '❌ Failed to register', {
        className: 'custom-toast',
        bodyClassName: 'custom-toast-body',
      })
    }
  }

  const handleSendOtp = async () => {
    try {
      await axios.post(`${API_BASE_URL}/api/send-otp`, { email })
      toast.success('✅ OTP sent to your email', {
        className: 'custom-toast',
        bodyClassName: 'custom-toast-body',
      })
      setStep(2)
      startTimer()
    } catch (err) {
      toast.error(err.response?.data || '❌ Failed to send OTP', {
        className: 'custom-toast',
        bodyClassName: 'custom-toast-body',
      })
    }
  }

  const handleLogin = async () => {
    try {
      const res = await axios.post(`${API_BASE_URL}/api/verify-otp`, { email, otp })
      localStorage.setItem('user', JSON.stringify(res.data.user))
      toast.success('✅ Logged in successfully!', {
        className: 'custom-toast',
        bodyClassName: 'custom-toast-body',
      })
      navigate('/')
    } catch (err) {
      toast.error(err.response?.data || '❌ Invalid OTP', {
        className: 'custom-toast',
        bodyClassName: 'custom-toast-body',
      })
    }
  }

  const startTimer = () => {
    let time = 60
    setTimer(time)
    const interval = setInterval(() => {
      time -= 1
      setTimer(time)
      if (time <= 0) clearInterval(interval)
    }, 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md p-8 bg-[#f4f4f4] rounded-2xl shadow-xl">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          {step === 1 ? 'Register or Login' : 'Enter OTP'}
        </h2>

        {step === 1 ? (
          <>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#A5998B] mb-4"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              onClick={handleRegister}
              className="w-full bg-[#A5998B] text-white py-3 rounded-xl mb-3 hover:bg-[#998d81] transition"
            >
              Register
            </button>
            <button
              onClick={handleSendOtp}
              className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition"
            >
              Send OTP
            </button>
          </>
        ) : (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#A5998B] mb-4"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button
              onClick={handleLogin}
              className="w-full bg-[#A5998B] text-white py-3 rounded-xl hover:bg-[#998d81] transition"
            >
              Verify OTP & Login
            </button>
            {timer > 0 ? (
              <p className="mt-4 text-center text-[#A5998B] font-semibold">{timer} seconds left</p>
            ) : (
              <button
                onClick={handleSendOtp}
                className="mt-4 text-center text-blue-600 underline"
              >
                Resend OTP
              </button>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default LoginSignup
