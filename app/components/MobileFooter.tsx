import React from 'react'
import { FaPhone, FaLocationDot, FaSquareEnvelope } from "react-icons/fa6";
import Link from "next/link";

function MobileFooter() {
    return (
        <>
            <div className='flex flex-col bg-[#106EBE] justify-center'>
                <div className='flex flex-col pt-2 justify-center'>
                    <div className='flex justify-center'><b><h2 className='text-sm text-white'>CONTACT US</h2></b></div>
                    <div className='flex flex-col pt-3 items-center gap-1'>
                        <div className='flex flex-row items-start gap-2 mobile-footer-contacts'>
                            <FaSquareEnvelope className='text-xl text-[#0FFCBE] mt-2' />
                            <Link href="" className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 text-xs text-white'>bittolk@gmail.com</Link>
                        </div>
                        <div className='flex flex-row items-start gap-2 mobile-footer-contacts'>
                            <FaPhone className='text-xl text-[#0FFCBE] mt-2' />
                            <Link href="" className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 text-xs text-white'>+94760408817</Link>
                        </div>
                        <div className='flex flex-row items-start gap-2 mobile-footer-contacts'>
                            <FaLocationDot className='text-xl text-[#0FFCBE] mt-2' />
                            <Link href="" className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 text-xs text-white'>614/4,Pahathgama,<br />Hanwella.</Link>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col pt-2 justify-center">
                    <div className='flex justify-center'><b><h2 className='text-sm text-white'>PAYMENT METHODS</h2></b></div>
                    <div className='flex flex-row [&>*]:pr-1  justify-center'>
                        <img className="payment-method-img" id='cash_on_delivery' src="/cash_on_delivery.png" alt="" />
                        <img className="payment-method-img" id='visa' src="visa.png" alt="" />
                        <img className="payment-method-img rounded-md" id='master' src="master.png" alt="" />
                    </div>
                </div>
            </div>
            <div className='flex flex-row bg-[#106EBE] gap-5 justify-center items-center py-2 '>
                <p className='text-white text-xs'>©Brito Power</p> <a href='' className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 text-white text-xs'>Cookie Policy</a> <a href='' className='hover:text-[#0FFCBE] transition-colors py-2 px-3 rounded-lg hover:bg-[#0FFCBE] hover:bg-opacity-10 text-white text-xs'>Cookie settings</a>
            </div>
        </>
    )
}

export default MobileFooter