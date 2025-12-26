"use client";

import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { US, LK } from 'country-flag-icons/react/3x2';

const LanguageSwitcher = () => {
    const { language, changeLanguage } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const languages = [
        { code: "en", name: "English (US)", flag: US },
        { code: "si", name: "සිංහල", flag: LK },
    ];

    const currentLang = languages.find((lang) => lang.code === language);

    const toggleDropdown = () => setIsOpen(!isOpen);

    const handleLanguageChange = (langCode: string) => {
        changeLanguage(langCode);
        setIsOpen(false);
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={toggleDropdown}
                className="flex items-center gap-1 px-2 py-2 text-white hover:text-[#0FFCBE] transition-colors rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10"
                id="language-switcher"
            >
                <span className="w-6 h-4 flex items-center justify-center overflow-hidden rounded-sm">
                    {currentLang && <currentLang.flag title={currentLang.name} className="w-full h-full object-cover" />}
                </span>
                <span className="hidden sm:inline text-sm font-medium">
                    {currentLang?.name}
                </span>
                <svg
                    className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""
                        }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                    />
                </svg>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg overflow-hidden z-50"
                    >
                        {languages.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => handleLanguageChange(lang.code)}
                                className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-[#0FFCBE] hover:text-[#106EBE] transition-colors font-medium ${language === lang.code ? "bg-blue-50 text-[#106EBE]" : "text-gray-700"
                                    }`}
                                id={`lang-${lang.code}`}
                            >
                                <span className="w-6 h-4 flex items-center justify-center overflow-hidden rounded-sm shadow-sm">
                                    <lang.flag title={lang.name} className="w-full h-full object-cover" />
                                </span>
                                <span className="font-medium">{lang.name}</span>
                                {language === lang.code && (
                                    <svg
                                        className="w-5 h-5 ml-auto text-[#106EBE]"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                )}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LanguageSwitcher;
