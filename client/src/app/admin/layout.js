'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, ShoppingBag, Package, LogOut, Menu, X } from 'lucide-react';

export default function AdminLayout({ children }) {
    const router = useRouter();
    const pathname = usePathname();
    const [authorized, setAuthorized] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        // Allow access to login page without auth check
        if (pathname === '/admin/login') {
            setAuthorized(true);
            return;
        }

        const adminInfo = localStorage.getItem('adminInfo');
        const adminData = adminInfo ? JSON.parse(adminInfo) : null;

        if (!adminData || adminData.role !== 'admin') {
            router.push('/admin/login');
        } else {
            setAuthorized(true);
        }
    }, [pathname, router]);

    const handleLogout = () => {
        if (window.confirm('End admin session?')) {
            localStorage.removeItem('adminInfo');
            router.push('/admin/login');
        }
    };

    // If on login page, render only children (the login form)
    if (pathname === '/admin/login') {
        return <>{children}</>;
    }

    if (!authorized) return null;

    const navItems = [
        { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Products', href: '/admin/products', icon: ShoppingBag },
        { name: 'Orders', href: '/admin/orders', icon: Package },
    ];

    return (
        <div className="min-h-screen bg-[#EAEAEA] text-[#1A1A1A] font-sans flex">
            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 w-full z-50 bg-[#F5F5F5] border-b border-gray-200 p-4 flex justify-between items-center">
                <span className="font-black uppercase tracking-widest text-sm">Admin Panel</span>
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-[#F5F5F5] border-r border-gray-200 transition-transform duration-300 md:relative md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} pt-20 md:pt-0`}>
                <div className="h-full flex flex-col p-6">
                    <div className="mb-10 px-2 hidden md:block">
                        <h2 className="text-2xl font-black uppercase tracking-tighter text-[#1A1A1A]">
                            Control <span className="text-[#B11226]">.</span>
                        </h2>
                        <p className="text-[9px] font-bold text-gray-500 uppercase tracking-[0.3em] mt-1">
                            System Administration
                        </p>
                    </div>

                    <nav className="flex-1 space-y-2">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname.startsWith(item.href);
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all ${isActive
                                        ? 'bg-[#1A1A1A] text-white shadow-lg'
                                        : 'text-gray-500 hover:bg-gray-200 hover:text-[#1A1A1A]'
                                        }`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <Icon className="h-4 w-4" />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 rounded-lg px-4 py-3 text-xs font-bold uppercase tracking-widest text-[#B11226] transition-all hover:bg-red-50"
                    >
                        <LogOut className="h-4 w-4" />
                        Disconnect
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-x-hidden pt-16 md:pt-0">
                {children}
            </main>
        </div>
    );
}