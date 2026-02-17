'use client';

import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

export default function AdminLoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post('http://localhost:5000/api/admin/login', { username, password });
            localStorage.setItem('adminInfo', JSON.stringify(data));
            router.push('/admin/dashboard');
        } catch (error) {
            toast.error('Invalid username or password');
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center bg-[#0a0a0a] px-4 overflow-hidden">
            {/* Background Decorative Element - Matching the Porsche Red Accents */}
            <div className="absolute top-[-10%] left-[-10%] h-[40%] w-[40%] rounded-full bg-red-900/10 blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] h-[40%] w-[40%] rounded-full bg-red-900/10 blur-[120px]"></div>

            <div className="relative w-full max-w-[420px]">
                {/* Brand Logo/Title Area */}
                <div className="mb-12 text-center">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-red-600 mb-2">Secure Access</h2>
                    <h1 className="text-5xl font-black uppercase tracking-tighter text-white">
                        CORE<span className="text-red-600">.</span>
                    </h1>
                </div>

                <div className="rounded-3xl border border-white/5 bg-[#111111]/80 p-10 shadow-2xl backdrop-blur-xl">
                    <form onSubmit={handleLogin} className="space-y-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Identity</label>
                            <input
                                type="text"
                                placeholder="Username"
                                className="w-full border-b border-white/10 bg-transparent py-3 text-white placeholder:text-gray-700 focus:border-red-600 focus:outline-none transition-colors"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>
                        
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Security Code</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full border-b border-white/10 bg-transparent py-3 text-white placeholder:text-gray-700 focus:border-red-600 focus:outline-none transition-colors"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="group relative w-full overflow-hidden rounded-xl bg-white py-4 font-black uppercase tracking-widest text-black transition-all hover:bg-red-600 hover:text-white"
                        >
                            <span className="relative z-10 text-xs">Authorize Entry</span>
                            <div className="absolute inset-0 translate-y-full bg-red-700 transition-transform group-hover:translate-y-0"></div>
                        </button>
                    </form>
                </div>

                {/* Footer Note */}
                <p className="mt-8 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-gray-600">
                    Proprietary System &copy; 2026
                </p>
            </div>
        </div>
    );
}