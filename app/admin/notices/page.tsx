"use client";

import useSWR, { mutate } from "swr";
import { Plus, Trash2, Edit, X, Paperclip, ChevronDown, Check } from "lucide-react";
import { useState, useRef } from "react";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function NoticeManager() {
    const { data: notices, error } = useSWR("/api/notices", fetcher);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState<number | null>(null);
    const [formData, setFormData] = useState({ title: "", content: "", isImportant: false, isPopup: false });
    const [attachments, setAttachments] = useState<{ url: string, name: string, type: string }[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const [showColorPicker, setShowColorPicker] = useState(false);
    const [textColor, setTextColor] = useState("#000000");

    const themeColors = [
        ['#ffffff', '#000000', '#fafafa', '#cccccc', '#999999', '#666666', '#333333', '#000000'], // Grayscale
        ['#dbeafe', '#bfdbfe', '#93c5fd', '#60a5fa', '#3b82f6', '#2563eb', '#1d4ed8', '#1e40af'], // Blue
        ['#ffedd5', '#fed7aa', '#fdba74', '#fb923c', '#f97316', '#ea580c', '#c2410c', '#9a3412'], // Orange
        ['#dcfce7', '#bbf7d0', '#86efac', '#4ade80', '#22c55e', '#16a34a', '#15803d', '#166534'], // Green
        ['#e0e7ff', '#c7d2fe', '#a5b4fc', '#818cf8', '#6366f1', '#4f46e5', '#4338ca', '#3730a3'], // Indigo
        ['#fae8ff', '#f5d0fe', '#f0abfc', '#e879f9', '#d946ef', '#c026d3', '#a21caf', '#86198f'], // Fuchsia
        ['#fee2e2', '#fecaca', '#fca5a5', '#f87171', '#ef4444', '#dc2626', '#b91c1c', '#991b1b'], // Red
        ['#fef9c3', '#fef08a', '#fde047', '#facc15', '#eab308', '#ca8a04', '#a16207', '#854d0e'], // Yellow
    ];

    const standardColors = [
        '#000000', '#444444', '#888888', '#cccccc', '#ffffff',
        '#ff0000', '#ff9900', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#9900ff', '#ff00ff'
    ];

    const applyColor = (color: string) => {
        document.execCommand('foreColor', false, color);
        setTextColor(color);
        setShowColorPicker(false);
    };

    // Editor Reference
    const editorRef = useRef<HTMLDivElement>(null);

    const resetForm = () => {
        setFormData({ title: "", content: "", isImportant: false, isPopup: false });
        setAttachments([]);
        setEditId(null);
        setIsEditing(false);
        if (editorRef.current) {
            editorRef.current.innerHTML = "";
        }
    };

    const handleEditClick = (notice: any) => {
        setFormData({
            title: notice.title,
            content: notice.content,
            isImportant: notice.isImportant,
            isPopup: notice.isPopup || false
        });
        setAttachments(notice.attachments || []);

        setEditId(notice.id);
        setIsEditing(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Convert Markdown images to HTML for legacy content compatibility
        const legacyContent = notice.content.replace(
            /!\[(.*?)\]\((.*?)\)/g,
            '<img src="$2" alt="$1" style="max-width: 400px; border-radius: 8px; margin: 10px auto; display: block;">'
        );

        // Set content in editor after a brief timeout to ensure ref is ready
        setTimeout(() => {
            if (editorRef.current) {
                editorRef.current.innerHTML = legacyContent;
            }
        }, 100);
    };

    const uploadFile = async (file: File) => {
        setIsUploading(true);
        const data = new FormData();
        data.append("file", file);

        try {
            const res = await fetch("/api/upload", { method: "POST", body: data });
            const json = await res.json();

            if (json.success) {
                return { url: json.url, name: json.name, type: json.type };
            } else {
                alert("업로드 실패: " + json.message);
                return null;
            }
        } catch (err) {
            alert("업로드 중 오류 발생");
            return null;
        } finally {
            setIsUploading(false);
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files?.length) return;
        const file = e.target.files[0];
        // Just add to attachments list, unrelated to content body
        const uploaded = await uploadFile(file);
        if (uploaded) {
            setAttachments(prev => [...prev, uploaded]);
        }
    };

    const applyFontSize = (size: string) => {
        // Use a temporary size markers
        document.execCommand('fontSize', false, '7');
        if (editorRef.current) {
            const fontElements = editorRef.current.querySelectorAll('font[size="7"]');
            fontElements.forEach((element) => {
                const el = element as HTMLElement;
                el.removeAttribute('size');
                el.style.fontSize = size + 'px';
            });
            // Update state manually
            setFormData(prev => ({ ...prev, content: editorRef.current!.innerHTML }));
        }
    };

    const handlePaste = async (e: React.ClipboardEvent) => {
        // Prevent default only if we handle an image
        const items = e.clipboardData.items;

        for (let i = 0; i < items.length; i++) {
            if (items[i].type.indexOf("image") !== -1) {
                e.preventDefault();
                const file = items[i].getAsFile();
                if (file) {
                    setIsUploading(true); // Manually set loading for better UX feedback during paste
                    const data = new FormData();
                    data.append("file", file);

                    try {
                        const res = await fetch("/api/upload", { method: "POST", body: data });
                        const uploaded = await res.json();

                        if (uploaded.success) {
                            // Insert Image at Cursor
                            const selection = window.getSelection();
                            if (!selection || selection.rangeCount === 0) return;
                            const range = selection.getRangeAt(0);

                            // Check if focus is inside editor
                            if (!editorRef.current?.contains(range.commonAncestorContainer)) return;

                            const img = document.createElement("img");
                            img.src = uploaded.url;
                            img.alt = file.name;
                            img.style.maxWidth = "400px";
                            img.style.borderRadius = "8px";
                            img.style.margin = "10px 0";

                            range.deleteContents();
                            range.insertNode(img);

                            // Move cursor after image
                            range.setStartAfter(img);
                            range.setEndAfter(img);
                            selection.removeAllRanges();
                            selection.addRange(range);

                            // Trigger input event to update state manually since we modified DOM
                            if (editorRef.current) {
                                setFormData(prev => ({ ...prev, content: editorRef.current!.innerHTML }));
                            }
                        }
                    } finally {
                        setIsUploading(false);
                    }
                }
            }
        }
        // If not an image, let default paste happen (text)
    };

    const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
        setFormData({ ...formData, content: e.currentTarget.innerHTML });
    };

    const removeAttachment = (index: number) => {
        setAttachments(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const url = editId ? `/api/notices/${editId}` : "/api/notices";
        const method = editId ? "PUT" : "POST";

        await fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...formData, attachments }),
        });

        resetForm();
        mutate("/api/notices");
    };

    const handleDelete = async (id: number, e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent row click
        if (!confirm("정말 삭제하시겠습니까?")) return;
        await fetch(`/api/notices/${id}`, { method: "DELETE" });
        mutate("/api/notices");
    };

    if (!notices) return <div>로딩 중...</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">공지사항 관리</h1>
                {!isEditing && (
                    <button
                        onClick={() => setIsEditing(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                    >
                        <Plus size={18} />
                        새 공지 작성
                    </button>
                )}
            </div>

            {isEditing && (
                <div className="bg-white p-6 rounded-xl shadow-md mb-8 border border-gray-200">
                    <h2 className="text-lg font-bold mb-4">{editId ? "공지사항 수정" : "새 공지사항 작성"}</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">제목</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">내용</label>
                            <div className="border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 relative">
                                {/* Editor Toolbar */}
                                <div className="bg-gray-50 px-3 py-2 border-b border-gray-200 flex flex-wrap gap-2 items-center select-none sticky top-0 z-10 rounded-t-lg items-stretch">
                                    {/* Font Family */}
                                    <select
                                        onChange={(e) => document.execCommand('fontName', false, e.target.value)}
                                        className="h-9 text-sm border border-gray-300 rounded px-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                                        title="글꼴"
                                    >
                                        <option value="sans-serif">기본 글꼴</option>
                                        <option value="Malgun Gothic">맑은 고딕</option>
                                        <option value="Gulim">굴림</option>
                                        <option value="Dotum">돋움</option>
                                        <option value="Batang">바탕</option>
                                        <option value="Nanum Gothic">나눔고딕</option>
                                        <option value="Arial">Arial</option>
                                    </select>

                                    {/* Font Size */}
                                    <select
                                        onChange={(e) => applyFontSize(e.target.value)}
                                        className="h-9 text-sm border border-gray-300 rounded px-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                                        defaultValue="16"
                                        title="글자 크기"
                                    >
                                        {Array.from({ length: 39 }, (_, i) => i + 10).map(size => (
                                            <option key={size} value={size}>{size}px</option>
                                        ))}
                                    </select>

                                    <div className="w-px h-6 bg-gray-300 mx-1 self-center"></div>

                                    {/* Decorations */}
                                    <div className="flex bg-white rounded border border-gray-200 shadow-sm overflow-hidden text-gray-700 h-9">
                                        <button type="button" onClick={() => document.execCommand('bold')} className="px-3 hover:bg-gray-50 font-bold border-r border-gray-100" title="굵게">B</button>
                                        <button type="button" onClick={() => document.execCommand('italic')} className="px-3 hover:bg-gray-50 italic border-r border-gray-100" title="기울임">I</button>
                                        <button type="button" onClick={() => document.execCommand('underline')} className="px-3 hover:bg-gray-50 underline border-r border-gray-100" title="밑줄">U</button>
                                        <button type="button" onClick={() => document.execCommand('strikeThrough')} className="px-3 hover:bg-gray-50 line-through" title="취소선">S</button>
                                    </div>

                                    <div className="w-px h-6 bg-gray-300 mx-1 self-center"></div>

                                    {/* Alignment */}
                                    <div className="flex bg-white rounded border border-gray-200 shadow-sm overflow-hidden text-gray-700 h-9">
                                        <button type="button" onClick={() => document.execCommand('justifyLeft')} className="px-3 hover:bg-gray-50 border-r border-gray-100" title="왼쪽 정렬">L</button>
                                        <button type="button" onClick={() => document.execCommand('justifyCenter')} className="px-3 hover:bg-gray-50 border-r border-gray-100" title="가운데 정렬">C</button>
                                        <button type="button" onClick={() => document.execCommand('justifyRight')} className="px-3 hover:bg-gray-50" title="오른쪽 정렬">R</button>
                                    </div>

                                    <div className="w-px h-6 bg-gray-300 mx-1 self-center"></div>

                                    {/* Colors */}
                                    <div className="relative">
                                        <button
                                            type="button"
                                            onClick={() => setShowColorPicker(!showColorPicker)}
                                            className="flex items-center gap-1 h-9 px-2 bg-white border border-gray-300 rounded hover:bg-gray-50 focus:ring-2 focus:ring-blue-500"
                                            title="글자 색상"
                                        >
                                            <div className="w-4 h-4 rounded border border-gray-200" style={{ backgroundColor: textColor }}></div>
                                            <ChevronDown size={14} className="text-gray-500" />
                                        </button>

                                        {showColorPicker && (
                                            <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-xl p-3 w-[260px] z-50">
                                                {/* Theme Colors */}
                                                <div className="mb-3">
                                                    <p className="text-xs text-gray-400 mb-1 font-medium">테마 색상</p>
                                                    <div className="grid grid-cols-8 gap-0.5">
                                                        {themeColors.flat().map((color, i) => (
                                                            <button
                                                                key={i}
                                                                type="button"
                                                                className="w-7 h-7 hover:scale-110 hover:z-10 transition-transform focus:outline-none focus:ring-1 focus:ring-black border border-transparent hover:border-white shadow-sm"
                                                                style={{ backgroundColor: color }}
                                                                onClick={() => applyColor(color)}
                                                                title={color}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="border-t border-gray-100 my-2"></div>

                                                {/* Standard Colors */}
                                                <div>
                                                    <p className="text-xs text-gray-400 mb-1 font-medium">표준 색상</p>
                                                    <div className="flex flex-wrap gap-1">
                                                        {standardColors.map((color, i) => (
                                                            <button
                                                                key={i}
                                                                type="button"
                                                                className="w-5 h-5 rounded border border-gray-200 hover:scale-125 transition-transform focus:outline-none focus:ring-1 focus:ring-black"
                                                                style={{ backgroundColor: color }}
                                                                onClick={() => applyColor(color)}
                                                                title={color}
                                                            />
                                                        ))}

                                                        {/* Native Picker Trigger */}
                                                        <div className="relative w-5 h-5 rounded border border-gray-200 overflow-hidden ml-auto group cursor-pointer" title="다른 색상 선택">
                                                            <div className="absolute inset-0 bg-gradient-to-br from-red-500 via-green-500 to-blue-500 opacity-80 group-hover:opacity-100"></div>
                                                            <input
                                                                type="color"
                                                                onChange={(e) => applyColor(e.target.value)}
                                                                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                        {/* Backdrop to close */}
                                        {showColorPicker && (
                                            <div className="fixed inset-0 z-40" onClick={() => setShowColorPicker(false)}></div>
                                        )}
                                    </div>
                                </div>

                                <div
                                    ref={editorRef}
                                    contentEditable
                                    onPaste={handlePaste}
                                    onInput={handleInput}
                                    className="w-full p-6 min-h-[500px] outline-none prose prose-slate max-w-none overflow-y-auto [&_img]:!max-w-[400px] [&_img]:h-auto [&_img]:mx-auto [&_img]:rounded-lg [&_img]:shadow-sm"
                                    style={{ minHeight: '400px' }}
                                />
                            </div>
                        </div>

                        {/* File Upload Section */}
                        <div className="border-t pt-4 border-gray-100">
                            <label className="block text-sm font-medium text-gray-700 mb-2">파일 첨부 (다운로드용)</label>
                            <div className="flex items-center gap-4">
                                <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm flex items-center gap-2">
                                    <Paperclip size={16} />
                                    파일 선택
                                    <input
                                        type="file"
                                        onChange={handleFileUpload}
                                        className="hidden"
                                        disabled={isUploading}
                                    />
                                </label>
                                {isUploading && <span className="text-sm text-blue-600 animate-pulse">업로드 중...</span>}
                            </div>

                            {/* Attachment List */}
                            {attachments.length > 0 && (
                                <div className="mt-4 space-y-2">
                                    <p className="text-xs text-gray-500 font-medium">첨부된 파일:</p>
                                    {attachments.map((file, idx) => (
                                        <div key={idx} className="flex items-center justify-between gap-2 text-sm bg-gray-50 px-3 py-2 rounded border border-gray-200">
                                            <div className="flex items-center gap-2 overflow-hidden">
                                                <span className="truncate max-w-xs">{file.name}</span>
                                                <span className="text-xs text-gray-400">({file.type})</span>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeAttachment(idx)}
                                                className="text-gray-400 hover:text-red-500"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-2 mt-4">
                            <input
                                type="checkbox"
                                id="isImportant"
                                checked={formData.isImportant}
                                onChange={(e) => setFormData({ ...formData, isImportant: e.target.checked })}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                            <label htmlFor="isImportant" className="text-sm text-gray-700">중요 공지 (상단 고정)</label>
                        </div>
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="isPopup"
                                checked={formData.isPopup}
                                onChange={(e) => setFormData({ ...formData, isPopup: e.target.checked })}
                                className="w-4 h-4 text-yellow-600 border-gray-300 rounded focus:ring-yellow-500"
                            />
                            <label htmlFor="isPopup" className="text-sm text-gray-700">팝업으로 설정 (메인 화면 표출)</label>
                        </div>
                        <div className="flex justify-end gap-2 pt-4">
                            <button
                                type="button"
                                onClick={resetForm}
                                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                            >
                                취소
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                disabled={isUploading}
                            >
                                {editId ? "수정하기" : "저장하기"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 font-medium text-gray-500">ID</th>
                            <th className="px-6 py-4 font-medium text-gray-500">제목</th>
                            <th className="px-6 py-4 font-medium text-gray-500">작성일</th>
                            <th className="px-6 py-4 font-medium text-gray-500 text-right">관리</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {notices.map((notice: any) => (
                            <tr
                                key={notice.id}
                                className="hover:bg-gray-50 cursor-pointer"
                                onClick={() => handleEditClick(notice)}
                            >
                                <td className="px-6 py-4 text-gray-500">#{notice.id}</td>
                                <td className="px-6 py-4 font-medium text-slate-900">
                                    {notice.isImportant && <span className="text-red-500 mr-2">[중요]</span>}
                                    {notice.isPopup && <span className="text-yellow-600 mr-2">[팝업]</span>}
                                    {notice.title}
                                    {notice.attachments?.length > 0 && <span className="ml-2 text-gray-400 text-xs">📎</span>}
                                </td>
                                <td className="px-6 py-4 text-gray-500 text-sm">
                                    {new Date(notice.createdAt).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div onClick={(e) => e.stopPropagation()}>
                                        <button
                                            onClick={(e) => handleDelete(notice.id, e)}
                                            className="text-gray-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-full transition-colors"
                                            title="삭제"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {notices.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-6 py-8 text-center text-gray-400">
                                    등록된 공지사항이 없습니다.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
