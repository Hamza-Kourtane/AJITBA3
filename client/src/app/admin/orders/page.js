'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { Package, Eye, Truck, CheckCircle, XCircle, Clock } from 'lucide-react';
import { toast } from 'react-toastify';

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
                const config = {
                    headers: { Authorization: `Bearer ${adminInfo.token}` },
                };
                const { data } = await axios.get('http://localhost:5000/api/orders', config);
                setOrders(data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                toast.error('Failed to load orders');
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered': return 'bg-green-100 text-green-700 border-green-200';
            case 'Shipped': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'Processing': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'Cancelled': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Delivered': return CheckCircle;
            case 'Shipped': return Truck;
            case 'Processing': return Clock;
            case 'Cancelled': return XCircle;
            default: return Package;
        }
    };

    if (loading) return (
        <div className="flex h-screen items-center justify-center bg-[#EAEAEA]">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#1A1A1A] border-t-transparent"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#EAEAEA] p-6 md:p-12 text-[#1A1A1A]">
            {/* Header */}
            <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black uppercase tracking-tighter text-[#1A1A1A]">
                        Orders <span className="text-[#B11226] ">.</span>
                    </h1>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.4em] mt-2">
                        Global Transaction Log
                    </p>
                </div>
            </div>

            {/* Orders Table */}
            <div className="overflow-hidden rounded-sm border border-gray-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-100 bg-gray-50">
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500">Order ID</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500">Customer</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500">Date</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500">Total</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500 text-center">Status</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {orders.map((order) => {
                                const StatusIcon = getStatusIcon(order.status);
                                return (
                                    <tr key={order._id} className="group transition-colors hover:bg-gray-50">
                                        <td className="px-8 py-5">
                                            <span className="font-mono text-xs font-bold text-[#1A1A1A]">#{order._id.substring(order._id.length - 6).toUpperCase()}</span>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-[#1A1A1A]">{order.customer.fullName}</span>
                                                <span className="text-xs text-gray-500">{order.customer.email}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className="text-xs font-medium text-gray-600">
                                                {new Date(order.createdAt).toLocaleDateString()}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className="font-mono text-sm font-bold text-[#1A1A1A]">{order.totalPrice} <span className="text-[9px] text-gray-500">MAD</span></span>
                                        </td>
                                        <td className="px-8 py-5 text-center">
                                            <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 ${getStatusColor(order.status)}`}>
                                                <StatusIcon className="h-3 w-3" />
                                                <span className="text-[9px] font-bold uppercase tracking-wider">{order.status}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex justify-end">
                                                <Link
                                                    href={`/admin/orders/${order._id}`}
                                                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-all hover:bg-[#1A1A1A] hover:text-white"
                                                    title="View Details"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
                {orders.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                        <Package className="h-12 w-12 mb-4 opacity-20" />
                        <p className="text-[10px] font-black uppercase tracking-widest">No orders found</p>
                    </div>
                )}
            </div>
        </div>
    );
}
