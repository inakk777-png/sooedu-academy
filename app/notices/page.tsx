"use client";

import Link from "next/link";
import useSWR from "swr";
import { ChevronRight, Calendar, FileText } from "lucide-react";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function NoticesPage() {
    const { data: notices, error } = useSWR("/api/notices", fetcher);

    if (error || (notices && notices.error)) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-12">
                <h1 className="text-3xl font-bold mb-8 text-slate-900">공지사항</h1>
                <div className="p-12 text-center text-red-500 bg-red-50 rounded-xl border border-red-100">
                    공지사항을 불러오는 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.
                </div>
            </div>
        );
    }

    if (!notices) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-12">
                <h1 className="text-3xl font-bold mb-8 text-slate-900">공지사항</h1>
                <div className="animate-pulse space-y-4">
                    <div className="h-12 bg-gray-200 rounded"></div>
                    <div className="h-12 bg-gray-200 rounded"></div>
                    <div className="h-12 bg-gray-200 rounded"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex items-end justify-between mb-8 text-black">
                <h1 className="text-3xl font-bold text-slate-900 ">공지사항</h1>
                <p className="text-gray-500">수에듀학원의 새로운 소식을 확인하세요.</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="divide-y divide-gray-100">
                    {notices.map((notice: any) => (
                        <Link
                            href={`/notices/${notice.id}`}
                            key={notice.id}
                            className="block p-6 hover:bg-gray-50 transition-colors cursor-pointer group"
                        >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-3">
                                        {notice.isImportant && (
                                            <span className="flex-shrink-0 bg-red-100 text-red-600 text-sm px-3 py-1 rounded-full font-bold">
                                                중요
                                            </span>
                                        )}
                                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                                            {notice.title}
                                        </h2>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 flex-shrink-0 mt-2 md:mt-0">
                                    {notice.attachments && notice.attachments.length > 0 && (
                                        <div className="flex items-center text-blue-500 text-sm font-medium bg-blue-50 px-3 py-1 rounded-lg">
                                            <FileText size={16} className="mr-1.5" />
                                            <span>첨부파일</span>
                                        </div>
                                    )}
                                    <div className="flex items-center text-gray-500 font-medium text-base sm:text-lg">
                                        <Calendar size={18} className="mr-2 text-gray-400" />
                                        {new Date(notice.createdAt).toLocaleDateString()}
                                    </div>
                                    <ChevronRight className="text-gray-300 group-hover:text-blue-600 transition-colors" />
                                </div>
                            </div>
                        </Link>
                    ))}
                    {notices.length === 0 && (
                        <div className="p-12 text-center text-gray-500">
                            등록된 공지사항이 아직 없습니다.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
