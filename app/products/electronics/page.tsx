"use client"

import React from 'react'
import NavbarClient from '@/app/components/NavbarClient'
import FooterClient from '@/app/components/FooterClient'
import MobileFooter from '@/app/components/MobileFooter'
import ProductGrid from '@/app/components/ProductGrid'

// Dummy electronics products
const electronicsProducts = [
    { id: 1, name: 'Wireless Headphones', price: 89.99, category: 'Electronics', badge: 'NEW' },
    { id: 2, name: 'Smart Watch', price: 199.99, category: 'Electronics', badge: 'HOT' },
    { id: 3, name: 'Bluetooth Speaker', price: 49.99, category: 'Electronics' },
    { id: 4, name: 'Laptop Stand', price: 34.99, category: 'Electronics' },
    { id: 5, name: 'USB-C Hub', price: 29.99, category: 'Electronics', badge: 'SALE' },
    { id: 6, name: 'Wireless Mouse', price: 24.99, category: 'Electronics' },
    { id: 7, name: 'Mechanical Keyboard', price: 129.99, category: 'Electronics', badge: 'NEW' },
    { id: 8, name: 'Webcam HD', price: 79.99, category: 'Electronics' },
    { id: 9, name: 'Phone Charger 65W', price: 39.99, category: 'Electronics' },
    { id: 10, name: 'Power Bank 20000mAh', price: 44.99, category: 'Electronics', badge: 'HOT' },
    { id: 11, name: 'Ring Light', price: 54.99, category: 'Electronics' },
    { id: 12, name: 'Tablet Stand', price: 19.99, category: 'Electronics' },
]

export default function ElectronicsPage() {
    return (
        <>
            <section id='navBar'>
                <NavbarClient />
            </section>
            <section id='products' className='pt-20'>
                <ProductGrid products={electronicsProducts} category="Electronics" />
            </section>
            <section id='footer'>
                <div className="hidden sm:block"><FooterClient /></div>
                <div className="block sm:hidden"><MobileFooter /></div>
            </section>
        </>
    )
}
