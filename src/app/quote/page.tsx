"use client";

import { useState } from "react";

type TabKey = "regular" | "group" | "catering";

const tabs: { key: TabKey; label: string; desc: string }[] = [
  { key: "regular", label: "정기배송", desc: "개인·직장 정기 도시락" },
  { key: "group", label: "단체배송", desc: "기업·학교·현장 단체 주문" },
  { key: "catering", label: "케이터링", desc: "행사·세미나·파티" },
];

function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-sm font-medium text-gray-700 mb-1.5">
      {children}{required && <span className="text-red-400 ml-0.5">*</span>}
    </label>
  );
}

function Input({ label, name, type = "text", placeholder, required }: {
  label: string; name: string; type?: string; placeholder?: string; required?: boolean;
}) {
  return (
    <div>
      <Label required={required}>{label}</Label>
      <input
        type={type} name={name} placeholder={placeholder} required={required}
        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 text-sm transition placeholder:text-gray-300"
      />
    </div>
  );
}

function Select({ label, name, options, required }: {
  label: string; name: string; options: string[]; required?: boolean;
}) {
  return (
    <div>
      <Label required={required}>{label}</Label>
      <select
        name={name} required={required}
        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 text-sm transition text-gray-700"
      >
        <option value="">선택해주세요</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function Textarea({ label, name, placeholder, rows = 4 }: {
  label: string; name: string; placeholder?: string; rows?: number;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <textarea
        name={name} placeholder={placeholder} rows={rows}
        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 text-sm resize-none transition placeholder:text-gray-300"
      />
    </div>
  );
}

function RegularForm() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input label="담당자 이름" name="name" placeholder="홍길동" required />
        <Input label="연락처" name="phone" type="tel" placeholder="010-0000-0000" required />
      </div>
      <Input label="이메일" name="email" type="email" placeholder="example@email.com" required />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Select label="인원 수" name="headcount" required
          options={["1~5명", "6~10명", "11~20명", "21~50명", "51~100명", "100명 이상"]} />
        <Select label="배송 희망 시간" name="delivery_time"
          options={["07:00–08:00", "08:00–09:00", "11:00–12:00", "12:00–13:00"]} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Select label="배송 요일" name="delivery_days"
          options={["평일(월~금)", "월/수/금", "화/목", "매일"]} />
        <Input label="배송 희망 시작일" name="start_date" type="date" />
      </div>
      <Input label="배송 주소" name="address" placeholder="도로명 주소" required />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Select label="1인 예산" name="budget"
          options={["5,000원 이하", "5,000~7,000원", "7,000~10,000원", "10,000원 이상"]} />
        <Select label="식단 유형" name="diet_type"
          options={["일반", "저칼로리", "채식", "한식 위주", "다양하게"]} />
      </div>
      <Textarea label="추가 요청 사항" name="note"
        placeholder="알레르기, 기피 식재료, 특별 요청 등을 적어주세요." />
    </div>
  );
}

function GroupForm() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input label="회사·기관명" name="company" placeholder="(주)헬로푸드" required />
        <Input label="담당자 이름" name="name" placeholder="홍길동" required />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input label="연락처" name="phone" type="tel" placeholder="010-0000-0000" required />
        <Input label="이메일" name="email" type="email" placeholder="example@email.com" required />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input label="주문 수량" name="quantity" type="number" placeholder="예: 50" required />
        <Select label="납품 주기" name="frequency"
          options={["1회성", "주 1~2회", "주 3~5회", "매일(정기)"]} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Select label="배송 희망 시간" name="delivery_time"
          options={["07:00–08:00", "08:00–09:00", "11:00–12:00", "12:00–13:00"]} />
        <Select label="1인 예산" name="budget"
          options={["5,000원 이하", "5,000~7,000원", "7,000~10,000원", "10,000원 이상"]} />
      </div>
      <Input label="배송 주소" name="address" placeholder="도로명 주소" required />
      <Select label="도시락 용도" name="purpose"
        options={["직원 식사", "회의·세미나", "야유회·행사", "현장 인부 식사", "기타"]} />
      <Textarea label="추가 요청 사항" name="note"
        placeholder="메뉴 선호도, 알레르기, 반찬 구성 등 요청 사항을 적어주세요." />
    </div>
  );
}

function CateringForm() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input label="담당자·회사명" name="name" placeholder="홍길동 / (주)헬로푸드" required />
        <Input label="연락처" name="phone" type="tel" placeholder="010-0000-0000" required />
      </div>
      <Input label="이메일" name="email" type="email" placeholder="example@email.com" required />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input label="행사 날짜" name="event_date" type="date" required />
        <Input label="행사 시간" name="event_time" type="time" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input label="예상 인원" name="headcount" type="number" placeholder="예: 100" required />
        <Select label="행사 유형" name="event_type" required
          options={["기업 세미나·워크샵", "생일·기념일 파티", "결혼식 피로연", "학교·단체 행사", "전시·박람회", "기타"]} />
      </div>
      <Input label="행사 장소" name="venue" placeholder="서울시 강남구 테헤란로 000" required />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Select label="1인 예산" name="budget"
          options={["10,000원 이하", "10,000~15,000원", "15,000~20,000원", "20,000~30,000원", "30,000원 이상"]} />
        <Select label="세팅 서비스" name="setup"
          options={["뷔페식 세팅 필요", "개별 포장 도시락", "세팅 불필요(배달만)"]} />
      </div>
      <Textarea label="행사 상세 및 요청 사항" name="note"
        placeholder="메뉴 희망, 테마, 알레르기, 기타 요청 사항을 자유롭게 적어주세요." rows={5} />
    </div>
  );
}

export default function QuotePage() {
  const [activeTab, setActiveTab] = useState<TabKey>("regular");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-10">
          <p className="text-primary-600 text-xs font-semibold tracking-widest uppercase mb-2">
            Free Quote
          </p>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-3">견적 문의</h1>
          <p className="text-sm text-gray-500">
            서비스를 선택하고 양식을 작성해주시면 영업일 기준 1일 이내 연락드립니다.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          {/* Tabs */}
          <div className="grid grid-cols-3 border-b border-gray-100">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => { setActiveTab(tab.key); setSubmitted(false); }}
                className={`py-4 px-3 text-center transition-all
                  ${activeTab === tab.key
                    ? "bg-primary-600 text-white"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                  }`}
              >
                <div className={`text-sm font-semibold ${activeTab === tab.key ? "text-white" : "text-gray-800"}`}>
                  {tab.label}
                </div>
                <div className={`text-xs mt-0.5 ${activeTab === tab.key ? "text-primary-200" : "text-gray-400"}`}>
                  {tab.desc}
                </div>
              </button>
            ))}
          </div>

          {/* Form */}
          <div className="p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">문의가 접수되었습니다</h3>
                <p className="text-sm text-gray-500 mb-8">
                  영업일 기준 1일 이내로 담당자가 연락드리겠습니다.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
                >
                  다시 문의하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {activeTab === "regular" && <RegularForm />}
                {activeTab === "group" && <GroupForm />}
                {activeTab === "catering" && <CateringForm />}

                <div className="mt-7 flex items-start gap-3 pb-6 border-b border-gray-100">
                  <input type="checkbox" id="privacy" required
                    className="mt-0.5 w-4 h-4 accent-primary-600 rounded" />
                  <label htmlFor="privacy" className="text-xs text-gray-400 leading-relaxed">
                    개인정보 수집 및 이용에 동의합니다. 수집된 정보는 견적 및 서비스 제공 목적으로만 사용됩니다.
                  </label>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full py-3.5 bg-primary-600 text-white rounded-lg font-semibold text-sm hover:bg-primary-700 active:scale-[0.99] transition-all"
                >
                  견적 문의 보내기
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Contact */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          {[
            { title: "전화", val: "02-0000-0000", sub: "평일 09:00–18:00" },
            { title: "이메일", val: "info@hellofood.co.kr", sub: "24시간 접수" },
            { title: "카카오톡", val: "@헬로푸드", sub: "평일 09:00–18:00" },
          ].map((c) => (
            <div key={c.title} className="bg-white border border-gray-100 rounded-xl p-4 text-center">
              <div className="text-xs text-gray-400 mb-1">{c.title}</div>
              <div className="font-semibold text-gray-900 text-xs">{c.val}</div>
              <div className="text-xs text-gray-400 mt-0.5">{c.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
