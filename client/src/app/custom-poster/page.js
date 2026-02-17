'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Upload, X } from 'lucide-react';
import Image from 'next/image';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function CustomPosterPage() {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [isFramed, setIsFramed] = useState(false);
    const [uploading, setUploading] = useState(false);
    const { addToCart } = useCart();

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const clearImage = () => {
        setImage(null);
        setPreview(null);
    };

    const handleAddToCart = async () => {
        if (!image) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('image', image);

        try {
            const { data: imagePath } = await axios.post('http://localhost:5000/api/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            // Create a temporary product object for the cart
            // We use a static ID or generate one for the cart item
            // In a real app we might create a DB record here or just pass the image path
            const customProduct = {
                _id: 'custom-' + Date.now(),
                title: 'Custom Poster',
                category: 'Custom',
                subcategory: 'User Upload',
                image: `http://localhost:5000${imagePath}`,
                priceWithoutFrame: 30, // Base price
                priceWithFrame: 89,
                isCustom: true,
            };

            addToCart(customProduct, 1, isFramed);
            setUploading(false);
            // Reset after adding
            clearImage();
        } catch (error) {
            console.error(error);
            toast.error('Failed to upload image');
            setUploading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 pt-32 pb-12">
            <div className="mx-auto max-w-2xl">
                <h1 className="mb-2 text-3xl font-bold text-white">Create Your Custom Poster</h1>
                <p className="mb-8 text-gray-400">Upload your favorite image and we'll print it for you.</p>

                <div className="rounded-2xl border border-gray-800 bg-gray-900/50 p-6 md:p-8">
                    {/* Upload Area */}
                    {!preview ? (
                        <label className="flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-gray-700 bg-gray-800/50 py-20 transition-colors hover:border-primary hover:bg-gray-800 cursor-pointer">
                            <div className="rounded-full bg-gray-700 p-4">
                                <Upload className="h-8 w-8 text-gray-300" />
                            </div>
                            <div className="text-center">
                                <p className="font-medium text-white">Click to upload image</p>
                                <p className="text-sm text-gray-500">JPG, PNG, High Quality (Recommended)</p>
                            </div>
                            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                        </label>
                    ) : (
                        <div className="relative overflow-hidden rounded-xl bg-black">
                            <button
                                onClick={clearImage}
                                className="absolute right-2 top-2 z-10 rounded-full bg-black/50 p-2 text-white hover:bg-red-500 transition-colors"
                            >
                                <X className="h-4 w-4" />
                            </button>
                            <div className={`relative mx-auto h-[400px] w-full max-w-sm ${isFramed ? 'p-4' : ''}`}>
                                {isFramed && (
                                    <div className="absolute inset-0 border-[12px] border-black pointer-events-none z-10"></div>
                                )}
                                <Image src={preview} alt="Preview" fill className="object-contain" />
                            </div>
                        </div>
                    )}

                    {/* Options */}
                    <div className="mt-8 space-y-6">
                        <div>
                            <label className="mb-3 block text-sm font-medium text-gray-300">Choose Option</label>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setIsFramed(false)}
                                    className={`flex-1 rounded-lg border p-3 text-center transition-all ${!isFramed
                                        ? 'border-primary bg-primary/10 text-primary ring-1 ring-primary'
                                        : 'border-gray-700 bg-gray-800 text-gray-400 hover:bg-gray-700'
                                        }`}
                                >
                                    Poster Only (30dh)
                                </button>
                                <button
                                    onClick={() => setIsFramed(true)}
                                    className={`flex-1 rounded-lg border p-3 text-center transition-all ${isFramed
                                        ? 'border-primary bg-primary/10 text-primary ring-1 ring-primary'
                                        : 'border-gray-700 bg-gray-800 text-gray-400 hover:bg-gray-700'
                                        }`}
                                >
                                    With Frame (89dh)
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            disabled={!image || uploading}
                            className="w-full rounded-full bg-primary py-4 text-lg font-bold text-white hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {uploading ? 'Uploading...' : 'Add to Cart'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
