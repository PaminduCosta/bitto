'use client';

import { useState } from 'react';
import { FiUpload, FiX } from 'react-icons/fi';

interface ImageUploadProps {
    images: string[];
    onChange: (images: string[]) => void;
    maxImages?: number;
}

export default function ImageUpload({ images, onChange, maxImages = 5 }: ImageUploadProps) {
    const [uploading, setUploading] = useState(false);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        setUploading(true);

        try {
            // Convert files to base64 for demo purposes
            // In production, you'd upload to a cloud service (Cloudinary, S3, etc.)
            const uploadedImages: string[] = [];

            for (let i = 0; i < files.length && images.length + uploadedImages.length < maxImages; i++) {
                const file = files[i];
                const reader = new FileReader();

                const base64 = await new Promise<string>((resolve) => {
                    reader.onloadend = () => resolve(reader.result as string);
                    reader.readAsDataURL(file);
                });

                uploadedImages.push(base64);
            }

            onChange([...images, ...uploadedImages]);
        } catch (error) {
            console.error('Upload failed:', error);
            alert('Failed to upload images');
        } finally {
            setUploading(false);
        }
    };

    const removeImage = (index: number) => {
        const newImages = images.filter((_, i) => i !== index);
        onChange(newImages);
    };

    return (
        <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700">
                Product Images (Max {maxImages})
            </label>

            {/* Image Grid */}
            <div className="grid grid-cols-3 gap-4">
                {images.map((image, index) => (
                    <div key={index} className="relative group">
                        <img
                            src={image}
                            alt={`Product ${index + 1}`}
                            className="w-full h-32 object-cover rounded-lg border border-gray-300"
                        />
                        <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <FiX size={16} />
                        </button>
                    </div>
                ))}

                {/* Upload Button */}
                {images.length < maxImages && (
                    <label className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#106EBE] transition-colors">
                        <FiUpload className="text-gray-400 mb-2" size={24} />
                        <span className="text-sm text-gray-600">
                            {uploading ? 'Uploading...' : 'Upload Image'}
                        </span>
                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleFileChange}
                            disabled={uploading}
                            className="hidden"
                        />
                    </label>
                )}
            </div>

            <p className="text-xs text-gray-500">
                Note: In production, images should be uploaded to a cloud service (Cloudinary, AWS S3, etc.)
            </p>
        </div>
    );
}
