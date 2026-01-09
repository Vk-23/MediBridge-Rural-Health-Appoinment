import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'


const Navbar = () => {

  const navigate = useNavigate()

  const [showMenu, setShowMenu] = useState(false)
  const { token, setToken, userData } = useContext(AppContext)

  const logout = () => {
    localStorage.removeItem('token')
    setToken(false)
    navigate('/login')
  }

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-[#ADADAD]'>
      <div className='flex flex-row items-center gap-2 ' >
        <img onClick={() => navigate('/')} className='cursor-pointer w-[44px] h-[44px]' src={assets.healthcare} alt="" />
        <p className="text-3xl font-semibold text-[#1B5E3A]">MediBridge-RHA</p>
      </div>

      <ul className='md:flex items-start gap-5 font-medium hidden'>
        <NavLink
          to='/'
          className={({ isActive }) => 'py-1 relative'}
        >
          <li className='py-1'>HOME</li>
          <hr className={`border-none outline-none h-0.5 bg-[#2E7D5C] w-3/5 m-auto mt-1 transition-all duration-300 ${window.location.pathname === '/' ? 'block' : 'hidden'}`} />
        </NavLink>
        <NavLink
          to='/doctors'
          className={({ isActive }) => 'py-1 relative'}
        >
          <li className='py-1'>ALL DOCTORS</li>
          <hr className={`border-none outline-none h-0.5 bg-[#2E7D5C] w-3/5 m-auto mt-1 transition-all duration-300 ${window.location.pathname === '/doctors' ? 'block' : 'hidden'}`} />
        </NavLink>
        <NavLink
          to='/about'
          className={({ isActive }) => 'py-1 relative'}
        >
          <li className='py-1'>ABOUT</li>
          <hr className={`border-none outline-none h-0.5 bg-[#2E7D5C] w-3/5 m-auto mt-1 transition-all duration-300 ${window.location.pathname === '/about' ? 'block' : 'hidden'}`} />
        </NavLink>
        <NavLink
          to='/contact'
          className={({ isActive }) => 'py-1 relative'}
        >
          <li className='py-1'>CONTACT</li>
          <hr className={`border-none outline-none h-0.5 bg-[#2E7D5C] w-3/5 m-auto mt-1 transition-all duration-300 ${window.location.pathname === '/contact' ? 'block' : 'hidden'}`} />
        </NavLink>
      </ul>


      <div className='flex items-center gap-4 '>
        {
          token && userData
            ? <div className='flex items-center gap-2 cursor-pointer group relative'>
              <img className='w-8 rounded-full' src={userData.image} alt="" />
              <img className='w-2.5' src={assets.dropdown_icon} alt="" />
              <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
                <div className='min-w-48 bg-gray-50 rounded flex flex-col gap-4 p-4'>
                  <p onClick={() => navigate('/my-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
                  <p onClick={() => navigate('/my-appointments')} className='hover:text-black cursor-pointer'>My Appointments</p>
                  <p onClick={() => navigate('/my-dose')} className='hover:text-black cursor-pointer'>Your Daily Dose 📅</p>
                  <p onClick={logout} className='hover:text-black cursor-pointer'>Logout</p>
                </div>
              </div>
            </div>
            : <button
              onClick={() => {
                navigate('/login'); console.log("Navigating to login...")
              }}
              className='bg-[#2E7D5C] text-white px-8 py-3 rounded-full font-light'
            >
              Create account
            </button>


        }
        <img onClick={() => setShowMenu(true)} className='w-6 md:hidden' src={assets.menu_icon} alt="" />

        {/* ---- Mobile Menu ---- */}
        <div className={`md:hidden ${showMenu ? 'fixed w-full' : 'h-0 w-0'} right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
          <div className='flex items-center justify-between px-5 py-6'>
            <div className='flex flex-row items-center gap-2 ' >
              <img onClick={() => navigate('/')} className='cursor-pointer w-[44px] h-[44px]' src={assets.healthcare} alt="" />
              <p className="text-3xl font-semibold text-[#1B5E3A]">MediBridge-RHA</p>
            </div>
            <img onClick={() => setShowMenu(false)} src={assets.cross_icon} className='w-7' alt="" />
          </div>
         <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
  <NavLink
    to='/'
    onClick={() => setShowMenu(false)}
    className={({ isActive }) => `px-4 py-2 rounded-full inline-block ${window.location.pathname === '/' ? 'bg-[#2E7D5C] text-white' : 'text-gray-800'}`}
  >
    HOME
  </NavLink>
  <NavLink
    to='/doctors'
    onClick={() => setShowMenu(false)}
    className={({ isActive }) => `px-4 py-2 rounded-full inline-block ${window.location.pathname === '/doctors' ? 'bg-[#2E7D5C] text-white' : 'text-gray-800'}`}
  >
    ALL DOCTORS
  </NavLink>
  <NavLink
    to='/about'
    onClick={() => setShowMenu(false)}
    className={({ isActive }) => `px-4 py-2 rounded-full inline-block ${window.location.pathname === '/about' ? 'bg-[#2E7D5C] text-white' : 'text-gray-800'}`}
  >
    ABOUT
  </NavLink>
  <NavLink
    to='/contact'
    onClick={() => setShowMenu(false)}
    className={({ isActive }) => `px-4 py-2 rounded-full inline-block ${window.location.pathname === '/contact' ? 'bg-[#2E7D5C] text-white' : 'text-gray-800'}`}
  >
    CONTACT
  </NavLink>
</ul>

        </div>
      </div>
    </div>
  )
}

export default Navbar
