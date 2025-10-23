import React from 'react'
import Logo from '../../assets/log.png'
const Header = () => {
  return (
    <div className='main mx-[140px] my-8'>
      <header className='w-full h-[60px] flex items-center justify-between'>
        <div className="logo">
          <img src={Logo} alt="logo" />
        </div>

        <div className="ul w-[630px] h-[55px] ">
          <ul className='flex items-center gap-10 '>
            <li className='font-normal text-[16px] text-[#083E9E] sans'>About</li>
            <li className='font-normal text-[16px] text-[#083E9E] sans'>Stories</li>
            <li className='font-normal text-[16px] text-[#083E9E] sans'>FAQ</li>
            <li className='font-normal text-[16px] text-[#083E9E] sans'>Blog</li>
            <li className='font-normal text-[16px] text-[#083E9E] sans'>Log In</li>
            <button className='px-[25px] py-[15px] border-2 border-[#414851] rounded text-[#083E9E] hover:bg-[lightgreen] hover:text-[white] font-normal text-[16px] '>Create a Free Account</button>
          </ul>
        </div>
      </header>
    </div>
  )
}

export default Header