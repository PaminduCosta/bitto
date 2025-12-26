"use client"

import React from 'react'
import NavbarClient from '@/app/components/NavbarClient'
import FooterClient from '@/app/components/FooterClient'
import MobileFooter from '@/app/components/MobileFooter'
import ProductGrid from '@/app/components/ProductGrid'

// Dummy accessories products
const accessoriesProducts = [
    { id: 1, name: 'Leather Wallet', price: 34.99, category: 'Accessories', badge: 'NEW' },
    { id: 2, name: 'Sunglasses', price: 79.99, category: 'Accessories', badge: 'HOT' },
    { id: 3, name: 'Wrist Watch', price: 149.99, category: 'Accessories' },
    { id: 4, name: 'Leather Belt', price: 29.99, category: 'Accessories', badge: 'SALE' },
    { id: 5, name: 'Backpack', price: 64.99, category: 'Accessories' },
    { id: 6, name: 'Baseball Cap', price: 19.99, category: 'Accessories' },
    { id: 7, name: 'Scarf', price: 24.99, category: 'Accessories', badge: 'SALE' },
    { id: 8, name: 'Crossbody Bag', price: 54.99, category: 'Accessories', badge: 'NEW' },
    { id: 9, name: 'Phone Case', price: 14.99, category: 'Accessories' },
    { id: 10, name: 'Bracelet', price: 39.99, category: 'Accessories', badge: 'HOT' },
    { id: 11, name: 'Tie', price: 22.99, category: 'Accessories' },
    { id: 12, name: 'Gloves', price: 27.99, category: 'Accessories' },
]

export default function AccessoriesPage() {
    return (
        <>
            <section id='navBar'>
                <NavbarClient />
            </section>
            <section id='products' className='pt-20'>
                <ProductGrid products={accessoriesProducts} category="Accessories" />
            </section>
            <section id='footer'>
                <div className="hidden sm:block"><FooterClient /></div>
                <div className="block sm:hidden"><MobileFooter /></div>
            </section>
        </>
    )
}
