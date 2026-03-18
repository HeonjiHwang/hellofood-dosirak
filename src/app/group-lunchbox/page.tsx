import Link from "next/link";

const packages = [
  {
    name: "베이직",
    price: "5,500원~",
    per: "1인",
    highlight: false,
    features: [
      "밥 + 국 + 반찬 3종",
      "개별 위생 포장",
      "최소 10인 이상",
      "평일 주문",
    ],
  },
  {
    name: "스탠다드",
    price: "7,500원~",
    per: "1인",
    highlight: true,
    badge: "가장 많이 선택",
    features: [
      "밥 + 국 + 반찬 4종",
      "개별 위생 포장",
      "최소 10인 이상",
      "평일·주말 주문 가능",
      "당일 배송 가능",
      "메뉴 선택 가능",
    ],
  },
  {
    name: "프리미엄",
    price: "10,000원~",
    per: "1인",
    highlight: false,
    features: [
      "밥 + 국 + 반찬 5종",
      "고급 용기 포장",
      "최소 5인 이상",
      "365일 주문",
      "당일 배송 가능",
      "메뉴 커스터마이징",
      "전담 매니저 배정",
    ],
  },
];

const useCases = [
  { title: "기업 임직원 식사", desc: "구내식당 없는 중소기업·스타트업 직원 점심 해결" },
  { title: "건설 현장 인부 식사", desc: "현장 근로자 대상 단체 도시락 공급" },
  { title: "학교·교육기관", desc: "현장학습, 학교 행사, 급식 보완 도시락" },
  { title: "회의·세미나", desc: "사내 회의, 외부 세미나 참가자 도시락" },
  { title: "단체 야유회", desc: "회사·학교·동아리 야유회 단체 도시락" },
  { title: "의료·복지 기관", desc: "요양원, 병원, 복지관 식사 공급" },
];

const steps = [
  { step: "01", title: "문의 및 상담", desc: "전화 또는 온라인으로 인원, 날짜, 메뉴를 상담합니다." },
  { step: "02", title: "견적 확인", desc: "맞춤 견적서를 발송하고 메뉴를 확정합니다." },
  { step: "03", title: "주문 확정", desc: "결제 및 배송 정보를 최종 확인합니다." },
  { step: "04", title: "당일 배송", desc: "신선하게 제조한 후 약속 시간에 정확히 배송합니다." },
];

export default function GroupLunchboxPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-950 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-primary-400 text-xs font-semibold tracking-widest uppercase mb-5">
              Group Order
            </p>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6">
              10인부터 대규모까지,<br />단체 도시락 전문
            </h1>
            <p className="text-gray-400 text-base leading-relaxed mb-10">
              기업, 학교, 행사, 건설 현장까지. 인원 규모에 맞는 합리적인 가격으로
              신선하고 든든한 도시락을 제공합니다.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center px-7 py-3.5 bg-primary-600 text-white rounded-lg font-semibold text-sm hover:bg-primary-700 transition-colors"
            >
              단체 견적 받기
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-primary-600 text-xs font-semibold tracking-widest uppercase mb-3">Use Cases</p>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">이런 곳에서 이용합니다</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {useCases.map((u) => (
              <div key={u.title} className="p-6 rounded-xl border border-gray-100 hover:border-primary-200 hover:bg-primary-50/40 transition-all">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">{u.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-primary-600 text-xs font-semibold tracking-widest uppercase mb-3">Pricing</p>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">도시락 패키지</h2>
            <p className="text-gray-500 mt-2 text-sm">모든 패키지는 영양 균형을 고려한 메뉴로 구성됩니다.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-xl p-7 relative ${pkg.highlight
                  ? "bg-primary-700 text-white ring-2 ring-primary-500"
                  : "bg-white border border-gray-200"
                }`}
              >
                {pkg.badge && (
                  <span className="absolute -top-3 left-6 px-3 py-1 bg-primary-500 text-white text-xs font-semibold rounded-full">
                    {pkg.badge}
                  </span>
                )}
                <h3 className={`text-lg font-bold mb-1 ${pkg.highlight ? "text-white" : "text-gray-900"}`}>
                  {pkg.name}
                </h3>
                <div className={`text-2xl font-bold mb-0.5 ${pkg.highlight ? "text-white" : "text-gray-900"}`}>
                  {pkg.price}
                </div>
                <div className={`text-xs mb-6 ${pkg.highlight ? "text-primary-200" : "text-gray-400"}`}>
                  / {pkg.per} · 부가세 별도
                </div>
                <ul className="space-y-2 mb-8">
                  {pkg.features.map((f) => (
                    <li key={f} className={`flex items-center gap-2 text-sm ${pkg.highlight ? "text-primary-100" : "text-gray-600"}`}>
                      <svg className={`w-4 h-4 flex-shrink-0 ${pkg.highlight ? "text-primary-300" : "text-primary-500"}`}
                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/quote"
                  className={`block w-full text-center py-2.5 rounded-lg text-sm font-semibold transition-colors
                    ${pkg.highlight
                      ? "bg-white text-primary-700 hover:bg-primary-50"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                >
                  이 패키지로 문의
                </Link>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-5">
            * 가격은 메뉴 구성, 인원, 납품 주기에 따라 변동될 수 있습니다. 정확한 가격은 견적 문의 후 안내드립니다.
          </p>
        </div>
      </section>

      {/* Order Steps */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-primary-600 text-xs font-semibold tracking-widest uppercase mb-3">Process</p>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">주문 프로세스</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.step} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-5 left-[calc(50%+24px)] right-[-calc(50%-24px)] h-px bg-gray-200 w-full" />
                )}
                <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white text-xs font-bold mb-4">
                  {s.step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1.5 text-sm">{s.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-3">
            단체 도시락 견적이 필요하신가요?
          </h2>
          <p className="text-gray-500 text-sm mb-8">
            인원, 날짜, 예산을 알려주시면 맞춤 견적을 빠르게 안내드립니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/quote"
              className="px-7 py-3.5 bg-primary-600 text-white rounded-lg font-semibold text-sm hover:bg-primary-700 transition-colors"
            >
              온라인 견적 문의
            </Link>
            <a
              href="tel:02-0000-0000"
              className="px-7 py-3.5 bg-white text-gray-700 border border-gray-200 rounded-lg font-semibold text-sm hover:bg-gray-50 transition-colors"
            >
              02-0000-0000 전화 문의
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
