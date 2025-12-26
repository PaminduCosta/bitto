import ProductForm from '@/app/components/admin/ProductForm';

export default function EditProductPage({ params }: { params: { id: string } }) {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Edit Product</h1>
                <p className="text-gray-600 mt-1">Update product information</p>
            </div>

            <ProductForm productId={params.id} />
        </div>
    );
}
