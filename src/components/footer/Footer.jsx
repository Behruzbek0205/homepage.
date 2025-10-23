import React from 'react'
import Logo from '../../assets/log.png'
import Face from '../../assets/facebook.svg'
import Twitter from '../../assets/twitter.svg'
import Instagram from '../../assets/instagram.svg'


const Footer = () => {
  return (
    <div className='main'>
      <footer className='w-full px-[140px] h-[310px] bg-[#0088CC0A] flex items-center gap-[47px]'>
        <div className="text pt-0.5">
          <img src={Logo} alt="Logo" />
          <p className='w-[802px] h-7 font-medium text-[14px] text-[#000000] mt-[22px]'>PiggyVest (formerly piggybank.ng) is the largest online savings & investing platform in Nigeria. <br />
            For over 4 years, our customers have saved and invested billions of Naira that they would normally be tempted to spend.</p>
          <span className='w-[641px] block font-medium text-[14px] text-[#000000] mt-8'>Office: Tesmot House, 3 Abdulrahman Okene Close, off Ligali Ayorinde Street, Victoria Island, Lagos.</span>
          <span  className='w-[641px] block font-medium text-[14px] text-[#000000] mt-3'> 0700 933 933 933 (Mon-Fri from 9am-5pm) - contact@piggyvest.com</span>
          <span className='w-[641px] block font-medium text-[14px] text-[#000000] mt-8'>© 2016 - 2020 PiggyTech Global Limited - RC 1405222</span>
        </div>
        <div className="company flex gap-[50px]">
        <div className="ul">
          <h3 className='font-semibold text-[19px] text-[#000000]'>Quick Links</h3>
          <ul className='mt-5'>
            <li className='font-normal text-[16px] text-[#000000]'>AutoSave™</li>
            <li className='font-normal text-[16px] text-[#000000]'>PiggyLink</li>
            <li className='font-normal text-[16px] text-[#000000]'>Quick Save™</li>
            <li className='font-normal text-[16px] text-[#000000]'>SafeLock™</li>
            <li className='font-normal text-[16px] text-[#000000]'>Withdrawals & Breaking</li>
            <li className='font-normal text-[16px] text-[#000000]'>Salary Management</li>
          </ul>
        </div>
        <div className="ul">
          <h3 className='font-semibold text-[19px] text-[#000000]'>Company</h3>
          <ul className='mt-5'>
            <li className='font-normal text-[16px] text-[#000000] text-end'>About</li>
            <li className='font-normal text-[16px] text-[#000000] text-end'>FAQ</li>
            <li className='font-normal text-[16px] text-[#000000] text-end'>Terms of Use</li>
            <li className='font-normal text-[16px] text-[#000000]'>Privacy Policy</li>
            <div className="img flex gap-1.5 mt-5">
              <img src={Face} alt="facebook" />
              <img src={Twitter} alt="twitter" />
              <img src={Instagram} alt="instagram" />
            </div>
          </ul>
        </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer