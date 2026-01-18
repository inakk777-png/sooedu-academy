"use client";

import { useState, useEffect } from "react";
import { X, Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface PopupProps {
    id: string;
    title: string;
    content: string;
    isActive: boolean;
}

export function PopupModal({ id, title, content, isActive }: PopupProps) {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        // Check local storage to see if user hid this popup
        const isHidden = localStorage.getItem(`hide_popup_${id}`);
        if (isActive && !isHidden) {
            setIsOpen(true);
        }
    }, [id, isActive]);

    const handleClose = () => {
        setIsOpen(false);
    };

    const handleHideToday = () => {
        // Logic to hide for 24h could go here, for now just hide permanently for session
        localStorage.setItem(`hide_popup_${id}`, "true");
        setIsOpen(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden max-h-[80vh] flex flex-col"
                    >
                        {/* Header */}
                        <div className="bg-slate-900 px-6 py-4 flex justify-between items-center shrink-0">
                            <h3 className="text-white font-bold text-lg flex items-center gap-2">
                                <Bell className="text-yellow-500" size={20} />
                                {title}
                            </h3>
                            <button
                                onClick={handleClose}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-6 overflow-y-auto">
                            <div
                                className="prose prose-sm max-w-none text-gray-600 leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: content }}
                            />
                        </div>

                        {/* Footer / Actions */}
                        <div className="px-6 py-4 bg-gray-50 flex justify-between items-center border-t border-gray-100 shrink-0">
                            <button
                                onClick={handleHideToday}
                                className="text-sm text-gray-500 hover:text-gray-800 underline"
                            >
                                오늘 하루 보지 않기
                            </button>
                            <button
                                onClick={handleClose}
                                className="bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors font-medium text-sm"
                            >
                                닫기
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
