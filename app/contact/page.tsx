import { Phone, MapPin } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="bg-white min-h-screen pb-20">
            {/* Header Section */}
            <div className="bg-slate-900 text-white py-16 px-4 text-center">
                <h1 className="text-3xl md:text-4xl font-bold mb-4">상담 문의</h1>
                <p className="text-gray-300">궁금하신 점이 있으시다면 언제든 문의주세요.</p>
            </div>

            <div className="max-w-4xl mx-auto px-4 -mt-8">
                {/* Contact Cards */}
                <div className="flex justify-center mb-16">
                    {/* Phone Call Card */}
                    <a href="tel:064-712-6811" className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center justify-center text-center transform transition-transform hover:scale-105 border border-gray-100 group cursor-pointer w-full max-w-md">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                            <Phone className="w-8 h-8 text-blue-600 group-hover:text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-6">전화 상담</h3>
                        <span className="text-3xl font-bold text-blue-600 mb-4">064-712-6811</span>
                        <span className="px-6 py-2 bg-blue-600 text-white rounded-full font-bold text-sm">바로 전화걸기</span>
                    </a>
                </div>

                {/* Location Section */}
                <div className="space-y-8">
                    <div className="text-center">
                        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 flex items-center justify-center gap-2">
                            <MapPin className="text-blue-600" />
                            오시는 길
                        </h2>
                        <div className="h-1 w-20 bg-blue-600 mx-auto mt-4 rounded-full"></div>
                    </div>

                    {/* Map Image container */}
                    <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-200">
                        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-xl overflow-hidden bg-slate-100">
                            <img
                                src="/images/map.png"
                                alt="수에듀학원 약도"
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </div>

                    {/* Address Info */}
                    <div className="bg-slate-50 rounded-2xl p-8 text-center border border-slate-200">
                        <h3 className="font-bold text-xl text-slate-900 mb-4">수에듀학원</h3>
                        <p className="text-lg text-slate-700 leading-relaxed mb-8">
                            제주특별자치도 제주시 월랑로 33<br />
                            <span className="text-gray-500 font-medium">(노형동, 한라빌딩 4층)</span>
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <a
                                href="https://map.naver.com/p/entry/place/1063138825?c=15.00,0,0,0,dh&placePath=/home?from=map&fromPanelNum=1&additionalHeight=76&timestamp=202601180646&locale=ko&svcName=map_pcv5"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-3 bg-[#03C75A] hover:bg-[#02b351] text-white rounded-xl font-bold transition-colors flex items-center justify-center shadow-md min-w-[200px]"
                            >
                                네이버 지도
                            </a>
                            <a
                                href="https://kko.to/gHoT7igbU2"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-3 bg-[#FAE100] hover:bg-[#eac900] text-slate-900 rounded-xl font-bold transition-colors flex items-center justify-center shadow-md min-w-[200px]"
                            >
                                카카오 지도
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
