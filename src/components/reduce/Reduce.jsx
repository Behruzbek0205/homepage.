import React from 'react'
import Apple from '../../assets/appstore.png'
import Google from '../../assets/playmarket.png'

const Reduce = () => {
  return (
    <div className='main mx-[140px] my-8'>
      <section className='w-[919px] mt-[129px]'>
        <h1 className='w-[919px] font-semibold text-[40px] text-[#083E9E] ml-[180px]'>Over ₦1,000,000,000 securely saved every month</h1>
        <p className='w-[730px] h-12 mt-4 font-normal text-[16px] text-[#4A5568] text-center ml-70'>
          <span>PiggyVest uses bank-level security measures to keep your data safe.</span><br />
          PiggyVest users save & invest well over a billion every single month, and they are just getting started.
        </p>
        <button className='w-[218px] h-[53px] bg-[#144499] rounded font-normal text-[16px] text-[#FFFFFF] mt-[74px] ml-136'>Create Account For Free</button>
        <div className="app flex gap-2.5 mt-9 ml-131">
          <img src={Apple} alt="Appstore" className='w-[122px] h-[33px]'/>
          <img src={Google} alt="Playmarket" className='w-[122px] h-[33px]' />
        </div>
      </section>
    </div>
  )
}

export default Reduce