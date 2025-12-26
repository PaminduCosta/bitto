'use client'

import { Navbar } from '../../components'
import ClientWrapper from './ClientWrapper'

const ProductPageClient = ({ product }: { product: any }) => {
  return (
    <>
      <Navbar />
      <ClientWrapper product={product} />
    </>
  )
}

export default ProductPageClient
