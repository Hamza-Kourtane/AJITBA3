'use client';

import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { ArrowLeft, Save, Upload } from 'lucide-react';
import Link from 'next/link';

export default function CreateProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        category: '',
        subcategory: '',
        image: '',
        priceWithoutFrame: 30,
        priceWithFrame: 89,
        description: '',
        isBestseller: false,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const uploadFileHandler = async (e) => {
        const file = e.target.files[0];
        const formData = new FormData();
        formData.append('image', file);

        try {
            const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${adminInfo.token}`,
                },
            };

            const { data } = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/upload`, formData, config);
            setFormData(prev => ({ ...prev, image: data }));
            toast.success('Image Uploaded Successfully');
        } catch (error) {
            console.error(error);
            toast.error('Image Upload Failed');
        }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${adminInfo.token}`,
                },
            };

            await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/products`, formData, config);
            toast.success('Product Created Successfully');
            router.push('/admin/products');
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Failed to create product');
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto pb-12">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/products"
                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-200 text-gray-500 transition-colors hover:bg-[#1A1A1A] hover:text-white"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-[#1A1A1A]">Add New Product</h1>
                        <p className="text-sm text-gray-500">Create a new entry in the catalog</p>
                    </div>
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Info */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="rounded-sm border border-gray-200 bg-white p-6 space-y-4 shadow-sm">
                        <h2 className="text-lg font-bold text-[#1A1A1A] mb-4">Basic Details</h2>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Product Title</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                                className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-[#1A1A1A] placeholder-gray-400 focus:border-[#B11226] focus:outline-none transition-colors"
                                placeholder="e.g. Porsche 911 GT3 RS"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Category</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-[#1A1A1A] focus:border-[#B11226] focus:outline-none transition-colors"
                                >
                                    <option value="">Select Category</option>
                                    <option value="Cars">Cars</option>
                                    <option value="Anime">Anime</option>
                                    <option value="Football">Football</option>
                                    <option value="UFC">UFC</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Subcategory</label>
                                <input
                                    type="text"
                                    name="subcategory"
                                    value={formData.subcategory}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-[#1A1A1A] placeholder-gray-400 focus:border-[#B11226] focus:outline-none transition-colors"
                                    placeholder="e.g. Porsche"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="4"
                                className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-[#1A1A1A] placeholder-gray-400 focus:border-[#B11226] focus:outline-none transition-colors"
                                placeholder="Product description..."
                            ></textarea>
                        </div>
                    </div>

                    <div className="rounded-sm border border-gray-200 bg-white p-6 space-y-4 shadow-sm">
                        <h2 className="text-lg font-bold text-[#1A1A1A] mb-4">Media</h2>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Product Image</label>
                            <div className="flex flex-col gap-4">
                                <input
                                    type="text"
                                    name="image"
                                    value={formData.image}
                                    readOnly
                                    required
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-gray-500 focus:outline-none"
                                    placeholder="Image path will appear here"
                                />
                                <div className="relative">
                                    <input
                                        type="file"
                                        id="image-file"
                                        onChange={uploadFileHandler}
                                        className="hidden"
                                    />
                                    <label
                                        htmlFor="image-file"
                                        className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 py-8 hover:bg-gray-100 transition-colors"
                                    >
                                        <Upload className="h-6 w-6 text-gray-400" />
                                        <span className="text-sm font-bold text-gray-500">Click to Upload Image</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <div className="rounded-sm border border-gray-200 bg-white p-6 space-y-4 shadow-sm">
                        <h2 className="text-lg font-bold text-[#1A1A1A] mb-4">Pricing</h2>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Base Price (No Frame)</label>
                            <div className="relative">
                                <input
                                    type="number"
                                    name="priceWithoutFrame"
                                    value={formData.priceWithoutFrame}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 pl-4 pr-12 py-3 text-[#1A1A1A] placeholder-gray-400 focus:border-[#B11226] focus:outline-none transition-colors"
                                />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">MAD</span>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Framed Price</label>
                            <div className="relative">
                                <input
                                    type="number"
                                    name="priceWithFrame"
                                    value={formData.priceWithFrame}
                                    onChange={handleChange}
                                    required
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 pl-4 pr-12 py-3 text-[#1A1A1A] placeholder-gray-400 focus:border-[#B11226] focus:outline-none transition-colors"
                                />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">MAD</span>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-sm border border-gray-200 bg-white p-6 space-y-4 shadow-sm">
                        <h2 className="text-lg font-bold text-[#1A1A1A] mb-4">Status</h2>

                        <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4">
                            <input
                                type="checkbox"
                                name="isBestseller"
                                id="isBestseller"
                                checked={formData.isBestseller}
                                onChange={handleChange}
                                className="h-4 w-4 rounded border-gray-300 bg-white text-[#B11226] focus:ring-[#B11226]"
                            />
                            <label htmlFor="isBestseller" className="text-sm font-medium text-[#1A1A1A] cursor-pointer select-none">
                                Mark as Bestseller
                            </label>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1A1A1A] py-4 text-sm font-bold uppercase tracking-widest text-white transition-all hover:bg-[#B11226] hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Creating...' : (
                            <>
                                <Save className="h-4 w-4" />
                                Save Product
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}