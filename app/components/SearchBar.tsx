import React from 'react';
import { FiSearch } from 'react-icons/fi';

const SearchBar = ({ className }: { className?: string }) => {
    return (
        <div className={`relative w-full ${className}`}>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400 text-lg" />
            </div>
            <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-transparent rounded-lg leading-5 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:bg-white/20 focus:border-white/30 sm:text-sm transition duration-150 ease-in-out"
                placeholder="Search products..."
            />
        </div>
    );
};

export default SearchBar;
