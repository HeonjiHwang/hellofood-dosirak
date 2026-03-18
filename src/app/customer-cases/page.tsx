import Link from "next/link";

const cases = [
  {
    company: "㈜테크스타트",
    industry: "IT · 스타트업",
    service: "정기배송",
    people: "85명",
    period: "14개월",
    summary: "구내식당 없는 80여 명 규모의 스타트업. 매일 점심 도시락 정기배송으로 직원 만족도와 업무 집중도를 동시에 높였습니다.",
    results: ["점심 이탈 시간 45분 → 15분 단축", "직원 만족도 78% → 94% 향상", "월 식대 예산 20% 절감"],
    quote: "처음엔 반신반의했는데, 직원들이 너무 좋아해서 계속 이용하게 됐습니다. 메뉴도 다양하고 항상 맛있어요.",
    author: "김민준",
    role: "총무팀장",
  },
  {
    company: "한솔초등학교",
    industry: "교육기관",
    service: "단체배송",
    people: "240명",
    period: "2년",
    summary: "전교생 현장학습 및 교직원 행사 때마다 이용하는 단체 도시락. 아이들의 입맛을 고려한 맞춤 메뉴로 만족도가 높습니다.",
    results: ["현장학습 10회 이상 연속 이용", "교직원 행사 5회 케이터링 진행", "음식 잔반율 80% 감소"],
    quote: "아이들이 도시락을 정말 잘 먹어요. 메뉴 구성이 아이들 입맛에 딱 맞고 배송도 항상 정확합니다.",
    author: "이서연",
    role: "행정실장",
  },
  {
    company: "베스트이벤트",
    industry: "행사 기획",
    service: "케이터링",
    people: "150~500명",
    period: "3년",
    summary: "연간 50건 이상의 세미나·전시·기업행사를 진행하는 이벤트 기획사. 다양한 규모의 케이터링을 안정적으로 공급받고 있습니다.",
    results: ["연간 케이터링 50건+ 진행", "클라이언트 재계약률 95%", "0건의 배송 지연 사고"],
    quote: "케이터링 파트너로 헬로푸드를 선택한 건 최고의 결정이었습니다. 세팅까지 완벽하게 도와주십니다.",
    author: "박지호",
    role: "대표",
  },
  {
    company: "현대건설 현장",
    industry: "건설",
    service: "단체배송",
    people: "120명",
    period: "8개월",
    summary: "대형 건설 현장 인부 120명 대상 매일 아침·점심 도시락 공급. 현장 접근 어려움에도 정확한 시간 배송을 유지했습니다.",
    results: ["하루 240개 안정 공급", "배송 시간 준수율 99.5%", "인부 식사 만족도 92%"],
    quote: "힘든 현장 일인데 맛있는 밥 덕분에 힘이 납니다. 현장까지 찾아와 주시는 것만으로 감사합니다.",
    author: "최현수",
    role: "현장소장",
  },
  {
    company: "강남세무법인",
    industry: "전문직 · 법인",
    service: "정기배송",
    people: "32명",
    period: "10개월",
    summary: "소규모 전문직 사무실 직원 식사. 법인카드 결제 및 세금계산서 발행의 편의성으로 선택했습니다.",
    results: ["점심 외출 빈도 60% 감소", "세금계산서 자동 발행으로 업무 효율화", "직원 만족도 향상"],
    quote: "식사가 해결되니 업무 리듬이 유지되더라고요. 법인 처리도 편하고 서비스도 만족스럽습니다.",
    author: "정수아",
    role: "대표세무사",
  },
  {
    company: "여의도 컨벤션센터",
    industry: "컨벤션 · 전시",
    service: "케이터링",
    people: "300~800명",
    period: "1년",
    summary: "대규모 컨벤션 및 국제 행사 케이터링. 다국적 참가자를 위한 다양한 메뉴 구성과 전문 세팅 서비스로 행사 품격을 높였습니다.",
    results: ["연 12회 대형 행사 케이터링", "해외 VIP 만족도 호평", "행사 시간 내 전량 소진"],
    quote: "국제 행사에도 손색없는 음식과 서비스 수준입니다. 내년에도 믿고 맡기겠습니다.",
    author: "윤재현",
    role: "행사팀장",
  },
];

const serviceTag: Record<string, string> = {
  정기배송: "text-primary-700 bg-primary-50 border-primary-200",
  단체배송: "text-amber-700 bg-amber-50 border-amber-200",
  케이터링: "text-rose-700 bg-rose-50 border-rose-200",
};

const stats = [
  { value: "500+", label: "누적 고객사" },
  { value: "300만+", label: "제공된 도시락 수" },
  { value: "4.9 / 5.0", label: "평균 만족도" },
  { value: "92%", label: "재계약률" },
];

export default function CustomerCasesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-950 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-primary-400 text-xs font-semibold tracking-widest uppercase mb-5">
            Customer Cases
          </p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-5">
            500개 이상의 기업과 기관이<br />
            헬로푸드를 선택했습니다
          </h1>
          <p className="text-gray-400 text-base max-w-2xl leading-relaxed">
            다양한 업종과 규모의 고객들이 어떻게 헬로푸드 서비스를 활용하는지 확인해보세요.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
            {stats.map((s) => (
              <div key={s.label} className="text-center px-4">
                <div className="text-3xl font-bold text-gray-900 tracking-tight mb-1">{s.value}</div>
                <div className="text-sm text-gray-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cases Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-5">
            {cases.map((c) => (
              <div key={c.company} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-all">
                {/* Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-bold text-gray-900 text-base">{c.company}</h3>
                    <span className={`flex-shrink-0 px-2.5 py-0.5 rounded-md text-xs font-medium border ${serviceTag[c.service]}`}>
                      {c.service}
                    </span>
                  </div>
                  <div className="flex gap-4 text-xs text-gray-400 mb-4">
                    <span>{c.industry}</span>
                    <span>·</span>
                    <span>{c.people}</span>
                    <span>·</span>
                    <span>이용 {c.period}</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{c.summary}</p>
                </div>

                {/* Results */}
                <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">도입 성과</p>
                  <ul className="space-y-1.5">
                    {c.results.map((r) => (
                      <li key={r} className="flex items-center gap-2 text-xs text-gray-600">
                        <svg className="w-3.5 h-3.5 text-primary-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quote */}
                <div className="px-6 py-5">
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 italic">
                    &quot;{c.quote}&quot;
                  </p>
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold text-xs">
                      {c.author[0]}
                    </div>
                    <span className="text-xs text-gray-500">
                      <span className="font-semibold text-gray-700">{c.author}</span> · {c.role} · {c.company}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center text-xs text-gray-400 mb-10 uppercase tracking-widest font-semibold">
            함께하는 고객사
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "㈜테크스타트", "한솔초등학교", "베스트이벤트", "현대건설",
              "강남세무법인", "여의도컨벤션센터", "㈜그린패키징", "서울의료원",
              "MBC아카데미", "㈜이노텍", "부산항만공사", "한국도로공사",
            ].map((name) => (
              <div
                key={name}
                className="px-4 py-2 bg-gray-50 rounded-lg text-xs text-gray-500 border border-gray-100"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-700">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-4">
            헬로푸드와 함께할 준비가 되셨나요?
          </h2>
          <p className="text-primary-200 text-sm mb-8">
            500개 이상의 기업·기관이 선택한 헬로푸드.<br />
            지금 무료 견적을 받아보세요.
          </p>
          <Link
            href="/quote"
            className="inline-block px-8 py-3.5 bg-white text-primary-700 rounded-lg font-semibold text-sm hover:bg-primary-50 transition-colors"
          >
            무료 견적 문의하기
          </Link>
        </div>
      </section>
    </div>
  );
}
