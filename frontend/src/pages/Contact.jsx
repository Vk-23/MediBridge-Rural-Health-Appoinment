import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 text-[#707070]'>
        <p>CONTACT <span className='text-gray-700 font-semibold'>US</span></p>
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm'>
        <img className='w-full md:max-w-[360px]' src={assets.contact_image} alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className=' font-semibold text-lg text-gray-600'>OUR OFFICE</p>
<<<<<<< HEAD
          <p className=' text-gray-500'>462041 Ayodhya Nagar  <br />Near Minal, Bhopal, MadhyaPradesh</p>
          <p className=' text-gray-500'>Tel:9109584674 <br /> Email: medibridgerha@gmail.com</p>
          <p className=' font-semibold text-lg text-gray-600'>CAREERS AT MediBridge-RHA</p>
=======
          <p className=' text-gray-500'>54709 santosh Nagar  <br />Suite 350, Hyderabad, Telangana</p>
          <p className=' text-gray-500'>Tel: (415) 555-0132 <br /> Email: arogyadev@gmail.com</p>
          <p className=' font-semibold text-lg text-gray-600'>CAREERS AT AROGYA</p>
>>>>>>> 62a9b00f7083e216acb789e8418dce4516cd29e3
          <p className=' text-gray-500'>Learn more about our teams and job openings.</p>
          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</button>
        </div>
      </div>

    </div>
  )
}

<<<<<<< HEAD
export default Contact
=======
export default Contact
>>>>>>> 62a9b00f7083e216acb789e8418dce4516cd29e3
