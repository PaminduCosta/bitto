import { client } from '@/sanity/lib/client'
import { groq } from 'next-sanity'
import ProductsClient from './Products'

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

const ProductsServer = async () => {
  try {
    const products = await client.fetch(
      groq`*[_type=="product"] {
        _id,
        name,
        price,
        slug,
        images
      }`
    )
    
    return <ProductsClient products={products || []} />
  } catch (error) {
    console.error('Error fetching products:', error)
    return <ProductsClient products={[]} />
  }
}

export default ProductsServer
