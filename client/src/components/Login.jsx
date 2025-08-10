import { useState, useContext, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function LoginSignup() {
  const [isLogin, setIsLogin] = useState(true);
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const otpRefs = useRef([]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    line1: '',
    line2: '',
    district: '',
    state: '',
    country: '',
    pincode: '',
  });

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  // Load API base URL from .env
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const isValidEmail = (email) =>
    typeof email === 'string' &&
    email.includes('@') &&
    email.endsWith('.com');

  const isValidPhone = (phone) => /^[0-9]{10}$/.test(phone);

  const isSignupFormValid = () => {
    const { name, email, phone, line1, district, state, country, pincode } = formData;
    return (
      name &&
      isValidEmail(email) &&
      isValidPhone(phone) &&
      line1 &&
      district &&
      state &&
      country &&
      pincode
    );
  };

  const isLoginValid = () => isValidEmail(formData.email);

  const isOtpComplete = () => otpDigits.every((digit) => digit.length === 1);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOtpChange = (index, value) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otpDigits];
    newOtp[index] = value;
    setOtpDigits(newOtp);

    if (value && index < 5) otpRefs.current[index + 1].focus();
    if (!value && index > 0) otpRefs.current[index - 1].focus();
  };

  const handleRegister = async () => {
    try {
      const { name, email, phone, line1, line2, district, state, country, pincode } = formData;
      await axios.post(`${API_BASE_URL}/api/register`, {
        name,
        email,
        phone,
        address: { line1, line2, district, state, country, pincode },
      });
      toast.success('✅ Registered! Now login using OTP.', {
        className: 'custom-toast',
        bodyClassName: 'custom-toast-body',
      });
      setIsLogin(true);
    } catch (err) {
      toast.error(err.response?.data || '❌ Failed to register');
    }
  };

  const handleSendOtp = async () => {
    try {
      const { email } = formData;
      await axios.post(`${API_BASE_URL}/api/send-otp`, { email });
      setOtpSent(true);
      toast.success('✅ OTP sent to your email', {
        className: 'custom-toast',
        bodyClassName: 'custom-toast-body',
      });
    } catch (err) {
      toast.error(err.response?.data || '❌ Failed to send OTP');
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const otp = otpDigits.join('');
      const { email } = formData;
      const res = await axios.post(`${API_BASE_URL}/api/verify-otp`, { email, otp });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify({ email }));
      localStorage.setItem('isLoggedIn', 'true');
      login();
      toast.success('✅ Logged in successfully!', {
        className: 'custom-toast',
        bodyClassName: 'custom-toast-body',
      });
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data || '❌ Invalid OTP');
    }
  };

  const handleSubmit = () => {
    if (isLogin) {
      if (!otpSent) {
        handleSendOtp();
      } else {
        handleVerifyOtp();
      }
    } else {
      handleRegister();
    }
  };

  const buttonEnabled =
    isLogin
      ? otpSent
        ? isOtpComplete()
        : isLoginValid()
      : isSignupFormValid();

  return (
    <div className="min-h-screen bg-[#F6F3EC] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <h1 className="text-[#473423] font-['Inknut_Antiqua'] text-2xl font-bold mb-8 text-center">
          {isLogin ? 'Login' : 'Sign Up'}
        </h1>

        {isLogin ? (
          <>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-[#473423] placeholder-[#473423] text-[#473423] focus:outline-none font-[Satoshi] text-sm py-2 mb-6"
            />
            {otpSent && (
              <div className="flex justify-between gap-2 mb-6">
                {otpDigits.map((digit, i) => (
                  <input
                    key={i}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    ref={(el) => (otpRefs.current[i] = el)}
                    className="w-10 h-10 text-center bg-transparent border-b border-[#473423] text-[#473423] font-[Satoshi] text-sm"
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            {[
              { name: 'name', placeholder: 'Name' },
              { name: 'email', placeholder: 'Email' },
              { name: 'phone', placeholder: 'Phone Number' },
              { name: 'line1', placeholder: 'Address Line 1' },
              { name: 'line2', placeholder: 'Address Line 2' },
              { name: 'district', placeholder: 'District' },
              { name: 'state', placeholder: 'State' },
              { name: 'country', placeholder: 'Country' },
              { name: 'pincode', placeholder: 'Pincode' },
            ].map(({ name, placeholder }) => (
              <input
                key={name}
                type="text"
                name={name}
                placeholder={placeholder}
                value={formData[name]}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-[#473423] placeholder-[#473423] text-[#473423] focus:outline-none font-[Satoshi] text-sm py-2 mb-4"
              />
            ))}
          </>
        )}

        <button
          onClick={handleSubmit}
          disabled={!buttonEnabled}
          className={`w-full h-10 text-[#473423] font-[Satoshi] text-sm rounded-[10px] transition-all ${
            buttonEnabled ? 'bg-[#A5998B]' : 'bg-[#E2DCCA]'
          }`}
        >
          {isLogin ? (otpSent ? 'Login' : 'Get OTP') : 'Sign Up'}
        </button>

        <div className="text-center mt-6 font-[Satoshi] text-sm text-[#473423]">
          {isLogin ? (
            <>
              Don’t have an account?{' '}
              <span
                className="underline cursor-pointer"
                onClick={() => {
                  setIsLogin(false);
                  setOtpSent(false);
                  setOtpDigits(['', '', '', '', '', '']);
                }}
              >
                Sign Up
              </span>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <span
                className="underline cursor-pointer"
                onClick={() => {
                  setIsLogin(true);
                  setOtpSent(false);
                  setOtpDigits(['', '', '', '', '', '']);
                }}
              >
                Login
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
