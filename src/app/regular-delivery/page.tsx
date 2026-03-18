import Link from "next/link";

const plans = [
  {
    name: "라이트",
    price: "5,900원",
    desc: "간편하고 부담 없이",
    highlight: false,
    features: [
      "밥 + 국 + 반찬 2종",
      "주 2~3회 배송",
      "기본 메뉴 제공",
      "개별 포장",
    ],
  },
  {
    name: "밸런스",
    price: "7,900원",
    desc: "영양 균형 도시락",
    highlight: true,
    badge: "인기",
    features: [
      "밥 + 국 + 반찬 4종",
      "주 3~5회 배송",
      "주간 메뉴 사전 알림",
      "개별 위생 포장",
      "메뉴 변경 가능",
    ],
  },
  {
    name: "프리미엄",
    price: "11,900원",
    desc: "정성 가득 프리미엄",
    highlight: false,
    features: [
      "밥 + 국 + 반찬 5종",
      "매일 배송 (주 5~7회)",
      "맞춤 메뉴 선택",
      "프리미엄 용기",
      "전담 영양사 메뉴 구성",
      "주간 식단표 제공",
    ],
  },
];

const menuSamples = [
  { day: "월요일", main: "제육볶음 도시락", side: "된장국 · 깍두기 · 시금치나물 · 계란말이", cal: "620kcal" },
  { day: "화요일", main: "닭갈비 도시락", side: "미역국 · 무생채 · 콩나물무침 · 김", cal: "580kcal" },
  { day: "수요일", main: "불고기 도시락", side: "된장찌개 · 깍두기 · 도라지무침 · 계란찜", cal: "650kcal" },
  { day: "목요일", main: "고등어구이 도시락", side: "맑은국 · 배추김치 · 시금치나물 · 감자조림", cal: "560kcal" },
  { day: "금요일", main: "돈가스 도시락", side: "된장국 · 코울슬로 · 단무지 · 브로콜리", cal: "700kcal" },
];

const features = [
  {
    title: "유연한 일정 조정",
    desc: "전화 또는 카카오톡으로 배송 일정 변경, 일시정지, 취소를 간편하게 처리합니다.",
  },
  {
    title: "주간 메뉴 사전 공개",
    desc: "매주 금요일, 다음 주 메뉴를 문자·카카오톡으로 미리 안내합니다.",
  },
  {
    title: "이른 아침 배송 가능",
    desc: "원하시면 오전 7시 이전 이른 배송도 가능합니다.",
  },
  {
    title: "세금계산서 발행",
    desc: "법인 구매 시 세금계산서 발행이 가능합니다.",
  },
];

export default function RegularDeliveryPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-950 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-primary-400 text-xs font-semibold tracking-widest uppercase mb-5">
              Regular Delivery
            </p>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6">
              매일 신선한 도시락을<br />정기 구독으로
            </h1>
            <p className="text-gray-400 text-base leading-relaxed mb-10">
              바쁜 아침, 귀찮은 점심 고민 없이. 매일 정해진 시간에
              맛있고 균형 잡힌 도시락을 받아보세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-primary-600 text-white rounded-lg font-semibold text-sm hover:bg-primary-700 transition-colors"
              >
                정기배송 신청하기
              </Link>
              <a
                href="#plans"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-white/8 text-gray-200 border border-white/15 rounded-lg font-semibold text-sm hover:bg-white/12 transition-colors"
              >
                플랜 보기
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="py-5">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">{f.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-primary-600 text-xs font-semibold tracking-widest uppercase mb-3">Plans</p>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">정기배송 플랜</h2>
            <p className="text-gray-500 mt-2 text-sm">10박스 이상 주문 시 추가 할인이 적용됩니다.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl p-7 relative ${plan.highlight
                  ? "bg-primary-700 ring-2 ring-primary-500"
                  : "bg-white border border-gray-200"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-6 px-3 py-1 bg-primary-500 text-white text-xs font-semibold rounded-full">
                    {plan.badge}
                  </span>
                )}
                <h3 className={`text-lg font-bold mb-0.5 ${plan.highlight ? "text-white" : "text-gray-900"}`}>
                  {plan.name}
                </h3>
                <p className={`text-xs mb-4 ${plan.highlight ? "text-primary-300" : "text-gray-400"}`}>
                  {plan.desc}
                </p>
                <div className={`text-2xl font-bold mb-0.5 ${plan.highlight ? "text-white" : "text-gray-900"}`}>
                  {plan.price}
                </div>
                <div className={`text-xs mb-6 ${plan.highlight ? "text-primary-200" : "text-gray-400"}`}>
                  / 1식 · 부가세 포함
                </div>
                <ul className="space-y-2 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-center gap-2 text-sm ${plan.highlight ? "text-primary-100" : "text-gray-600"}`}>
                      <svg className={`w-4 h-4 flex-shrink-0 ${plan.highlight ? "text-primary-300" : "text-primary-500"}`}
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
                    ${plan.highlight
                      ? "bg-white text-primary-700 hover:bg-primary-50"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                >
                  이 플랜 신청
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Menu Sample */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-primary-600 text-xs font-semibold tracking-widest uppercase mb-3">Menu</p>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">이번 주 메뉴 샘플</h2>
            <p className="text-gray-500 mt-2 text-sm">매주 새롭게 바뀌는 메뉴로 질리지 않습니다.</p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full min-w-[580px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="py-3.5 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">요일</th>
                  <th className="py-3.5 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">메인</th>
                  <th className="py-3.5 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">반찬 구성</th>
                  <th className="py-3.5 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">칼로리</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {menuSamples.map((m) => (
                  <tr key={m.day} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 font-semibold text-gray-900 text-sm">{m.day}</td>
                    <td className="py-4 px-6 font-medium text-primary-700 text-sm">{m.main}</td>
                    <td className="py-4 px-6 text-gray-500 text-sm">{m.side}</td>
                    <td className="py-4 px-6 text-gray-400 text-sm">{m.cal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">* 메뉴는 식재료 수급 상황에 따라 변경될 수 있습니다.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-700">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-3">
            첫 달 10% 할인으로 시작하세요
          </h2>
          <p className="text-primary-200 text-sm mb-8">
            지금 신청하시면 첫 달 도시락 10% 할인 혜택을 드립니다.
          </p>
          <Link
            href="/quote"
            className="inline-block px-8 py-3.5 bg-white text-primary-700 rounded-lg font-semibold text-sm hover:bg-primary-50 transition-colors"
          >
            지금 바로 신청하기
          </Link>
        </div>
      </section>
    </div>
  );
}
