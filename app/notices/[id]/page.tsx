"use client";

import useSWR from "swr";
import { ArrowLeft, Paperclip, Download } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function NoticeDetail() {
    const params = useParams();
    const { data: notice, error } = useSWR(params.id ? `/api/notices/${params.id}` : null, fetcher);

    if (error) return <div className="text-center py-20 text-red-500">데이터를 불러오는데 실패했습니다.</div>;
    if (!notice) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-12">
                <div className="animate-pulse space-y-4">
                    <div className="h-8 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-64 bg-gray-200 rounded"></div>
                </div>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <Link href="/notices" className="flex items-center text-gray-500 hover:text-blue-600 mb-6 transition-colors">
                <ArrowLeft size={20} className="mr-2" />
                목록으로 돌아가기
            </Link>

            <article className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden min-h-[400px]">
                <header className="p-8 border-b border-gray-100 bg-gray-50">
                    <div className="flex gap-2 mb-2">
                        {notice.isImportant && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-bold rounded">
                                중요
                            </span>
                        )}
                        <span className="text-gray-500 text-sm">
                            {(() => {
                                try {
                                    if (!notice.createdAt) return "";
                                    const d = new Date(notice.createdAt);
                                    return isNaN(d.getTime()) ? "" : d.toLocaleDateString();
                                } catch (e) { return ""; }
                            })()}
                        </span>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-900">{notice.title || "제목 없음"}</h1>
                </header>

                <div className="p-8 prose prose-slate max-w-none">
                    {notice.content ? (
                        <div
                            dangerouslySetInnerHTML={{ __html: notice.content }}
                            className="text-gray-700 leading-relaxed break-keep break-words [&>img]:max-w-full [&>img]:h-auto [&>img]:rounded-lg [&>img]:shadow-sm [&>img]:my-4"
                        />
                    ) : (
                        <p className="text-gray-400">내용이 없습니다.</p>
                    )}
                </div>

                {notice.attachments && notice.attachments.length > 0 && (
                    <div className="bg-gray-50 p-6 border-t border-gray-100">
                        <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                            <Paperclip size={16} />
                            첨부파일
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {notice.attachments.map((file: any) => (
                                <a
                                    key={file.id}
                                    href={file.url}
                                    download
                                    className="flex items-center p-3 bg-white border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-sm transition-all group"
                                >
                                    <div className="bg-blue-50 p-2 rounded-lg text-blue-600 mr-3 group-hover:bg-blue-100">
                                        <Download size={20} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                                        <p className="text-xs text-gray-500">{file.type}</p>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </article>
        </div>
    );
}
