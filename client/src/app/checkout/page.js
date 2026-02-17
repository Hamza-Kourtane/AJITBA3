'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { Truck, CheckCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';

// Duplicate pricing logic for safety/display (Ideally shared)
const PRICING = {
    noFrame: { 1: 30, 2: 55, 3: 75, 4: 99, 5: 120, 6: 140, 7: 160, 8: 180, 9: 205, 10: 230 },
    framed: { 1: 89, 2: 170, 3: 249, 4: 329, 5: 399, 6: 469, 7: 539, 8: 599, 9: 679, 10: 749 }
};

const calculateItemPrice = (qty, isFramed) => {
    const table = isFramed ? PRICING.framed : PRICING.noFrame;
    if (table[qty]) return table[qty];
    const maxTier = 10;
    const basePrice = table[maxTier];
    const unitPriceLast = basePrice / maxTier;
    const excess = qty - maxTier;
    return basePrice + (excess * unitPriceLast);
};


export default function CheckoutPage() {
    const { cart, cartTotal, clearCart } = useCart();
    const router = useRouter();
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        city: '',
        address: '',
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Construct Order Items with PRECISE calculated price
            const orderItems = cart.map(item => {
                const lineTotal = calculateItemPrice(item.qty, item.isFramed);
                const unitPrice = lineTotal / item.qty; // Effective unit price
                return {
                    product: item.product,
                    title: item.title,
                    qty: item.qty,
                    image: item.image,
                    isFramed: item.isFramed,
                    price: unitPrice // Backend expects unit price, or we can just send total. Schema says 'price' (usually unit).
                };
            });

            const orderData = {
                orderItems,
                customer: {
                    fullName: formData.fullName,
                    phone: formData.phone,
                    city: formData.city,
                    address: formData.address,
                },
                totalPrice: cartTotal,
            };

            const res = await axios.post('http://localhost:5000/api/orders', orderData);

            if (res.status === 201) {
                clearCart();
                setSuccess(true);
                toast.success('Order placed successfully!');
                // Optional: Redirect after delay
                // setTimeout(() => router.push('/shop'), 3000);
            }
        } catch (error) {
            console.error(error);
            toast.error('Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="container mx-auto px-6 py-24 text-center">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <CheckCircle className="h-10 w-10" />
                </div>
                <h1 className="mb-4 text-4xl font-black uppercase tracking-tighter text-[#1A1A1A]">Order Confirmed</h1>
                <p className="mb-8 text-gray-500">Thank you for your purchase. We will contact you shortly.</p>
                <button
                    onClick={() => router.push('/')}
                    className="rounded-full bg-[#1A1A1A] px-8 py-3 font-bold text-white hover:bg-gray-800 transition-colors"
                >
                    Return Home
                </button>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-6 py-24 text-center">
                <h1 className="mb-4 text-3xl font-bold">Your Cart is Empty</h1>
                <button onClick={() => router.push('/shop')} className="text-primary hover:underline">Go Shopping</button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="mb-12 text-3xl font-black uppercase tracking-widest text-[#1A1A1A] border-b border-gray-200 pb-4">Secure Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Form */}
                <div>
                    <h2 className="mb-6 text-lg font-bold uppercase tracking-wider text-gray-800">Delivery Information</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                required
                                value={formData.fullName}
                                onChange={handleChange}
                                className="w-full border-b-2 border-gray-200 bg-transparent py-3 focus:border-[#1A1A1A] focus:outline-none transition-colors"
                                placeholder="Enter your full name"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                required
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full border-b-2 border-gray-200 bg-transparent py-3 focus:border-[#1A1A1A] focus:outline-none transition-colors"
                                placeholder="+212 6..."
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-500 mb-2">City</label>
                            <input
                                type="text"
                                name="city"
                                required
                                value={formData.city}
                                onChange={handleChange}
                                className="w-full border-b-2 border-gray-200 bg-transparent py-3 focus:border-[#1A1A1A] focus:outline-none transition-colors"
                                placeholder="Casablanca, Rabat..."
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Address</label>
                            <textarea
                                name="address"
                                required
                                value={formData.address}
                                onChange={handleChange}
                                rows="3"
                                className="w-full border-b-2 border-gray-200 bg-transparent py-3 focus:border-[#1A1A1A] focus:outline-none transition-colors resize-none"
                                placeholder="Street address, apartment, etc."
                            ></textarea>
                        </div>

                        <div className="pt-6">
                            <h2 className="mb-4 text-lg font-bold uppercase tracking-wider text-gray-800">Payment Method</h2>
                            <div className="flex items-center gap-4 p-4 border rounded-lg bg-gray-50 border-gray-200">
                                <div className="h-4 w-4 rounded-full border-4 border-[#B11226]"></div>
                                <div>
                                    <span className="block font-bold text-[#1A1A1A]">Cash on Delivery</span>
                                    <span className="text-xs text-gray-500">Pay when you receive your order</span>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-5 text-lg font-black uppercase tracking-widest text-white transition-all ${loading ? 'bg-gray-400' : 'bg-[#B11226] hover:bg-red-800 shadow-xl'}`}
                        >
                            {loading ? 'Processing...' : `Confirm Order - ${cartTotal} dh`}
                        </button>
                    </form>
                </div>

                {/* Summary */}
                <div className="bg-gray-50 p-8 h-fit rounded-sm">
                    <h2 className="mb-6 text-lg font-bold uppercase tracking-wider text-gray-800">Order Summary</h2>

                    <div className="space-y-4 mb-8">
                        {cart.map((item) => (
                            <div key={`${item.product}-${item.isFramed}`} className="flex gap-4 items-start">
                                <div className="relative h-20 w-16 bg-gray-200 flex-shrink-0">
                                    {/* Ideally use Image component but for list snippet simple img is fine or Next Image */}
                                    <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                                    <span className="absolute -top-2 -right-2 h-5 w-5 bg-[#1A1A1A] text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                                        {item.qty}
                                    </span>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-sm text-[#1A1A1A] line-clamp-2">{item.title}</h3>
                                    <p className="text-xs text-gray-500 uppercase tracking-wide mt-1">
                                        {item.isFramed ? 'With Frame' : 'Poster Only'}
                                    </p>
                                </div>
                                <div className="font-bold text-sm text-[#1A1A1A]">
                                    {calculateItemPrice(item.qty, item.isFramed)} dh
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-gray-200 pt-6 space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Subtotal</span>
                            <span className="font-bold text-[#1A1A1A]">{cartTotal} dh</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Shipping</span>
                            <span className="font-bold text-green-600 uppercase tracking-wider">Free</span>
                        </div>
                        <div className="flex justify-between text-xl font-black mt-4 pt-4 border-t border-gray-200">
                            <span className="text-[#1A1A1A]">Total</span>
                            <span className="text-[#B11226]">{cartTotal} dh</span>
                        </div>
                    </div>

                    <div className="mt-8 flex items-center justify-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                        <Truck className="h-4 w-4" />
                        <span>Free Delivery All Morocco</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
