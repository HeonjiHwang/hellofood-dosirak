import Link from "next/link";

const stats = [
  { value: "2,000+", label: "일일 도시락 생산량" },
  { value: "500+", label: "고객사" },
  { value: "10년+", label: "서비스 경험" },
  { value: "98%", label: "재주문율" },
];

const services = [
  {
    title: "정기 배송 도시락",
    desc: "매일 정해진 시간에 신선한 도시락을 배송합니다. 매주 새롭게 구성되는 메뉴로 질리지 않습니다.",
    href: "/regular-delivery",
    tag: "REGULAR DELIVERY",
  },
  {
    title: "단체 도시락",
    desc: "기업 임직원 식사부터 건설 현장, 행사까지. 인원 규모에 맞춰 안정적으로 공급합니다.",
    href: "/group-lunchbox",
    tag: "GROUP ORDER",
  },
  {
    title: "케이터링",
    desc: "세미나, 파티, 기념 행사를 위한 케이터링. 메뉴 기획부터 현장 세팅까지 함께합니다.",
    href: "/quote",
    tag: "CATERING",
  },
];

const features = [
  { title: "국내산 식재료", desc: "검증된 국내산 재료만 사용합니다." },
  { title: "전문 조리사", desc: "경력 10년 이상 조리사가 직접 만듭니다." },
  { title: "정시 배송", desc: "약속한 시간을 반드시 지킵니다." },
  { title: "합리적 가격", desc: "대량 생산으로 최고의 가성비를 실현합니다." },
  { title: "맞춤 메뉴 구성", desc: "고객사 특성에 맞는 메뉴를 설계합니다." },
  { title: "HACCP 인증", desc: "엄격한 위생 기준을 매일 준수합니다." },
];

const testimonials = [
  {
    company: "㈜테크스타트",
    role: "총무팀장",
    name: "김민준",
    text: "직원 80명 점심 식사를 매일 해결하기 어려웠는데, 헬로푸드 덕분에 걱정이 없어졌습니다. 메뉴 다양성이나 품질 모두 만족합니다.",
    rating: 5,
  },
  {
    company: "한솔초등학교",
    role: "행정실장",
    name: "이서연",
    text: "학교 현장학습마다 단체 도시락을 맡기고 있습니다. 항상 시간을 지키고 아이들도 맛있게 먹습니다.",
    rating: 5,
  },
  {
    company: "베스트이벤트",
    role: "대표",
    name: "박지호",
    text: "세미나 케이터링으로 처음 이용한 이후 단골이 됐습니다. 음식 세팅까지 꼼꼼하게 챙겨주셔서 행사가 매끄럽게 진행됩니다.",
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-28 md:py-36">
          <div className="max-w-3xl">
            <p className="text-primary-400 text-sm font-medium tracking-widest uppercase mb-6">
              Hello Food — 정기배송 · 단체배송 · 케이터링
            </p>
            <h1 className="text-4xl md:text-6xl font-bold leading-[1.15] tracking-tight mb-7 text-white">
              신선한 도시락,<br />
              매일 제시간에.
            </h1>
            <p className="text-lg text-gray-400 mb-10 leading-relaxed max-w-xl">
              헬로푸드는 10년간 500개 이상의 기업과 기관에 도시락을 공급해왔습니다.
              정기배송, 단체, 케이터링 어떤 형태든 믿고 맡길 수 있습니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-primary-600 text-white rounded-lg font-semibold text-sm hover:bg-primary-700 transition-colors"
              >
                무료 견적 받기
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/customer-cases"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-white/8 text-gray-200 border border-white/15 rounded-lg font-semibold text-sm hover:bg-white/12 transition-colors"
              >
                고객사례 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center px-4 first:pl-0 last:pr-0">
                <div className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-primary-600 text-xs font-semibold tracking-widest uppercase mb-3">Services</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              서비스 안내
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Link
                key={s.title}
                href={s.href}
                className="group border border-gray-200 rounded-xl p-8 hover:border-primary-300 hover:shadow-md transition-all duration-300"
              >
                <p className="text-xs font-semibold tracking-widest text-gray-400 mb-4">{s.tag}</p>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-primary-700 transition-colors">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">{s.desc}</p>
                <span className="inline-flex items-center text-sm font-medium text-primary-600 gap-1.5 group-hover:gap-2.5 transition-all">
                  자세히 보기
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-primary-600 text-xs font-semibold tracking-widest uppercase mb-3">Why Hello Food</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-5">
                헬로푸드를<br />선택하는 이유
              </h2>
              <p className="text-gray-500 leading-relaxed text-sm">
                단순히 도시락을 배송하는 것이 아닙니다.<br />
                매일 반복되는 한 끼를 더 나은 경험으로 만들어갑니다.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {features.map((f) => (
                <div key={f.title} className="bg-white rounded-xl p-5 border border-gray-100">
                  <h3 className="font-semibold text-gray-900 text-sm mb-1.5">{f.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-primary-600 text-xs font-semibold tracking-widest uppercase mb-3">Reviews</p>
            <div className="flex items-end justify-between">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">고객 후기</h2>
              <Link href="/customer-cases" className="text-sm text-gray-400 hover:text-primary-600 transition-colors hidden md:flex items-center gap-1">
                전체 보기
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-gray-50 rounded-xl p-7 border border-gray-100">
                <div className="flex gap-0.5 mb-5">
                  {[...Array(t.rating)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-6">&quot;{t.text}&quot;</p>
                <div className="flex items-center gap-3 pt-5 border-t border-gray-200">
                  <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold text-xs">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-xs">{t.name} · {t.role}</div>
                    <div className="text-xs text-gray-400">{t.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary-700">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
            견적 문의는 무료입니다
          </h2>
          <p className="text-primary-200 mb-10 text-base leading-relaxed">
            정기배송, 단체 주문, 케이터링 어떤 형태든<br />
            담당자가 맞춤 견적을 빠르게 안내해드립니다.
          </p>
          <Link
            href="/quote"
            className="inline-flex items-center px-8 py-3.5 bg-white text-primary-700 rounded-lg font-semibold text-sm hover:bg-primary-50 transition-colors"
          >
            지금 견적 받기
          </Link>
        </div>
      </section>
    </div>
  );
}
