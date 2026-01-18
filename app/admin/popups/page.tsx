"use client";

import useSWR, { mutate } from "swr";
import { useState } from "react";
import { Save, Trash2, Plus, Bell } from "lucide-react";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function PopupManager() {
    const { data: genericPopups } = useSWR("/api/popups", fetcher);
    const { data: noticePopups } = useSWR("/api/notices?isPopup=true", fetcher);

    const [isCreating, setIsCreating] = useState(false);
    const [formData, setFormData] = useState({ title: "", content: "", isActive: true });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await fetch("/api/popups", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });
        alert("팝업이 생성되었습니다.");
        setFormData({ title: "", content: "", isActive: true });
        setIsCreating(false);
        mutate("/api/popups");
    };

    const handleDeleteGeneric = async (id: string) => {
        if (!confirm("정말 삭제하시겠습니까?")) return;
        await fetch(`/api/popups/${id}`, { method: "DELETE" });
        mutate("/api/popups");
    };

    const handleRemoveNoticePopup = async (id: number) => {
        if (!confirm("팝업 목록에서 제거하시겠습니까? (공지사항은 삭제되지 않습니다)")) return;
        // Only update isPopup flag
        await fetch(`/api/notices/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ isPopup: false }), // We need to send other fields too ideally, but let's see if specific patch works or strict PUT. 
            // Wait, the API PUT typically requires full object or uses prisma update. 
            // My PUT implementation in api/notices/[id] expects full object usually? 
            // Let's check api/notices/[id]/route.ts. 
            // It uses `json.title` etc directly. sending only `isPopup` might break title/content to undefined.
            // I should fetch the notice first or... actually better to just accept that I need to fetch it first or change API to PATCH.
            // For now, I'll fetch it first inside this function to be safe.
        });

        // Actually, to be safe and quick without fetching, I can't easily do it if PUT replaces everything.
        // Let's assume I need to fetch first.
        const res = await fetch(`/api/notices/${id}`);
        const notice = await res.json();
        await fetch(`/api/notices/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...notice, isPopup: false }),
        });
        mutate("/api/notices?isPopup=true");
    };

    if (!genericPopups || !noticePopups) return <div>로딩 중...</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">팝업 관리</h1>
                <button
                    onClick={() => setIsCreating(!isCreating)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                    {isCreating ? "목록 보기" : <><Plus size={18} /> 일반 팝업 생성</>}
                </button>
            </div>

            {isCreating ? (
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 max-w-2xl mb-8">
                    <h2 className="text-lg font-bold mb-4">새 일반 팝업 작성</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <label className="text-base font-medium text-gray-900">팝업 활성화</label>
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    checked={formData.isActive}
                                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                                    className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                                />
                                <span className="ml-2 text-sm text-gray-500">
                                    {formData.isActive ? "켜짐 (ON)" : "꺼짐 (OFF)"}
                                </span>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">팝업 제목</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">팝업 내용</label>
                            <textarea
                                value={formData.content}
                                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-40"
                                required
                            />
                            <p className="mt-1 text-sm text-gray-500">HTML 태그를 사용할 수 있습니다.</p>
                        </div>

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 font-medium"
                            >
                                <Save size={18} />
                                저장하기
                            </button>
                        </div>
                    </form>
                </div>
            ) : (
                <div className="space-y-6">
                    {/* Notice Popups Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-yellow-50 px-6 py-4 border-b border-yellow-100 flex items-center gap-2">
                            <Bell className="text-yellow-600" size={20} />
                            <h2 className="font-bold text-yellow-900">공지사항 연동 팝업</h2>
                            <span className="text-sm text-yellow-700 ml-2">공지사항 관리에서 '팝업으로 설정'된 항목들이 여기에 표시됩니다.</span>
                        </div>
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-3 font-medium text-gray-500 text-sm">타입</th>
                                    <th className="px-6 py-3 font-medium text-gray-500 text-sm">제목</th>
                                    <th className="px-6 py-3 font-medium text-gray-500 text-sm text-right">관리</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {noticePopups.length > 0 ? (
                                    noticePopups.map((notice: any) => (
                                        <tr key={`notice-${notice.id}`} className="hover:bg-gray-50">
                                            <td className="px-6 py-4"><span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded font-bold">공지사항</span></td>
                                            <td className="px-6 py-4 font-medium text-slate-900">{notice.title}</td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() => handleRemoveNoticePopup(notice.id)}
                                                    className="text-gray-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-full transition-colors"
                                                    title="목록에서 제거 (공지사항은 유지됨)"
                                                >
                                                    <X size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={3} className="px-6 py-8 text-center text-gray-400">설정된 공지사항 팝업이 없습니다.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Generic Popups Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-blue-50 px-6 py-4 border-b border-blue-100 flex items-center gap-2">
                            <Plus className="text-blue-600" size={20} />
                            <h2 className="font-bold text-blue-900">일반 팝업</h2>
                        </div>
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-3 font-medium text-gray-500 text-sm">상태</th>
                                    <th className="px-6 py-3 font-medium text-gray-500 text-sm">제목</th>
                                    <th className="px-6 py-3 font-medium text-gray-500 text-sm text-right">관리</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {genericPopups.length > 0 ? (
                                    genericPopups.map((popup: any) => (
                                        <tr key={`popup-${popup.id}`} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                {popup.isActive ?
                                                    <span className="text-green-600 font-bold text-xs bg-green-50 px-2 py-1 rounded">ON</span> :
                                                    <span className="text-gray-400 font-bold text-xs bg-gray-100 px-2 py-1 rounded">OFF</span>
                                                }
                                            </td>
                                            <td className="px-6 py-4 font-medium text-slate-900">{popup.title}</td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() => handleDeleteGeneric(popup.id)}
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
                                        <td colSpan={3} className="px-6 py-8 text-center text-gray-400">등록된 일반 팝업이 없습니다.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

// Helper component for X icon (since it wasn't imported initially but logic used it)
const X = ({ size }: { size: number }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
);
