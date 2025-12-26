// Mobile Hamburger Menu Component - Original Theme
'use client'
import React, { useState } from 'react';
import Link from "next/link";
import { FaSquareFacebook, FaYoutube, FaSquareWhatsapp, FaInstagram, FaLinkedin, FaPhone, FaLocationDot, FaSquareEnvelope, FaBars } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import ProductDropdown from './ProductDropdown';

const HamburgerMenu = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    return (
        <>
            {/* Hamburger Button - Always on left */}
            <button
                onClick={toggleMenu}
                className="fixed top-4 left-4 z-50 lg:hidden bg-[#1e40af] text-[#0FFCBE] p-3 rounded-lg shadow-lg hover:bg-[#1e3a8a] transition-colors touch-manipulation"
                aria-label="Toggle navigation menu"
                aria-expanded={isOpen}
            >
                <FaBars size={24} />
            </button>

            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={closeMenu}
                    aria-hidden="true"
                />
            )}

            {/* Slide-out Menu */}
            <div className={`
                fixed top-0 left-0 h-full w-80 max-w-[90vw] bg-[#106EBE] transform transition-transform duration-300 ease-in-out z-50 lg:hidden
                ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                shadow-2xl
            `}>
                {/* Menu Header with Close Button */}
                <div className="flex flex-col items-center p-6 bg-[#106EBE] relative">
                    {/* Close Button - Right Side */}
                    <button
                        onClick={closeMenu}
                        className="absolute top-4 right-4 text-[#0FFCBE] hover:text-white transition-colors touch-manipulation p-2 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-20"
                        aria-label="Close menu"
                    >
                        <FaTimes size={20} />
                    </button>

                </div>

                {/* Navigation Links */}
                <div className="flex-1 overflow-y-auto p-2 bg-[#106EBE]">
                    {/* Main Navigation */}
                    <div className="mb-4">
                        <h3 className="text-[#0FFCBE] font-bold text-lg mb-2 border-b border-[#0FFCBE] pb-2">MENU</h3>
                        <div className="space-y-2">
                            <Link
                                href="/"
                                className="block text-white hover:text-[#0FFCBE] transition-colors text-lg font-medium py-2 px-4 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10"
                                onClick={closeMenu}
                            >
                                Home
                            </Link>
                            <ProductDropdown isMobile={true} onLinkClick={closeMenu} />
                            <Link
                                href="/about-us"
                                className="block text-white hover:text-[#0FFCBE] transition-colors text-lg font-medium py-2 px-4 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10"
                                onClick={closeMenu}
                            >
                                About Us
                            </Link>
                            <Link
                                href=""
                                className="block text-white hover:text-[#0FFCBE] transition-colors text-lg font-medium py-2 px-4 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10"
                                onClick={closeMenu}
                            >
                                Account
                            </Link>
                        </div>
                    </div>

                    {/* Customer Care */}
                    <div className="mb-4">
                        <h3 className="text-[#0FFCBE] font-bold text-lg mb-2 border-b border-[#0FFCBE] pb-2">CUSTOMER CARE</h3>
                        <div className="space-y-2">
                            <Link
                                href=""
                                className="block text-white hover:text-[#0FFCBE] transition-colors py-2 px-4 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10"
                                onClick={closeMenu}
                            >
                                Help Center
                            </Link>
                            <Link
                                href=""
                                className="block text-white hover:text-[#0FFCBE] transition-colors py-2 px-4 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10"
                                onClick={closeMenu}
                            >
                                How to Buy
                            </Link>
                            <Link
                                href=""
                                className="block text-white hover:text-[#0FFCBE] transition-colors py-2 px-4 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10"
                                onClick={closeMenu}
                            >
                                Corporate & Bulk Purchasing
                            </Link>
                            <Link
                                href=""
                                className="block text-white hover:text-[#0FFCBE] transition-colors py-2 px-4 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10"
                                onClick={closeMenu}
                            >
                                Returns & Refunds
                            </Link>
                        </div>
                    </div>

                    {/* Social Media */}
                    <div className="mb-4">
                        <h3 className="text-[#0FFCBE] font-bold text-lg mb-2 border-b border-[#0FFCBE] pb-2">FOLLOW US</h3>
                        <div className="flex justify-center gap-4">
                            <a
                                href="https://web.facebook.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#0FFCBE] hover:text-white text-2xl transition-colors p-2 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-20"
                            >
                                <FaSquareFacebook />
                            </a>
                            <a
                                href=""
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#0FFCBE] hover:text-white text-2xl transition-colors p-2 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-20"
                            >
                                <FaInstagram />
                            </a>
                            <a
                                href=""
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#0FFCBE] hover:text-white text-2xl transition-colors p-2 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-20"
                            >
                                <FaYoutube />
                            </a>
                            <a
                                href=""
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#0FFCBE] hover:text-white text-2xl transition-colors p-2 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-20"
                            >
                                <FaSquareWhatsapp />
                            </a>
                            <a
                                href=""
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#0FFCBE] hover:text-white text-2xl transition-colors p-2 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-20"
                            >
                                <FaLinkedin />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default HamburgerMenu;