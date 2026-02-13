// src/features/lectures/components/detail/Curriculum.tsx

'use client';

import { useState } from 'react';
import { Mic, PlayCircle } from 'lucide-react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { Chapter } from '../../types';
import Lesson from './Lesson';

interface Props {
  curriculum: Chapter[];
}

export default function Curriculum({ curriculum }: Props) {
  const [selectedLessonId, setSelectedLessonId] = useState<number | null>(null);

  const handleLessonClick = (lessonId: number) => {
    setSelectedLessonId(lessonId);
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-white">강의 목차</h2>
        <span className="text-sm text-zinc-400">
          {' '}
          총 {curriculum.length}개 챕터
        </span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left: Curriculum List (70%) */}
        <div className="flex-7">
          {curriculum.length > 0 ? (
            <Accordion
              type="multiple"
              defaultValue={curriculum.map((c) => c.id.toString())}
              className="w-full space-y-4"
            >
              {curriculum.map((chapter) => (
                <AccordionItem
                  key={chapter.id}
                  value={chapter.id.toString()}
                  className="border border-zinc-800 rounded-lg px-4 bg-zinc-900/30"
                >
                  <AccordionTrigger className="hover:no-underline py-4 text-left">
                    <span className="font-semibold">
                      {chapter.chapterTitle}
                    </span>
                  </AccordionTrigger>

                  <AccordionContent className="pb-4">
                    <div className="space-y-2 pt-2">
                      {chapter.lessons.map((lesson) => (
                        <Lesson
                          key={lesson.id}
                          lesson={lesson}
                          isActive={selectedLessonId === lesson.id}
                          onClick={() => handleLessonClick(lesson.id)}
                        />
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="text-center py-12 text-zinc-400 bg-zinc-900/30 rounded-lg border border-zinc-800 border-dashed">
              커리큘럼 준비 중입니다.
            </div>
          )}
        </div>

        {/* Right: AI Summary (30%) */}
        <div className="flex-3">
          <div className="sticky top-24 bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4 text-indigo-400">
              <Mic className="w-5 h-5" />
              <h3 className="font-bold text-lg text-white">AI 영상 요약</h3>
            </div>

            {selectedLessonId ? (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-lg">
                  <h4 className="font-medium text-indigo-300 mb-2 flex items-center gap-2">
                    <PlayCircle className="w-4 h-4" />
                    선택된 레슨 요약
                  </h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    이 강의에서는 Next.js 14의 핵심 개념인 App Router와 Server
                    Components에 대해 다룹니다. 또한 기존 Pages Router와의
                    차이점, 그리고 새로운 라우팅 시스템이 가져오는 성능상의
                    이점을 실습을 통해 상세히 알아봅니다.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Key Takeaways
                  </div>
                  <ul className="space-y-2">
                    {[
                      'App Router의 기본 구조 이해',
                      'Server Actions를 활용한 데이터 처리',
                      'Streaming과 Suspense 활용법',
                    ].map((item, i) => (
                      <li
                        key={i}
                        className="text-sm text-zinc-400 flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-700 mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-3">
                <div className="p-3 bg-zinc-800/50 rounded-full">
                  <PlayCircle className="w-8 h-8 text-zinc-600" />
                </div>
                <div>
                  <p className="text-zinc-400 font-medium">
                    레슨을 선택해주세요
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">
                    레슨을 클릭하면 AI의 강의 요약을
                    <br />
                    확인할 수 있어요
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
