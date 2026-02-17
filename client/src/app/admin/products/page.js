'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { Plus, Edit3, Trash2, Box } from 'lucide-react';
import { toast } from 'react-toastify';

export default function AdminProductsPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/products`);
            setProducts(data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const deleteHandler = async (id) => {
        if (window.confirm('Confirm product decommissioning? This action is permanent.')) {
            try {
                const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
                const config = {
                    headers: { Authorization: `Bearer ${adminInfo.token}` },
                };
                await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`, config);
                toast.success('Inventory Updated');
                fetchProducts();
            } catch (error) {
                toast.error('Deletion failed');
            }
        }
    };

    if (loading) return (
        <div className="flex h-screen items-center justify-center bg-[#0a0a0a]">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-red-600 border-t-transparent"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#EAEAEA] p-6 md:p-12 text-[#1A1A1A]">
            {/* Header Section */}
            <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black uppercase tracking-tighter text-[#1A1A1A]">
                        Inventory <span className="text-[#B11226] ">.</span>
                    </h1>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.4em] mt-2">
                        Product Management & Stock Control
                    </p>
                </div>

                <Link
                    href="/admin/products/create"
                    className="flex items-center gap-3 rounded-xl bg-[#1A1A1A] px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-white transition-all hover:bg-[#B11226] hover:shadow-lg"
                >
                    <Plus className="h-4 w-4" />
                    Add New Entry
                </Link>
            </div>

            {/* Table Container */}
            <div className="overflow-hidden rounded-sm border border-gray-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-100 bg-gray-50">
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500">Asset</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500">Classification</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500 text-center">Pricing</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {products.map((product) => (
                                <tr key={product._id} className="group transition-colors hover:bg-gray-50">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-6">
                                            <div className="h-16 w-12 flex-shrink-0 overflow-hidden rounded-sm border border-gray-200 bg-gray-100 transition-transform group-hover:scale-105">
                                                <img
                                                    src={product.image}
                                                    alt={product.title}
                                                    className="h-full w-full object-cover saturate-0 group-hover:saturate-100 transition-all duration-300"
                                                />
                                            </div>
                                            <div>
                                                <p className="text-sm font-black uppercase tracking-tight text-[#1A1A1A] group-hover:text-[#B11226] transition-colors">
                                                    {product.title}
                                                </p>
                                                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                                                    ID: {product._id.substring(product._id.length - 8).toUpperCase()}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-black uppercase text-gray-800 tracking-wider">{product.category}</span>
                                            <span className="text-[10px] font-medium text-gray-500">{product.subcategory}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-center">
                                        <div className="inline-flex flex-col items-center px-4 py-1 rounded-full bg-gray-100 border border-gray-200">
                                            <span className="text-xs font-mono font-bold text-[#1A1A1A]">{product.priceWithoutFrame} <span className="text-[8px] text-gray-500">MAD</span></span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex justify-end gap-2">
                                            <Link
                                                href={`/admin/products/${product._id}/edit`}
                                                className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-400 transition-all hover:bg-[#1A1A1A] hover:text-white"
                                                title="Edit Product"
                                            >
                                                <Edit3 className="h-4 w-4" />
                                            </Link>
                                            <button
                                                onClick={() => deleteHandler(product._id)}
                                                className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-400 transition-all hover:bg-[#B11226] hover:text-white"
                                                title="Delete Product"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {products.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                        <Box className="h-12 w-12 mb-4 opacity-20" />
                        <p className="text-[10px] font-black uppercase tracking-widest">No assets registered in catalog</p>
                    </div>
                )}
            </div>
        </div>
    );
}