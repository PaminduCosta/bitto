"use client"

import Link from 'next/link';
import React, { useContext } from 'react';
import { FiShoppingBag } from 'react-icons/fi';
import Cart from './Cart';
import { CartContext } from '../context/CartContext';
import HamburgerMenu from './HamburgerMenu';
import LanguageSwitcher from './LanguageSwitcher';
import ProductDropdown from './ProductDropdown';
import { useTranslation } from 'react-i18next';
import SearchBar from './SearchBar';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {

  const { totalQuantity, showCart, setShowCart }: any = useContext(CartContext);
  const { t } = useTranslation();
  const { user, logout } = useAuth();

  const handleClick = () => {
    setShowCart(!showCart)
  }

  return (
    <>
      <header className="fixed w-full top-0 z-50 bg-[#106EBE] backdrop-blur">
        <div className='w-full h-[80px] bg-[#106EBE] '>
          <div className='container w-full h-full flex justify-between items-center' id='navbar'>
            <div className='flex' id='hamburger'>
              <HamburgerMenu />
            </div>
            <Link href='/' className='logo'>
              <img className="h-12 w-auto max-h-full object-contain" src="/logo_correct.png" alt="" />
            </Link>

            <SearchBar className="hidden md:block md:max-w-[200px] lg:max-w-xs xl:max-w-md mx-4" />

            <nav className="flex gap-4 items-center">
              <div className="hidden md:block">
                <ProductDropdown />
              </div>
              <LanguageSwitcher />
              {user ? (
                <>
                  <Link href="/account" className="text-white hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10">Account</Link>
                  <button onClick={logout} className="text-white hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10">Logout</button>
                </>
              ) : (
                <>
                  <Link href="/login" id='login' className="text-white hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10">{t('nav.login')}</Link>
                  <Link href='/signup' id='signup' className="text-white hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10">{t('nav.signup')}</Link>
                </>
              )}
            </nav>
            <button className='cart-icon relative group hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10' onClick={handleClick} id='cart'>
              <FiShoppingBag className="text-white group-hover:text-[#0FFCBE] transition-colors text-3xl" />
              <span className='cart-item-qty absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center'>
                {totalQuantity}
              </span>
            </button>
          </div>
        </div>

        <div className="md:hidden w-full px-4 pb-4 bg-[#106EBE]">
          <SearchBar />
        </div>

        {showCart && <Cart />}
      </header>
    </>
  )
}

export default Navbar