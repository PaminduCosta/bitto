"use client"
import React from 'react';
import { FaSquareFacebook, FaYoutube, FaSquareWhatsapp, FaInstagram, FaLinkedin, FaPhone, FaLocationDot, FaSquareEnvelope } from "react-icons/fa6";
import Link from "next/link";
import { useTranslation } from 'react-i18next';


const Footer = () => {
    const { t } = useTranslation();
    return (
        <>
            <div className='flex flex-col'>
                <div className='footer-container flex flex-row md:px-2 lg:px-3' >
                    <div className="flex flex-col xl:pr-10 lg:pr-6 md:pr-4 sm:pr-2 justify-center">
                        <div className='[&>*]:pb-5'><Link href="/"><img src="/logo_correct.png" id='footer-logo' alt="" /></Link></div>
                        <div className='footer-link-container flex xl:flex-row xl:[&>*]:pr-4 lg:[&>*]:pr-2 sm:[&>*]:pr-1  justify-center '>
                            <a href="https://web.facebook.com/" target='blank' className='hover:text-white text-[#0FFCBE]'><FaSquareFacebook className='xl:text-3xl lg:text-2xl md:text-lg sm:text-sm' /></a>
                            <a href="" target='blank' className='hover:text-white text-[#0FFCBE]'><FaInstagram className='xl:text-3xl lg:text-2xl md:text-lg sm:text-sm' /></a>
                            <a href="" target='blank' className='hover:text-white text-[#0FFCBE]'><FaYoutube className='xl:text-3xl lg:text-2xl md:text-lg sm:text-sm' /></a>
                            <a href="" target='blank' className='hover:text-white text-[#0FFCBE]'><FaSquareWhatsapp className='xl:text-3xl lg:text-2xl md:text-lg sm:text-sm' /></a>
                            <a href="" target='blank' className='hover:text-white text-[#0FFCBE]'><FaLinkedin className='xl:text-3xl lg:text-2xl md:text-lg sm:text-sm' /></a>
                        </div>
                    </div>
                    <div className='flex flex-col xl:px-5 lg:pr-6 md:pr-4 sm:pr-2 lg:pt-10 md:pt-5 sm: pt-2'>
                        <div><b><h2 className='xl:text-2xl lg:text-lg md:text-base sm:text-sm text-white'>{t('footer.siteMap.title')}</h2></b></div>
                        <div className="footer-link-container flex flex-col xl:[&>*]:pb-3 lg:[&>*]:pb-2">
                            <Link href="" className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 xl:text-lg lg:text-base md:text-sm sm:text-xs text-white'>{t('footer.siteMap.home')}</Link>
                            <Link href="" className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 xl:text-lg lg:text-base md:text-sm sm:text-xs text-white'>{t('footer.siteMap.products')}</Link>
                            <Link href="/about-us" className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 xl:text-lg lg:text-base md:text-sm sm:text-xs text-white'>{t('footer.siteMap.aboutUs')}</Link>
                            <Link href="" className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 xl:text-lg lg:text-base md:text-sm sm:text-xs text-white'>{t('footer.siteMap.account')}</Link>
                        </div>
                    </div>
                    <div className='flex flex-col xl:px-5 lg:pr-6 md:pr-4 sm:pr-2 lg:pt-10 md:pt-5 sm: pt-2' >
                        <div><b><h2 className='xl:text-2xl lg:text-lg md:text-base sm:text-sm text-white'>{t('footer.customerCare.title')}</h2></b></div>
                        <div className='footer-link-container flex flex-col xl:[&>*]:pb-3  lg:[&>*]:pb-2' id='care-div'>
                            <Link href="" className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 xl:text-lg lg:text-base md:text-sm sm:text-xs text-white'>{t('footer.customerCare.helpCenter')}</Link>
                            <Link href="" className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 xl:text-lg lg:text-base md:text-sm sm:text-xs text-white'>{t('footer.customerCare.howToBuy')}</Link>
                            <Link href="" className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 xl:text-lg lg:text-base md:text-sm sm:text-xs text-white'>{t('footer.customerCare.corporate')}</Link>
                            <Link href="" className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 xl:text-lg lg:text-base md:text-sm sm:text-xs text-white'>{t('footer.customerCare.returns')}</Link>

                        </div>
                    </div>
                    <div className='flex flex-col xl:px-5 lg:pr-6 md:pr-4 sm:pr-2 lg:pt-10 md:pt-5 sm: pt-2'>
                        <div><b><h2 className='xl:text-2xl lg:text-lg md:text-base sm:text-sm text-white'>{t('footer.contactUs.title')}</h2></b></div>
                        <div className="pt-3 flex flex-col xl:[&>*]:pb-3 lg:[&>*]:pb-2">
                            <div className='flex flex-row xl:[&>*]:pr-1 '><FaSquareEnvelope className='lg:text-2xl md:text-xl pb-2 text-[#0FFCBE]' /><Link href="" className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 xl:text-lg lg:text-base md:text-sm sm:text-xs text-white'>{t('footer.contactUs.email')} </Link> </div>
                            <div className='flex flex-row xl:[&>*]:pr-1'><FaPhone className='lg:text-2xl md:text-xl pb-2 text-[#0FFCBE]' /><Link href="" className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 xl:text-lg lg:text-base md:text-sm sm:text-xs text-white'>{t('footer.contactUs.phone')}</Link></div>
                            <div className='flex flex-row xl:[&>*]:pr-1'><FaLocationDot className='lg:text-2xl md:text-xl pb-2 text-[#0FFCBE]' /><Link href="" className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 xl:text-lg lg:text-base md:text-sm sm:text-xs text-white' dangerouslySetInnerHTML={{ __html: t('footer.contactUs.address').replace('\n', '<br />') }}></Link></div>
                        </div>
                    </div>
                    <div className="flex flex-col xl:px-5 lg:pt-10 md:pt-5 sm: pt-2">
                        <div><b><h2 className='xl:text-2xl lg:text-lg md:text-base sm:text-sm text-white'>{t('footer.payment.title')}</h2></b></div>
                        <div className='flex flex-row xl:[&>*]:pr-3 pt-5 lg:[&>*]:pr-2 sm:[&>*]:pr-1  justify-center'>
                            <img className="payment-method-img" id='cash_on_delivery' src="/cash_on_delivery.png" alt="" />
                            <img className="payment-method-img" id='visa' src="visa.png" alt="" />
                            <img className="payment-method-img rounded-md" id='master' src="master.png" alt="" />
                        </div>
                    </div>
                </div>
                <div className='flex flex-row bg-[#106EBE] gap-10 justify-center items-center xl:py-5 lg:py-4 sm: py-2 '>
                    <p className='text-white xl:text-lg lg:text-base sm:text-xs'>{t('footer.legal.copyright')}</p> <a href='' className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 text-white xl:text-lg lg:text-base sm:text-xs'>{t('footer.legal.cookiePolicy')}</a> <a href='' className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 text-white xl:text-lg lg:text-base sm:text-xs'>{t('footer.legal.cookieSettings')}</a>
                </div>
            </div>
        </>
    );
}
export default Footer;