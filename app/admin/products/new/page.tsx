import ProductForm from '@/app/components/admin/ProductForm';

export default function NewProductPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Add New Product</h1>
                <p className="text-gray-600 mt-1">Create a new product in your catalog</p>
            </div>

            <ProductForm />
        </div>
    );
}
