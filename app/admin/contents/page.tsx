"use client";

import useSWR, { mutate } from "swr";
import { useState } from "react";
import { Trash2, Youtube, FileText, Plus, ExternalLink } from "lucide-react";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function ContentManager() {
    const { data: contents } = useSWR("/api/contents", fetcher);
    const [isCreating, setIsCreating] = useState(false);

    // Initial State
    const [formData, setFormData] = useState({
        type: "YOUTUBE",
        title: "",
        url: "",
        thumbnailUrl: "",
        publishedAt: new Date().toISOString().split('T')[0] // YYYY-MM-DD
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await fetch("/api/contents", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });
        alert("콘텐츠가 등록되었습니다.");
        // Reset form
        setFormData({
            type: "YOUTUBE",
            title: "",
            url: "",
            thumbnailUrl: "",
            publishedAt: new Date().toISOString().split('T')[0]
        });
        setIsCreating(false);
        mutate("/api/contents");
    };

    const handleDelete = async (id: number) => {
        if (!confirm("정말 삭제하시겠습니까?")) return;
        await fetch(`/api/contents/${id}`, { method: "DELETE" });
        mutate("/api/contents");
    };

    if (!contents) return <div>로딩 중...</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">최신 콘텐츠 관리 (유튜브/블로그)</h1>
                <button
                    onClick={() => setIsCreating(!isCreating)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                    {isCreating ? "목록 보기" : <><Plus size={18} /> 콘텐츠 등록</>}
                </button>
            </div>

            {isCreating ? (
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 max-w-2xl mb-8">
                    <h2 className="text-lg font-bold mb-4">새 콘텐츠 등록</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">유형</label>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="type"
                                        value="YOUTUBE"
                                        checked={formData.type === "YOUTUBE"}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        className="text-red-600 focus:ring-red-500"
                                    />
                                    <span className="flex items-center gap-1 text-sm font-bold text-gray-700"><Youtube className="text-red-500" size={16} /> YouTube</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="type"
                                        value="BLOG"
                                        checked={formData.type === "BLOG"}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        className="text-green-600 focus:ring-green-500"
                                    />
                                    <span className="flex items-center gap-1 text-sm font-bold text-gray-700"><FileText className="text-green-500" size={16} /> Blog</span>
                                </label>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">제목</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                required
                                placeholder="콘텐츠 제목을 입력하세요"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">링크 (URL)</label>
                            <input
                                type="url"
                                value={formData.url}
                                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                required
                                placeholder="https://..."
                            />
                        </div>

                        {/* Thumbnail URL (Manual for now) */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">썸네일 이미지 URL (선택)</label>
                            <input
                                type="text"
                                value={formData.thumbnailUrl}
                                onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="이미지 주소를 입력하세요 (유튜브는 자동 썸네일 사용 권장)"
                            />
                            <p className="text-xs text-gray-500 mt-1">유튜브는 영상 ID로 썸네일을 자동 추출할 수도 있지만, 직접 입력하면 우선 적용됩니다. 블로그는 대표 이미지 주소를 넣어주세요.</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">게시일</label>
                            <input
                                type="date"
                                value={formData.publishedAt}
                                onChange={(e) => setFormData({ ...formData, publishedAt: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                required
                            />
                        </div>

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                            >
                                콘텐츠 등록
                            </button>
                        </div>
                    </form>
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-3 font-medium text-gray-500 text-sm">타입</th>
                                <th className="px-6 py-3 font-medium text-gray-500 text-sm">썸네일/제목</th>
                                <th className="px-6 py-3 font-medium text-gray-500 text-sm">게시일</th>
                                <th className="px-6 py-3 font-medium text-gray-500 text-sm text-right">관리</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {contents.length > 0 ? (
                                contents.map((item: any) => (
                                    <tr key={item.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            {item.type === "YOUTUBE" ?
                                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-50 text-red-600 text-xs font-bold"><Youtube size={12} /> YouTube</span> :
                                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-green-50 text-green-600 text-xs font-bold"><FileText size={12} /> Blog</span>
                                            }
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                {item.thumbnailUrl && <img src={item.thumbnailUrl} alt="" className="w-16 h-10 object-cover rounded bg-gray-100" />}
                                                <a href={item.url} target="_blank" rel="noreferrer" className="font-medium text-slate-900 hover:text-blue-600 flex items-center gap-1">
                                                    {item.title}
                                                    <ExternalLink size={12} className="text-gray-400" />
                                                </a>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {new Date(item.publishedAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="text-gray-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-full transition-colors"
                                                title="삭제"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="px-6 py-8 text-center text-gray-400">등록된 콘텐츠가 없습니다.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
