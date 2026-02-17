'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import Image from 'next/image';

export default function AdminOrderPage({ params }) {
    const { id } = params;
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
                const config = {
                    headers: { Authorization: `Bearer ${adminInfo.token}` },
                };
                const { data } = await axios.get(`http://localhost:5000/api/orders`, config); // We need a get single order route or find in list
                // Since we didn't implement GetSingleOrder by ID explicitly in backend (my bad, I missed that specific route in orderRoutes.js), 
                // I will filter from the list or update backend. 
                // UPDATE: I can quickly implement the backend route or just filter client side for now if list is small. 
                // Better: I'll use the find logic here since I have the list route.
                const foundOrder = data.find(o => o._id === id);
                setOrder(foundOrder);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };
        fetchOrder();
    }, [id]);

    const updateStatusHandler = async (status) => {
        try {
            const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));
            const config = {
                headers: { Authorization: `Bearer ${adminInfo.token}` },
            };
            await axios.put(`http://localhost:5000/api/orders/${id}/status`, { status }, config);
            toast.success('Order updated');
            setOrder({ ...order, status });
        } catch (error) {
            toast.error('Error updating status');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!order) return <div>Order not found</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Order Details</h1>

            <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-6">
                    <div className="rounded-xl border border-gray-800 bg-gray-900 p-6">
                        <h2 className="mb-4 text-xl font-bold text-white">Customer Info</h2>
                        <div className="space-y-2 text-gray-400">
                            <p><strong className="text-white">Name:</strong> {order.customer.fullName}</p>
                            <p><strong className="text-white">Phone:</strong> {order.customer.phone}</p>
                            <p><strong className="text-white">Address:</strong> {order.customer.address}, {order.customer.city}</p>
                            {order.customer.notes && <p><strong className="text-white">Notes:</strong> {order.customer.notes}</p>}
                        </div>
                    </div>

                    <div className="rounded-xl border border-gray-800 bg-gray-900 p-6">
                        <h2 className="mb-4 text-xl font-bold text-white">Status</h2>
                        <div className="flex flex-wrap gap-2">
                            {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((status) => (
                                <button
                                    key={status}
                                    onClick={() => updateStatusHandler(status)}
                                    className={`rounded-full px-4 py-2 text-sm font-bold transition-all ${order.status === status
                                            ? 'bg-primary text-white scale-105 shadow-lg shadow-primary/25'
                                            : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                                        }`}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>
                        <p className="mt-4 text-sm text-gray-500">Current Status: <span className="text-white font-bold">{order.status}</span></p>
                    </div>
                </div>

                <div className="rounded-xl border border-gray-800 bg-gray-900 p-6 h-fit">
                    <h2 className="mb-4 text-xl font-bold text-white">Order Items</h2>
                    <div className="space-y-4">
                        {order.orderItems.map((item, index) => (
                            <div key={index} className="flex gap-4">
                                <div className="relative h-16 w-12 flex-shrink-0 overflow-hidden rounded bg-gray-800">
                                    <Image src={item.image} alt={item.title} fill className="object-cover" />
                                </div>
                                <div>
                                    <p className="font-bold text-white text-sm">{item.title}</p>
                                    <p className="text-xs text-gray-400">{item.isFramed ? 'Framed' : 'Poster'} x {item.qty}</p>
                                    <p className="text-xs text-primary">{item.price} dh</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 border-t border-gray-800 pt-4 flex justify-between items-center">
                        <span className="text-gray-400">Total Amount</span>
                        <span className="text-2xl font-bold text-white">{order.totalPrice} dh</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
