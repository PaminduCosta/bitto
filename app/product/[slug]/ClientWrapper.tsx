'use client'

import ProductDetails from '../../components/ProductDetails'

export default function ClientWrapper({ product }: any) {
  return <ProductDetails product={product} />
}