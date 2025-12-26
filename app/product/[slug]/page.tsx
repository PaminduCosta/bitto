import { Navbar } from '../../components'
import React from 'react'
import { getProductBySlug } from '@/app/lib/products'
import ProductPageClient from './ProductPageClient'

interface Props {
  params: {
    slug: string
  }
  searchParams: { [key: string]: string | string[] | undefined }
}

export const dynamic = 'force-dynamic'
export const revalidate = 0

const Page = async ({ params, searchParams }: Props) => {
  const product = await getProductBySlug(params.slug)

  if (!product) {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <h1 className='text-2xl font-bold'>Product not found</h1>
      </div>
    )
  }

  return (
    <ProductPageClient product={product} />
  )
}

export default Page
