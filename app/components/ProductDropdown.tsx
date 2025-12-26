"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

interface ProductDropdownProps {
    isMobile?: boolean;
    onLinkClick?: () => void;
}

const ProductDropdown = ({ isMobile = false, onLinkClick }: ProductDropdownProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    // Close dropdown when clicking outside (desktop only)
    useEffect(() => {
        if (isMobile) return;

        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMobile]);

    const categories = [
        { name: 'Electronics', href: '/products/electronics' },
        { name: 'Clothing', href: '/products/clothing' },
        { name: 'Accessories', href: '/products/accessories' },
    ];

    const handleLinkClickInternal = () => {
        setIsOpen(false);
        if (onLinkClick) onLinkClick();
    };

    if (isMobile) {
        // Mobile version for the hamburger menu
        return (
            <div className="w-full">
                <button
                    onClick={toggleDropdown}
                    className="w-full flex items-center justify-between text-white hover:text-[#0FFCBE] transition-colors text-lg font-medium py-2 px-4 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10"
                >
                    <span>Products</span>
                    {isOpen ? <FaChevronUp size={16} /> : <FaChevronDown size={16} />}
                </button>
                {isOpen && (
                    <div className="ml-4 mt-1 space-y-1">
                        {categories.map((category) => (
                            <Link
                                key={category.name}
                                href={category.href}
                                className="block text-white hover:text-[#0FFCBE] transition-colors py-2 px-4 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 text-base"
                                onClick={handleLinkClickInternal}
                            >
                                {category.name}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        );
    }

    // Desktop version for navbar
    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={toggleDropdown}
                className="flex items-center gap-1 text-white hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10"
            >
                <span>Products</span>
                {isOpen ? <FaChevronUp size={14} /> : <FaChevronDown size={14} />}
            </button>
            {isOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg overflow-hidden z-50 border border-gray-200">
                    {categories.map((category) => (
                        <Link
                            key={category.name}
                            href={category.href}
                            className="block px-4 py-3 text-gray-700 hover:bg-[#0FFCBE] hover:text-[#106EBE] transition-colors font-medium"
                            onClick={handleLinkClickInternal}
                        >
                            {category.name}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductDropdown;
