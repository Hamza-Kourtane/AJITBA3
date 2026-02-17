'use client';

import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, AlertCircle } from 'lucide-react';

export default function CartPage() {
    const { cart, removeFromCart, cartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <h1 className="mb-4 text-3xl font-bold text-white">Your Cart is Empty</h1>
                <p className="mb-8 text-gray-400">Looks like you haven't added any posters yet.</p>
                <Link href="/shop" className="rounded-full bg-primary px-8 py-3 font-bold text-white hover:bg-red-600 transition-colors">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 pt-32 pb-12"> {/* Added pt-32 */}
            <h1 className="mb-8 text-3xl font-bold tracking-tight text-white">Shopping Cart</h1>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    {cart.map((item) => (
                        <div key={`${item.product}-${item.isFramed}`} className="flex gap-4 rounded-xl border border-gray-800 bg-card p-4">
                            <div className="relative h-24 w-16 flex-shrink-0 overflow-hidden rounded bg-gray-900">
                                <Image src={item.image} alt={item.title} fill className="object-cover" />
                            </div>

                            <div className="flex flex-1 flex-col justify-between">
                                <div className="flex justify-between">
                                    <div>
                                        <h3 className="font-bold text-white line-clamp-1">{item.title}</h3>
                                        <div className="text-sm text-gray-400 mt-1 space-y-1">
                                            <p><span className="text-gray-500">Category:</span> {item.category}</p>
                                            <p><span className="text-gray-500">Type:</span> {item.isFramed ? 'With Frame' : 'Poster Only'}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-medium text-white text-lg">
                                            {(item.qty * (item.isFramed ? 89 : 30))} dh
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {item.isFramed ? '89' : '30'} dh / unit
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-sm text-gray-400">
                                        <span>Qty: {item.qty}</span>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.product, item.isFramed)}
                                        className="text-red-500 hover:text-red-400 transition-colors"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="h-fit rounded-xl border border-gray-800 bg-card p-6">
                    <h2 className="mb-4 text-xl font-bold text-white">Order Summary</h2>

                    <div className="space-y-2 border-b border-gray-800 pb-4 text-sm">
                        <div className="flex justify-between text-gray-400">
                            <span>Subtotal</span>
                            <span>{cartTotal} dh</span>
                        </div>
                        <div className="flex justify-between text-green-400">
                            <span>Discount</span>
                            <span>Applied (Bundle)</span>
                        </div>
                        <div className="flex justify-between text-gray-400">
                            <span>Delivery</span>
                            <span className="text-green-500 font-bold">FREE</span>
                        </div>
                    </div>

                    <div className="my-4 flex justify-between text-xl font-bold text-white">
                        <span>Total</span>
                        <span>{cartTotal} dh</span>
                    </div>

                    <div className="mb-6 rounded bg-yellow-900/20 p-3 text-xs text-yellow-200 flex gap-2">
                        <AlertCircle className="h-4 w-4 flex-shrink-0" />
                        <p>Cash on Delivery available. Free shipping included.</p>
                    </div>

                    <Link
                        href="/checkout"
                        className="block w-full rounded-full bg-primary py-3 text-center font-bold text-white hover:bg-red-600 transition-colors"
                    >
                        Proceed to Checkout
                    </Link>
                </div>
            </div>
        </div>
    );
}
