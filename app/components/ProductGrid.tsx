"use client"

import React from 'react'
import Link from 'next/link'
import { FiShoppingCart } from 'react-icons/fi'
import Card from './Card'

interface Product {
    id: number
    name: string
    price: number
    category: string
    badge?: string
}

interface ProductGridProps {
    products: Product[]
    category: string
}

export default function ProductGrid({ products, category }: ProductGridProps) {
    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
            {/* Header Section */}
            <div className="bg-[#106EBE] text-white py-12 md:py-16 lg:py-20">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4">
                        {category}
                    </h1>
                    <p className="text-center text-sm md:text-base lg:text-lg opacity-90 max-w-2xl mx-auto">
                        {category === 'Electronics' && 'Discover the latest tech gadgets and electronics to enhance your digital lifestyle'}
                        {category === 'Clothing' && 'Explore our fashion collection with trendy styles for every occasion'}
                        {category === 'Accessories' && 'Complete your look with our curated selection of premium accessories'}
                    </p>
                </div>
            </div>

            {/* Products Grid */}
            <div className="container mx-auto px-4 py-8 md:py-12 lg:py-16">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
                    {products.map((product) => (
                        <div key={product.id} className="h-full">
                            <Card
                                product={{
                                    _id: product.id.toString(),
                                    name: product.name,
                                    price: product.price,
                                    slug: { current: product.name.toLowerCase().replace(/\s+/g, '-') },
                                    badge: product.badge,
                                    images: [] // Dummy data has no images, Card will show placeholder
                                }}
                            />
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {products.length === 0 && (
                    <div className="text-center py-16">
                        <FiShoppingCart className="text-gray-300 text-6xl md:text-7xl lg:text-8xl mx-auto mb-6" />
                        <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-600 mb-4">
                            No Products Found
                        </h3>
                        <p className="text-gray-500 mb-8">Check back soon for new arrivals!</p>
                    </div>
                )}
            </div>

            {/* Bottom CTA Section */}
            <div className="bg-gradient-to-t from-[#106EBE] to-[#0FFCBE] text-white py-12 md:py-16">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
                        Can't find what you're looking for?
                    </h2>
                    <p className="text-sm md:text-base lg:text-lg mb-6 md:mb-8 opacity-90">
                        Contact us and we'll help you find the perfect {category.toLowerCase()}
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block bg-white text-[#106EBE] px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold text-sm md:text-base hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 touch-manipulation"
                    >
                        Contact Us
                    </Link>
                </div>
            </div>
        </div>
    )
}
