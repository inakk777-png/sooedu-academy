"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Users, MonitorPlay, Trophy } from "lucide-react";
import { PopupModal } from "@/components/ui/popup-modal";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function Home() {
  const { data: popups } = useSWR("/api/popups", fetcher);
  const { data: noticePopups } = useSWR("/api/notices?isPopup=true", fetcher);
  // Auto-fetch from Youtube/Blog RSS feeds
  const { data: contents } = useSWR("/api/feeds", fetcher);

  return (
    <div className="min-h-screen">
      {/* Active Generic Popups */}
      {popups && Array.isArray(popups) && popups.filter((p: any) => p.isActive).map((p: any) => (
        <PopupModal key={p.id} id={p.id} title={p.title} content={p.content} isActive={p.isActive} />
      ))}

      {/* Notice Popups */}
      {noticePopups && Array.isArray(noticePopups) && noticePopups.map((notice: any) => (
        <PopupModal
          key={notice.id}
          id={`notice-${notice.id}`}
          title={notice.title}
          content={notice.content}
          isActive={true}
        />
      ))}

      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-24 lg:py-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-2xl md:text-4xl font-extrabold text-blue-400 mb-6 tracking-wide drop-shadow-md">
            제주 입시의 기준
          </h2>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight break-keep">
            <span className="text-yellow-500">20년 이상의 입시 지도 경력</span>의 노하우<br />
            당신의 꿈을 현실로 만듭니다.
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto break-keep">
            연세대 출신 뽀기쌤의 체계적인 커리큘럼.<br />
            중등 내신부터 수능 1등급까지, 수에듀가 함께합니다.
          </p>
          <div className="flex justify-center mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-10 py-4 border border-transparent text-lg font-bold rounded-xl text-slate-900 bg-yellow-500 hover:bg-yellow-400 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              상담 문의하기
              <ArrowRight className="ml-2 -mr-1" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">소수 정예 수업</h3>
              <p className="text-gray-600 leading-relaxed">
                학생 한 명 한 명의 실력을 정확히 파악하고
                맞춤형 피드백을 제공하는 집중 케어 시스템.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 mb-6">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">입시 컨설팅</h3>
              <p className="text-gray-600 leading-relaxed">
                20년 이상의 경력의 데이터로 목표 대학 합격을 위한
                가장 확실한 로드맵을 제시합니다.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-600 mb-6">
                <BookOpen size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">온/오프 연계</h3>
              <p className="text-gray-600 leading-relaxed">
                중요 수업내용을 언제 어디서나
                유튜브/블로그를 통해 복습할 수 있는 환경.
              </p>
            </div>

            {/* New Feature 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mb-6">
                <MonitorPlay size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">스마트 코칭 시스템</h3>
              <p className="text-gray-600 leading-relaxed">
                75인치 전자칠판과 태블릿이 연동되는 최첨단 스마트 시스템으로
                선생님과 학생이 하나되는 수업.
              </p>
            </div>

            {/* New Feature 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6">
                <Trophy size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">성적 장학금 제도</h3>
              <p className="text-gray-600 leading-relaxed">
                열심히 공부하는 학생들에게 강력한 동기부여가 될 수 있도록
                성적 우수자를 선발하여 장학금을 지급합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Content Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-blue-900 font-bold uppercase tracking-wider text-sm">Latest Updates</span>
              <h2 className="text-3xl font-bold text-slate-900 mt-2">최신 강의 및 소식</h2>
            </div>
            {/* Link removed as per request */}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {contents && contents.length > 0 ? (
              contents.map((item: any) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group cursor-pointer block"
                >
                  <div className="aspect-video bg-gray-200 rounded-xl overflow-hidden mb-4 relative border border-gray-100">
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors z-10" />
                    {item.thumbnailUrl ? (
                      <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-400 bg-gray-100">
                        {item.type === 'YOUTUBE' ? '영상 준비중' : '이미지 없음'}
                      </div>
                    )}
                  </div>
                  <span className={`text-xs font-bold mb-2 block ${item.type === 'YOUTUBE' ? 'text-red-600' : 'text-green-600'}`}>
                    {item.type === 'YOUTUBE' ? 'YouTube' : 'Blog'}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-900 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-2">{new Date(item.publishedAt).toLocaleDateString()}</p>
                </a>
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-gray-400 bg-gray-50 rounded-xl">
                등록된 최신 콘텐츠가 없습니다.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
