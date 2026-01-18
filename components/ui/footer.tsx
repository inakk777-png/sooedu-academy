import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-slate-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand Info */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Soo Edu <span className="text-yellow-500">수에듀학원</span></h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            20년 입시 경력의 노하우.<br />
                            중고등 내신부터 수능까지 책임지는<br />
                            제주의 명문 학원입니다.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-gray-200">바로가기</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                                    학원 소개
                                </Link>
                            </li>
                            <li>
                                <Link href="/notices" className="text-gray-400 hover:text-white transition-colors">
                                    공지사항
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                                    상담 문의
                                </Link>
                            </li>
                            <li>
                                <Link href="https://blog.naver.com/soo68111" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                                    공식 블로그
                                </Link>
                            </li>
                            <li>
                                <Link href="https://www.youtube.com/channel/UCY93oGJ5W7R7o99xMtQ1LiQ" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                                    유튜브 채널
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-gray-200">오시는 길</h3>
                        <address className="text-gray-400 text-sm not-italic space-y-2">
                            <p>제주특별자치도 제주시 월랑로 33<br />(노형동, 한라빌딩 4층)</p>
                            <p>상담 문의: <a href="tel:0647126811" className="hover:text-white">064-712-6811</a></p>
                            <p>이메일: soo68111@naver.com</p>
                        </address>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-800 text-center text-xs text-gray-500">
                    © {new Date().getFullYear()} Soo Edu Academy. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
