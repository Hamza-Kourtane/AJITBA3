import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function OrderSuccessPage() {
    return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
            <div className="mb-6 rounded-full bg-green-500/20 p-6 text-green-500">
                <CheckCircle className="h-16 w-16" />
            </div>
            <h1 className="mb-2 text-4xl font-bold tracking-tight text-white">Order Confirmed!</h1>
            <p className="mb-8 max-w-md text-gray-400">
                Thank you for your order. We have received it and will contact you shortly via WhatsApp/Phone to confirm delivery.
            </p>
            <Link
                href="/"
                className="rounded-full bg-white px-8 py-3 font-bold text-black hover:bg-gray-200 transition-colors"
            >
                Back to Home
            </Link>
        </div>
    );
}
