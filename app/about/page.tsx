import Image from "next/image";

export default function AboutPage() {
    return (
        <div className="bg-white">
            {/* 1. Posters Section (Top) */}
            <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
                <div className="text-center space-y-8 max-w-3xl mx-auto">
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900">학원 소개</h1>

                    <div className="bg-slate-50 p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm text-center space-y-6">
                        {/* Director Profile */}
                        <div className="space-y-3">
                            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-800 text-sm font-bold rounded-full mb-1">
                                원장님 약력
                            </span>
                            <div className="space-y-1 text-slate-800 font-medium">
                                <p>연세대학교 법학과 학사 · 대학원 법학석사 학위 취득</p>
                                <p>20년 이상의 입시 지도 경력</p>
                                <p>최상위권까지 가르칠 수 있는 일타 선생님 <span className="text-blue-600 font-bold">'뽀기쌤'</span></p>
                            </div>
                        </div>

                        <hr className="border-slate-200 w-1/2 mx-auto" />

                        {/* Philosophy */}
                        <div className="space-y-4 leading-relaxed text-slate-700 break-keep">
                            <h3 className="text-xl font-bold text-slate-900">
                                "중등부터 고3까지 하나의 학습을 지향하는<br />
                                <span className="text-blue-700">Soo Edu 수에듀학원</span>입니다."
                            </h3>
                            <div className="text-sm md:text-base space-y-2 text-gray-600">
                                <p>
                                    내신 1, 2, 3등급(총합 23%)을 제외한 <span className="text-slate-900 font-bold">나머지 77% 학생들에게</span><br className="hidden md:block" />
                                    다시 한번 <span className="font-bold text-red-600">'수능'</span>이라는 기회를 주는 것,
                                </p>
                                <p>
                                    그리고 내신이 좋더라도 <span className="text-slate-900 font-bold">한 번 더 도약할 기회</span>를 주는 것을 목표로<br className="hidden md:block" />
                                    <span className="font-bold text-slate-900 bg-yellow-100 px-1">수능 중점반</span>을 운영하고 있습니다.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-8 flex flex-col items-center">
                    {/* Poster 1 */}
                    <div className="relative w-full shadow-lg rounded-2xl overflow-hidden border border-gray-100">
                        <img
                            src="/images/poster1.png"
                            alt="수에듀학원 소개 포스터 1"
                            className="w-full h-auto object-contain"
                        />
                    </div>

                    {/* Poster 2 */}
                    <div className="relative w-full shadow-lg rounded-2xl overflow-hidden border border-gray-100">
                        <img
                            src="/images/poster2.png"
                            alt="수에듀학원 소개 포스터 2"
                            className="w-full h-auto object-contain"
                        />
                    </div>
                </div>
            </div>

            {/* Separator */}
            <div className="h-px bg-gray-100 max-w-7xl mx-auto my-16"></div>

            {/* 2. Smart System Section (From Blog) */}
            <div className="max-w-6xl mx-auto px-4 py-16">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-bold tracking-wider text-sm">SMART EDUCATION</span>
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-2 mb-6">
                        스마트 코칭 시스템
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed break-keep">
                        75인치 전자칠판과 태블릿이 연동되는 최첨단 스마트 시스템을 도입했습니다.<br className="hidden md:block" />
                        기존의 판서 시간을 획기적으로 줄여, 선생님이 학생을 등지는 시간 없이
                        <span className="font-semibold text-blue-700"> 오직 학생에게만 집중하는</span> 효율적인 수업이 가능합니다.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl group">
                        <Image
                            src="/images/smart_system_1.jpg"
                            alt="스마트 수업 현장 1"
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
                            <p className="text-white font-medium text-lg">75인치 전자칠판 활용 수업</p>
                        </div>
                    </div>
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl group">
                        <Image
                            src="/images/smart_system_2.jpg"
                            alt="스마트 수업 현장 2"
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
                            <p className="text-white font-medium text-lg">태블릿 연동 실시간 강의</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. Scholarship System Section (From Blog) */}
            <div className="bg-slate-50 py-16">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
                        <div className="md:w-1/2 space-y-8">
                            <div>
                                <span className="text-red-500 font-bold tracking-wider text-sm">SCHOLARSHIP</span>
                                <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-2 mb-6">
                                    성적 장학금 제도 운영
                                </h2>
                                <p className="text-lg text-gray-600 leading-relaxed break-keep">
                                    수에듀학원은 학생들의 노력을 진심으로 응원합니다.<br /><br />
                                    열심히 공부하는 학생들에게는 격려를, 동기가 부족한 학생들에게는 강력한 동기부여를 주기 위해
                                    <span className="font-semibold text-slate-900"> 성적 우수자</span>를 선발하여 장학금을 지급하고 있습니다.
                                </p>
                            </div>
                            <div className="flex gap-4">
                                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex-1 text-center">
                                    <h4 className="font-bold text-slate-900 mb-1">동기 부여</h4>
                                    <p className="text-sm text-gray-500">학습 의욕 고취</p>
                                </div>
                                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex-1 text-center">
                                    <h4 className="font-bold text-slate-900 mb-1">성취감</h4>
                                    <p className="text-sm text-gray-500">노력에 대한 보상</p>
                                </div>
                            </div>
                        </div>

                        <div className="md:w-1/2 grid grid-cols-2 gap-4 mt-12 md:mt-0">
                            {/* Mobile: Simple stack, PC: Offset grid */}
                            <div className="shadow-lg rounded-2xl overflow-hidden md:translate-y-8 bg-gray-200">
                                <img
                                    src="/images/scholarship_1.jpg"
                                    alt="장학금 수여 1"
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                            <div className="shadow-lg rounded-2xl overflow-hidden md:-translate-y-8 bg-gray-200">
                                <img
                                    src="/images/scholarship_2.jpg"
                                    alt="장학금 수여 2"
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact Footer */}
            <div className="bg-slate-900 text-white py-16 text-center">
                <h3 className="text-2xl font-bold mb-4">입시의 해답, 수에듀학원에서 찾으세요.</h3>
                <p className="text-gray-400 mb-8">상담 문의는 언제든 환영합니다.</p>
                <a href="tel:064-712-6811" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-colors">
                    상담 문의 064-712-6811
                </a>
            </div>
        </div>
    );
}
