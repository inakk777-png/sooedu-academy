"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
    { name: "학원 소개", href: "/about" },
    { name: "공지사항", href: "/notices" },
    { name: "상담 문의", href: "/contact" },
    { name: "블로그", href: "https://blog.naver.com/soo68111" },
    { name: "유튜브", href: "https://www.youtube.com/channel/UCY93oGJ5W7R7o99xMtQ1LiQ" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between md:justify-start items-center h-16">
                    {/* Logo Section */}
                    <Link href="/" className="flex items-center space-x-2 mr-8">
                        <div className="relative w-8 h-8 md:w-10 md:h-10">
                            <Image
                                src="/logo.png"
                                alt="Soo Edu Logo"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <span className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
                            Soo Edu 수에듀학원
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex space-x-8 ml-auto">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                target={item.href.startsWith("http") ? "_blank" : undefined}
                                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                className="text-gray-700 hover:text-blue-900 font-medium transition-colors duration-200"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Mobile Horizontal Nav (Always Visible on Mobile) */}
            <div className="md:hidden border-t border-gray-100 bg-white">
                <div className="flex justify-between px-1 h-12 items-center w-full">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="text-sm font-bold text-slate-800 hover:text-blue-900 px-1.5 whitespace-nowrap"
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}
