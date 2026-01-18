import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
    const noticeCount = await prisma.notice.count();
    const activePopup = await prisma.popup.findFirst({
        where: { isActive: true }
    });

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">대시보드</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-gray-500 text-sm font-medium mb-2">총 공지사항</h3>
                    <p className="text-3xl font-bold text-slate-900">{noticeCount}개</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-gray-500 text-sm font-medium mb-2">활성 팝업</h3>
                    <p className={`text-3xl font-bold ${activePopup ? 'text-green-600' : 'text-gray-400'}`}>
                        {activePopup ? "ON" : "OFF"}
                    </p>
                </div>
            </div>
        </div>
    );
}
