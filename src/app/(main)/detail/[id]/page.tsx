// src/app/(main)/detail/[id]/page.tsx

import LectureSummary from '@/features/lectures/components/detail/LectureSummary';
import Curriculum from '@/features/lectures/components/detail/Curriculum';
import Reviews from '@/features/lectures/components/detail/Reviews';
import ButtonApply from '@/features/lectures/components/detail/ButtonApply';
import AverageReview from '@/features/lectures/components/detail/AverageReview';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  getLectureByIdAction,
  getReviewByIdAction,
} from '@/features/lectures/actions';
import type { Lecture } from '@/features/lectures/types';
import { notFound, redirect } from 'next/navigation';
import { getParam } from '@/shared/utils';

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function LectureDetailPage({
  params,
  searchParams,
}: PageProps) {
  const { id } = await params;
  const pageParam = getParam((await searchParams).page) || '1';

  const page = pageParam ? parseInt(pageParam) : 1;

  // 강의 데이터 불러오기
  // const [lectureState, reviewState] = await Promise.all([
  //   getLectureByIdAction(parseInt(id)),
  //   getReviewByIdAction(parseInt(id), page),
  // ]);
  // if (!lectureState.success || !reviewState.success) {
  //   console.log(lectureState.message || reviewState.message);
  //   return notFound();
  // }

  // const lecture = lectureState.data!;
  // const reviewData = reviewState.data!;

  // Mock Data
  const lecture: Lecture = {
    id: parseInt(id),
    title: 'Next.js 14 완벽 가이드 (Mock)',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2670&auto=format&fit=crop',
    level: 'INTERMEDIATE',
    categoryId: '1',
    ratingAverage: 4.8,
    enrollmentCount: 1240,
    description:
      'Next.js 14의 App Router부터 Server Action까지, 최신 기술을 실무 레벨로 학습합니다. 실제 프로젝트를 만들며 배우는 실전 강의입니다.',
    instructorDisplayName: '김개발',
    instructorId: 'instructor-1',
    createdAt: '2024-01-01',
    chapters: [
      {
        id: 1,
        chapterTitle: '섹션 1. 오리엔테이션',
        lessons: [
          {
            id: 1,
            lessonTitle: '강의 소개',
            lessonTypeDisplayName: 'VIDEO',
            isFreePreview: true,
            lessonOrder: 1,
            quizQuestions: null,
            duration: '10:00',
          },
          {
            id: 2,
            lessonTitle: '환경 설정',
            lessonTypeDisplayName: 'VIDEO',
            isFreePreview: false,
            lessonOrder: 2,
            quizQuestions: null,
            duration: '15:00',
          },
        ],
      },
      {
        id: 2,
        chapterTitle: '섹션 2. Next.js 기초',
        lessons: [
          {
            id: 3,
            lessonTitle: 'App Router란?',
            lessonTypeDisplayName: 'VIDEO',
            isFreePreview: false,
            lessonOrder: 1,
            quizQuestions: null,
            duration: '20:00',
          },
          {
            id: 4,
            lessonTitle: 'Routing 기본',
            lessonTypeDisplayName: 'VIDEO',
            isFreePreview: false,
            lessonOrder: 2,
            quizQuestions: null,
            duration: '25:00',
          },
        ],
      },
    ],
  };

  const reviewData: any = {
    content: [
      {
        reviewId: 1,
        content: '정말 좋은 강의입니다! 실무에 많은 도움이 되었어요.',
        rating: 5,
        reviewerName: '이수강',
        createdAt: '2024-02-01',
      },
      {
        reviewId: 2,
        content: '설명이 아주 친절하고 이해하기 쉽습니다.',
        rating: 4.5,
        reviewerName: '박학생',
        createdAt: '2024-01-28',
      },
    ],
    pageable: {
      pageNumber: page - 1,
    },
    totalPages: 10,
    totalElements: 100,
  };

  if (isNaN(page) || page <= 0 || page - 1 > reviewData.totalPages) {
    redirect(`/detail/${id}`);
  }

  return (
    <div className="flex flex-col items-center min-h-screen pb-20 w-full">
      {/* 상단 요약 영역 */}
      <LectureSummary lecture={lecture} />

      {/* 메인 컨텐츠 영역 */}
      <div className="px-4 md:px-8 py-12 flex flex-col md:flex-row gap-12 w-full">
        {/* 왼쪽: 상세 + 탭(커리큘럼 / 리뷰) */}
        <div className="flex-1">
          {/* 탭 영역 */}
          <div className="mt-12">
            <Tabs defaultValue="curriculum" className="">
              <TabsList className="bg-transparent mb-10">
                <TabsTrigger
                  value="curriculum"
                  className="px-6 py-3 h-12 border-0 text-base dark:data-[state=active]:text-indigo-500  dark:data-[state=active]:bg-transparent dark:text-muted-foreground rounded-none cursor-pointer hover:bg-zinc-900 dark:data-[state=active]:hover:bg-zinc-900 
                  relative
                  after:absolute
                  after:left-0
                  after:bottom-0
                  after:h-0.5
                  after:w-full
                  after:bg-transparent
                data-[state=active]:after:bg-indigo-500"
                >
                  커리큘럼
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="px-6 py-3 h-12 border-0 dark:data-[state=active]:text-indigo-500  dark:data-[state=active]:bg-transparent dark:text-muted-foreground rounded-none cursor-pointer hover:bg-zinc-900 dark:data-[state=active]:hover:bg-zinc-900 
                  relative
                  after:absolute
                  after:left-0
                  after:bottom-0
                  after:h-0.5
                  after:w-full
                  after:bg-transparent
                data-[state=active]:after:bg-indigo-500"
                >
                  리뷰
                </TabsTrigger>
              </TabsList>

              {/* 커리큘럼 탭 */}
              <TabsContent value="curriculum" className="space-y-6">
                <Curriculum curriculum={lecture.chapters!} />
              </TabsContent>

              {/* 수강평 탭 */}
              <TabsContent value="reviews" className="space-y-6">
                <AverageReview
                  reviews={reviewData}
                  ratingAverage={lecture.ratingAverage}
                />
                <Reviews reviewData={reviewData} />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
