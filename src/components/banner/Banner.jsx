import React from 'react'
import People from '../../assets/people.png'
const Banner = () => {
  return (
    <div className='main mx-[140px] my-8 '>
      <section className='w-[1160px] mt-[140px] flex items-center gap-[100px]'>
        <div className="text">
          <span className='block w-[474px] h-[92px]  font-semibold text-[35px] text-[#083E9E] sans'>Estimate your investment growth over time</span>
          <div className="img w-[586px] h-[375px] mt-[39px]">
            <img src={People} alt="people" />
          </div>
        </div>
        <div className="log w-[474px] flex flex-col ">
          <span className=' font-bold text-[24px] sans text-[#4A5568] mt-[11px] '>Amount to lock</span>
          <input type="number" placeholder='2500' className='w-[474px] h-16 bg-[#0088CC14] outline-none indent-[27px] font-normal text-[24px] text-[#3B3B3BB2] rounded-xl ' />
          <span className=' font-bold text-[24px] sans text-[#4A5568] mt-[21px] '>Duration</span>
          <input type="text" placeholder='Select Duration of Lock' className='w-[474px] h-16 bg-[#0088CC14] outline-none indent-[27px] font-normal text-[24px] text-[#3B3B3BB2] rounded-xl ' />
          <span className=' font-bold text-[24px] sans text-[#4A5568] mt-[21px] '>Payback Date</span>
          <input type="date" placeholder='Select Date' className='w-[474px] h-16 bg-[#0088CC14] outline-none indent-[27px] font-normal text-[24px] text-[#3B3B3BB2] rounded-xl '/>
         <div className="info w-[474px] relative top-[60px] text-center">
         <h3 className='font-semibold text-[24px] text-[#083E9E] sans '>Estimated Balance</h3>
         <span className='font-semibold text-[36px]'>NGN 12,000</span>
         </div>
        </div>
      </section>
    </div>
  )
}

export default Banner