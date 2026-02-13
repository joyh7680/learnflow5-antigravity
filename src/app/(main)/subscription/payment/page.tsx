'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Check, CreditCard } from 'lucide-react';

export default function CheckoutPage() {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] py-12 px-4">
      <div className="w-full max-w-lg bg-zinc-900/40 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-8 bg-zinc-900 border-b border-zinc-800 text-center">
          <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <CreditCard className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">
            프리미엄 멤버십 구독
          </h1>
          <p className="text-zinc-400">
            월 9,900원으로 모든 강의를 무제한 수강하세요
          </p>
        </div>

        <div className="p-8 space-y-8">
          {/* Benefits Card */}
          <div className="bg-zinc-800/30 rounded-xl p-6 border border-zinc-700/50">
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold text-white">상품 정보</span>
              <Badge className="bg-primary/20 text-primary border-primary/30">
                월간 구독
              </Badge>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-zinc-700/50">
              <span className="text-zinc-300">강의 무제한 수강</span>
              <span className="text-white font-medium">포함</span>
            </div>
            <div className="flex justify-between items-center pt-3">
              <span className="text-zinc-300">결제 금액</span>
              <span className="text-xl font-bold text-white">9,900원/월</span>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">결제 수단</h3>
            <div className="flex items-center gap-3 p-4 rounded-xl border border-primary bg-primary/10 cursor-pointer transition-all">
              <div className="w-5 h-5 rounded-full border-4 border-primary bg-white box-border" />
              <span className="font-medium text-white">토스페이</span>
              <Badge variant="secondary" className="ml-auto text-xs">
                간편결제
              </Badge>
            </div>
          </div>

          {/* Payment Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white mb-2">결제 정보</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-zinc-400">
                <span>할부</span>
                <span>일시불</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>총 상품 금액</span>
                <span>9,900원</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-zinc-800">
                <span className="font-semibold text-zinc-200">
                  최종 결제 금액
                </span>
                <span className="text-2xl font-bold text-primary">9,900원</span>
              </div>
            </div>
          </div>

          {/* Agreement */}
          <div className="flex items-start gap-3 p-4 bg-zinc-800/30 rounded-lg">
            <div className="relative flex items-center">
              <input
                type="checkbox"
                id="agreement"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-zinc-600 bg-zinc-800 transition-all checked:border-primary checked:bg-primary"
              />
              <Check className="pointer-events-none absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 transition-opacity peer-checked:opacity-100" />
            </div>
            <label
              htmlFor="agreement"
              className="text-sm text-zinc-400 cursor-pointer select-none"
            >
              <span className="font-medium text-zinc-300 block mb-1">
                정기 결제에 동의합니다.
              </span>
              언제든지 해지할 수 있으며, 해지 시 추가 결제는 진행되지 않습니다.
            </label>
          </div>

          {/* Action Button */}
          <button
            disabled={!agreed}
            className={`w-full py-4 text-lg font-bold rounded-xl transition-all ${
              agreed
                ? 'bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-primary/20'
                : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
            }`}
          >
            멤버십 시작하기
          </button>
        </div>
      </div>

      <div className="mt-8 text-center text-xs text-zinc-500 max-w-md space-y-1">
        <p>· 결제 정보는 SSL 프로토콜로 안전하게 전송됩니다.</p>
        <p>· 선택한 멤버십에 따라 매월 자동으로 결제됩니다.</p>
      </div>
    </div>
  );
}
