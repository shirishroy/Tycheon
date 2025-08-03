import React from 'react';
import Logo2 from '../assets/HomePage/Logo2.png';
import InstagramIcon from '../assets/HomePage/Instagram.svg';

import { Link } from 'react-router-dom';


const Footer = () => {
  return (
    <footer className="bg-[#A5998B] w-full h-[409px] flex items-center px-6 md:px-20 relative z-48">
      {/* Left Content */}
      <div className="absolute left-6 md:left-20 flex flex-col gap-8 text-[#141912] font-[Satoshi]">
  <div className="flex flex-col gap-8 items-start">
    {/* More about us */}
    <div className="flex flex-col gap-2 items-start">
      <h3 className="text-[16px] font-bold leading-[16px] text-left">More about us</h3>
      <a href="/story" className="text-[16px] font-normal leading-[16px] block text-left">Our story</a>
      <a href="mailto:tycheonperfumes@gmail.com" className="text-[16px] font-normal leading-[16px] block text-left">Contact Us</a>

    </div>
    {/* Our Policies */}
    <div className="flex flex-col gap-2 items-start">
      <h3 className="text-[16px] font-bold leading-[16px] text-left">Our Policies</h3>
      <Link to="/shipping-policy" className="text-[16px] font-normal leading-[16px] block text-left">Shipping Policy</Link>
<Link to="/return-policy" className="text-[16px] font-normal leading-[16px] block text-left">Replacement Policy</Link>
<Link to="/payment-info" className="text-[16px] font-normal leading-[16px] block text-left">About Payments</Link>
    </div>
    {/* Follow us on */}
    <div className="flex flex-col gap-2 items-start">
      <h3 className="text-[16px] font-bold leading-[16px] text-left">Follow us on</h3>
      <a href="https://www.instagram.com/tycheonperfumes/?utm_source=qr&igsh=azdzaWlrNnlhbGFi#" target="_blank" className="flex items-center gap-2">
        <img src={InstagramIcon} alt="Instagram" className="w-[21.33px] h-[21.33px]" />
        <span className="text-[16px] font-normal leading-[16px]">Instagram</span>
      </a>
      {/* <a href="https://linkedin.com" target="_blank" className="flex items-center gap-2">
        <img src={LinkedInIcon} alt="LinkedIn" className="w-[21.33px] h-[21.33px]" />
        <span className="text-[16px] font-normal leading-[16px]">LinkedIn</span>
      </a> */}
    </div>
  </div>
</div>

      {/* Logo on Right */}
      <div className="absolute right-8 md:right-16 top-1/2 transform -translate-y-1/2">
        <img src={Logo2} alt="Logo" className="w-[182.19px] h-[238.39px] object-contain" />
      </div>
    </footer>
  );
};

export default Footer;
