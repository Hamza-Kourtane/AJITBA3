'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';

export default function AdminDashboard() {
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
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) return (
        <div className="flex h-screen items-center justify-center bg-[#0a0a0a]">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-red-600 border-t-transparent"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#EAEAEA] p-8 font-sans text-[#1A1A1A]">
            {/* Header Section */}
            <div className="mb-10 flex items-end justify-between">
                <div>
                    <h1 className="text-4xl font-black uppercase tracking-tighter text-[#1A1A1A]">
                        Management <span className="text-[#B11226]">.</span>
                    </h1>
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">Overview & Logistics</p>
                </div>
                <div className="text-right">
                    <p className="text-xs font-bold text-gray-600 uppercase">System Status</p>
                    <p className="text-sm text-green-600 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-green-600 animate-pulse"></span> Operational
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 mb-12">
                <div className="group relative overflow-hidden rounded-sm border border-gray-200 bg-white p-8 transition-all hover:border-[#B11226]/50 hover:shadow-lg">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500">Total Volume</h3>
                    <p className="mt-4 text-4xl font-black tracking-tight text-[#1A1A1A]">{orders.length}</p>
                    <div className="absolute -bottom-2 -right-2 text-6xl font-black text-gray-100 transition-all group-hover:text-[#B11226]/10">ORD</div>
                </div>

                <div className="group relative overflow-hidden rounded-sm border border-gray-200 bg-white p-8 transition-all hover:border-[#B11226]/50 hover:shadow-lg">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500">Gross Revenue</h3>
                    <p className="mt-4 text-4xl font-black tracking-tight text-[#1A1A1A]">
                        {orders.reduce((acc, order) => acc + (order.totalPrice || 0), 0)} <span className="text-lg font-normal text-gray-400">MAD</span>
                    </p>
                    <div className="absolute -bottom-2 -right-2 text-6xl font-black text-gray-100 transition-all group-hover:text-[#B11226]/10">REV</div>
                </div>

                <div className="group relative overflow-hidden rounded-sm border border-gray-200 bg-white p-8 transition-all hover:border-[#B11226]/50 hover:shadow-lg">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500">Active Queue</h3>
                    <p className="mt-4 text-4xl font-black tracking-tight text-[#B11226]">
                        {orders.filter(o => o.status === 'Pending').length}
                    </p>
                    <div className="absolute -bottom-2 -right-2 text-6xl font-black text-gray-100 transition-all group-hover:text-[#B11226]/10">PEN</div>
                </div>
            </div>

            {/* Table Section */}
            <div className="rounded-sm border border-gray-200 bg-white p-1 overflow-hidden shadow-sm">
                <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-lg font-bold tracking-tight text-[#1A1A1A]">Recent Transactions</h2>
                    <button className="text-xs font-bold uppercase tracking-widest text-[#B11226] hover:text-black transition-colors">View Full Archive</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                            <tr>
                                <th className="px-8 py-4 font-black">Trace ID</th>
                                <th className="px-8 py-4 font-black">Client</th>
                                <th className="px-8 py-4 font-black">Timestamp</th>
                                <th className="px-8 py-4 font-black text-right">Amount</th>
                                <th className="px-8 py-4 font-black text-center">Status</th>
                                <th className="px-8 py-4 font-black text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {orders.slice(0, 8).map((order) => (
                                <tr key={order._id} className="group hover:bg-gray-50 transition-colors">
                                    <td className="whitespace-nowrap px-8 py-5 font-mono text-[11px] text-gray-500 group-hover:text-[#B11226]">
                                        #{order._id.substring(order._id.length - 6).toUpperCase()}
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="font-bold text-[#1A1A1A]">{order.customer.fullName}</div>
                                        <div className="text-[10px] text-gray-400 uppercase tracking-tighter">Verified Buyer</div>
                                    </td>
                                    <td className="px-8 py-5 text-gray-500">
                                        {new Date(order.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                                    </td>
                                    <td className="px-8 py-5 text-right font-black text-[#1A1A1A]">
                                        {order.totalPrice} <span className="text-[10px] text-gray-400">MAD</span>
                                    </td>
                                    <td className="px-8 py-5 text-center">
                                        <span className={`inline-block w-24 rounded-full py-1 text-[10px] font-black uppercase tracking-widest border ${order.status === 'Delivered'
                                                ? 'border-green-200 bg-green-50 text-green-700'
                                                : 'border-red-200 bg-red-50 text-red-700'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-center">
                                        <Link
                                            href={`/admin/orders/${order._id}`}
                                            className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-gray-100 text-gray-400 hover:bg-[#1A1A1A] hover:text-white transition-all"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}