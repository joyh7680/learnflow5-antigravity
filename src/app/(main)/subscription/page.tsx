'use client';

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Check,
  Zap,
  BookOpen,
  Trophy,
  Users,
  MessageCircle,
  PlayCircle,
  Sparkles,
} from 'lucide-react';

export default function SubscriptionPage() {
  const benefits = [
    {
      icon: <BookOpen className="w-6 h-6 text-indigo-400" />,
      title: '모든 강의 무제한 수강',
      description: '프론트엔드부터 백엔드, AI까지 4,800개 이상의 프리미엄 강의',
    },
    {
      icon: <Sparkles className="w-6 h-6 text-indigo-400" />,
      title: 'AI 튜터와 실시간 학습',
      description: '모르는 내용이 있을 땐 언제든지 AI에게 질문하고 답변받기',
    },
    {
      icon: <Trophy className="w-6 h-6 text-indigo-400" />,
      title: '링크드인 인증 수료증',
      description: '강의 완강 시 전문성을 증명할 수 있는 공식 수료증 발급',
    },
    {
      icon: <Users className="w-6 h-6 text-indigo-400" />,
      title: '멤버십 전용 커뮤니티',
      description: '함께 성장하는 개발자들과의 네트워킹 및 지식 공유',
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white pb-20">
      {/* Hero Section */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-indigo-500/10 via-zinc-950/50 to-zinc-950 z-0" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-indigo-500/20 blur-[120px] rounded-full z-0" />

        <div className="relative z-10 container mx-auto text-center max-w-4xl">
          <Badge className="mb-6 bg-indigo-500/10 text-indigo-400 border-indigo-500/20 hover:bg-indigo-500/20 px-4 py-1.5 text-sm backdrop-blur-sm">
            프리미엄 멤버십
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-linear-to-b from-white to-white/60">
            성장의 한계를 뛰어넘는
            <br />
            가장 확실한 방법
          </h1>
          <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            월 9,900원으로 현업 전문가들의 모든 노하우를 내 것으로 만드세요.
            <br />
            지금 시작하면 7일간 무료로 체험해볼 수 있습니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/subscription/payment">
              <Button
                size="lg"
                className="text-lg px-8 py-6 rounded-full bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 transition-all hover:scale-105"
              >
                멤버십 시작하기
                <Zap className="w-5 h-5 ml-2 fill-current" />
              </Button>
            </Link>
          </div>
          <p className="mt-4 text-sm text-zinc-500">
            언제든지 해지 가능 · 위약금 없음
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-zinc-900/30 border-y border-zinc-800/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">
              압도적인 성장 경험을 제공합니다
            </h2>
            <p className="text-zinc-400">
              단순한 강의 시청을 넘어, 학습 효과를 극대화하는 다양한 기능을
              지원합니다
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-indigo-500/30 transition-colors group"
              >
                <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center mb-6 border border-zinc-700 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/30 transition-all">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-300 transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-lg">
          <div className="relative p-1 rounded-3xl bg-linear-to-b from-indigo-500/20 to-zinc-800/20 border border-indigo-500/20">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <Badge className="bg-indigo-500 text-white px-4 py-1 shadow-lg shadow-indigo-500/20">
                베스트 플랜
              </Badge>
            </div>

            <div className="bg-zinc-900/90 backdrop-blur-xl rounded-[20px] p-8 md:p-10 border border-zinc-800">
              <div className="text-center mb-8">
                <h3 className="text-lg font-medium text-zinc-300 mb-2">
                  월간 멤버십
                </h3>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-5xl font-bold text-white tracking-tight">
                    9,900
                  </span>
                  <span className="text-2xl text-zinc-500 mb-1">원</span>
                  <span className="text-zinc-500 mb-1">/월</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  '모든 강의 무제한 수강',
                  '신규 강의 업데이트 즉시 이용',
                  'AI 튜터 무제한 질문 이용권',
                  '전용 커뮤니티 이용 권한',
                  '모바일 앱 오프라인 재생',
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-indigo-400" />
                    </div>
                    <span className="text-zinc-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <Link href="/subscription/payment" className="block w-full">
                <Button className="w-full py-6 text-lg rounded-xl bg-white text-zinc-950 hover:bg-zinc-200 font-bold">
                  지금 시작하기
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Link */}
      <div className="text-center pb-12">
        <p className="text-zinc-500 text-sm">
          궁금한 점이 있으신가요?
          <button className="ml-2 text-zinc-400 hover:text-white underline underline-offset-4">
            자주 묻는 질문 확인하기
          </button>
        </p>
      </div>
    </div>
  );
}
