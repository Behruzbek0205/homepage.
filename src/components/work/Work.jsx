import React from 'react'
import Cal from '../../assets/work.png'

const Work = () => {
  
  return (
    <div className="main mx-[140px] my-8 mt-[149px]">
       <span className='font-bold text-[40px] text-[#083E9E] sans ml-[340px]'>How does the calculator work</span>
      <section className='w-[1160px] flex  gap-18'>
        <div className="image">
          <img src={Cal} alt="image" className='w-[514px] h-[329px]'/>
        </div>
        <div className="text mt-14">
          <p className='w-[580px] h-[81px] text-[24px] text-[#4A5568] font-normal  '>Use our "SafeLock" feature to lock funds away so you don't have access until your set date. You also earn over 13% p.a.</p>
          <button className='w-[218px] h-[53px] bg-[#30C57B] rounded font-normal text-[16px] text-[#FFFFFF] mt-[74px]'>Create a Free Account</button>
        </div>
      </section>
    </div>
  )
}

export default Work