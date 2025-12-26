import dbConnect from '@/app/lib/mongodb';
import Product from '@/app/models/Product';
import { getStaticProduct, getAllStaticProducts, StaticProductData } from '@/app/data/products';

export interface MergedProduct extends StaticProductData {
    _id: string;
    price: number;
    salePrice?: number;
    stock: number;
    isActive: boolean;
    isFeatured: boolean;
    sku: string;
    // Add other dynamic fields as needed
}

export async function getProductBySlug(slug: string): Promise<MergedProduct | null> {
    await dbConnect();

    // 1. Fetch dynamic data from MongoDB
    const dbProduct = await Product.findOne({ slug }).lean();

    if (!dbProduct) {
        return null;
    }

    // 2. Fetch static data
    const staticData = getStaticProduct(slug);

    if (!staticData) {
        console.warn(`Static data not found for product slug: ${slug}`);
        // Return partial data or null depending on requirement. 
        // For now, returning what we have from DB plus placeholders if needed, 
        // but ideally static data should exist.
        return {
            ...dbProduct,
            id: dbProduct._id.toString(),
            description: '',
            shortDescription: '',
            images: [],
            tags: [],
            category: 'Uncategorized', // You might want to fetch category name from DB reference
        } as MergedProduct;
    }

    // 3. Merge
    return {
        ...staticData,
        ...dbProduct,
        _id: dbProduct._id.toString(),
        id: dbProduct._id.toString(), // Prefer DB ID
    };
}

export async function getAllProducts(): Promise<MergedProduct[]> {
    await dbConnect();

    const dbProducts = await Product.find({}).lean();
    const mergedProducts: MergedProduct[] = [];

    for (const dbProduct of dbProducts) {
        const staticData = getStaticProduct(dbProduct.slug);

        if (staticData) {
            mergedProducts.push({
                ...staticData,
                ...dbProduct,
                _id: dbProduct._id.toString(),
                id: dbProduct._id.toString(),
            });
        } else {
            // Handle missing static data gracefully
            mergedProducts.push({
                ...dbProduct,
                id: dbProduct._id.toString(),
                description: '',
                shortDescription: '',
                images: [],
                tags: [],
                category: 'Uncategorized',
                name: dbProduct.name, // DB has name
                slug: dbProduct.slug,
            } as MergedProduct);
        }
    }

    return mergedProducts;
}
