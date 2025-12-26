"use client"

import React from 'react'
import NavbarClient from '@/app/components/NavbarClient'
import FooterClient from '@/app/components/FooterClient'
import MobileFooter from '@/app/components/MobileFooter'
import ProductGrid from '@/app/components/ProductGrid'

// Dummy clothing products
const clothingProducts = [
    { id: 1, name: 'Classic White T-Shirt', price: 24.99, category: 'Clothing', badge: 'SALE' },
    { id: 2, name: 'Denim Jeans', price: 59.99, category: 'Clothing' },
    { id: 3, name: 'Leather Jacket', price: 149.99, category: 'Clothing', badge: 'NEW' },
    { id: 4, name: 'Summer Dress', price: 44.99, category: 'Clothing', badge: 'HOT' },
    { id: 5, name: 'Hoodie Sweatshirt', price: 39.99, category: 'Clothing' },
    { id: 6, name: 'Cargo Pants', price: 49.99, category: 'Clothing' },
    { id: 7, name: 'Polo Shirt', price: 29.99, category: 'Clothing', badge: 'SALE' },
    { id: 8, name: 'Wool Sweater', price: 54.99, category: 'Clothing' },
    { id: 9, name: 'Track Pants', price: 34.99, category: 'Clothing' },
    { id: 10, name: 'Button-Up Shirt', price: 42.99, category: 'Clothing', badge: 'NEW' },
    { id: 11, name: 'Maxi Skirt', price: 39.99, category: 'Clothing' },
    { id: 12, name: 'Blazer', price: 89.99, category: 'Clothing', badge: 'HOT' },
]

export default function ClothingPage() {
    return (
        <>
            <section id='navBar'>
                <NavbarClient />
            </section>
            <section id='products' className='pt-20'>
                <ProductGrid products={clothingProducts} category="Clothing" />
            </section>
            <section id='footer'>
                <div className="hidden sm:block"><FooterClient /></div>
                <div className="block sm:hidden"><MobileFooter /></div>
            </section>
        </>
    )
}
