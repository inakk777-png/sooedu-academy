import Link from "next/link";
import { LayoutDashboard, FileText, Settings, LogOut } from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col md:flex-row h-screen bg-gray-100 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-slate-900 text-white flex flex-col shrink-0 overflow-y-auto">
                <div className="p-6">
                    <h2 className="text-xl font-bold">관리자 페이지</h2>
                    <p className="text-gray-400 text-sm">수에듀학원</p>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/admin" className="flex items-center space-x-3 px-4 py-3 bg-slate-800 rounded-lg text-white">
                        <LayoutDashboard size={20} />
                        <span>대시보드</span>
                    </Link>
                    <Link href="/admin/notices" className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-slate-800 hover:text-white rounded-lg transition-colors">
                        <FileText size={20} />
                        <span>공지사항 관리</span>
                    </Link>
                    <Link href="/admin/popups" className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-slate-800 hover:text-white rounded-lg transition-colors">
                        <Settings size={20} />
                        <span>팝업 관리</span>
                    </Link>
                </nav>


            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto h-full scroll-smooth">
                {children}
            </main>
        </div>
    );
}
