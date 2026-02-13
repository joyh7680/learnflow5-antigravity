// src/features/lectures/components/detail/Lesson.tsx'use client';

import { PlayCircle, FileQuestion, Clock } from 'lucide-react';
import type { Lesson as LessonType } from '../../types';

interface Props {
  lesson: LessonType;
  isActive?: boolean;
  onClick?: () => void;
}

export default function Lesson({ lesson, isActive, onClick }: Props) {
  const isVideo = lesson.lessonTypeDisplayName === 'VIDEO';

  return (
    <div
      onClick={isVideo ? onClick : undefined}
      className={`flex items-center justify-between p-3 rounded-md transition-colors group
        ${isActive ? 'bg-zinc-800' : 'hover:bg-zinc-800/50 cursor-pointer'}
        ${!isVideo && 'cursor-default hover:bg-transparent'}
      `}
    >
      {/* Left: Icon + Lesson title */}
      <div className="flex items-center gap-3">
        {isVideo ? (
          <PlayCircle
            className={`w-4 h-4 transition-colors ${
              isActive
                ? 'text-indigo-500'
                : 'text-zinc-500 group-hover:text-indigo-400'
            }`}
          />
        ) : (
          <FileQuestion className="w-4 h-4 text-zinc-500" />
        )}

        <span
          className={`text-sm transition-colors ${
            isActive
              ? 'text-indigo-400 font-medium'
              : 'text-zinc-300 group-hover:text-white'
          }`}
        >
          {lesson.lessonTitle}
        </span>
      </div>
    </div>
  );
}
