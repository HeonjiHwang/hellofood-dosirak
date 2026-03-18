import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-7 h-7 rounded-md bg-primary-600 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="4" width="12" height="8" rx="1.5" fill="white" fillOpacity="0.9"/>
                  <path d="M4 4V3C4 1.9 4.9 1 6 1H8C9.1 1 10 1.9 10 3V4" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
              </span>
              <span className="font-bold text-lg tracking-tight text-white">
                헬로<span className="text-primary-400">푸드</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-sm">
              신선한 식재료와 정성으로 만든 도시락을 제때 전달합니다.
              정기배송, 단체배송, 케이터링 서비스를 통해 더 나은 식사 환경을 만들어갑니다.
            </p>
            <div className="mt-5 flex flex-col gap-1.5 text-sm">
              <a href="tel:02-0000-0000" className="text-gray-400 hover:text-primary-400 transition-colors w-fit">
                02-0000-0000
              </a>
              <a href="mailto:info@hellofood.co.kr" className="text-gray-400 hover:text-primary-400 transition-colors w-fit">
                info@hellofood.co.kr
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">서비스</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/group-lunchbox" className="hover:text-primary-400 transition-colors">단체 도시락</Link></li>
              <li><Link href="/regular-delivery" className="hover:text-primary-400 transition-colors">정기 배송 도시락</Link></li>
              <li><Link href="/quote" className="hover:text-primary-400 transition-colors">케이터링</Link></li>
              <li><Link href="/customer-cases" className="hover:text-primary-400 transition-colors">고객사례</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">고객지원</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/quote" className="hover:text-primary-400 transition-colors">견적 문의</Link></li>
              <li className="text-gray-600">평일 09:00 – 18:00</li>
              <li className="text-gray-600">주말 · 공휴일 휴무</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-600">
          <p>© 2025 헬로푸드. All rights reserved.</p>
          <p>사업자등록번호: 000-00-00000 · 대표: 홍길동</p>
        </div>
      </div>
    </footer>
  );
}
