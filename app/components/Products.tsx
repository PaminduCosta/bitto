"use client";

import React from 'react'
import Card from './Card'
import { useTranslation } from 'react-i18next'

interface Product {
  _id: string
  name: string
  price: number
  slug: {
    current: string
  }
  images?: Array<{
    _type: string
    asset: {
      _ref: string
    }
  }>
}

const ProductsClient = ({ products }: { products: Product[] }) => {
  const { t } = useTranslation()
  return (
    <div className='bg-[#f8f8f8] w-full py-8 sm:py-12 mt-16 sm:mt-[100px] lg:mt-[125px]'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Header Section */}
        <div className='py-4 text-center sm:text-left'>
          <div className='flex flex-col sm:flex-row sm:items-baseline sm:justify-between'>
            <div className='flex flex-col sm:flex-row sm:items-baseline'>
              <p className='text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0FFCBE]'>{t('products.bestSelling')}</p>
              <p className='text-[#106EBE] text-2xl sm:text-3xl lg:text-4xl font-bold sm:ml-2'>{t('products.products')}</p>
            </div>
            <h1 className='text-lg sm:text-xl lg:text-2xl text-gray-600 mt-2 sm:mt-0 font-medium'>{t('products.discount')}</h1>
          </div>
        </div>

        {/* Products Grid - Mobile First: 2 cards per row */}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6 mt-6'>
          {products.map((product) => (
            <Card key={product._id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductsClient