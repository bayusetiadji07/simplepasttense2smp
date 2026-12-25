import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Feather,
  Map as MapIcon,
  Search,
  Star,
  Volume2,
  Wand2,
  XCircle,
} from 'lucide-react';
import { AVATAR_OPTIONS } from '../data/assets';
import { speakEnglish } from '../lib/audio';
import type { AvatarId, BadgeDefinition } from '../types/app';

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1E3A8A] via-[#0284C7] to-[#0D9488] p-6 text-center text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="mb-2 h-10 w-10 text-[#FBBF24]" />
        <p className="font-display text-lg font-semibold">{fallbackTitle || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function ExplorerAvatar({
  avatarId,
  name,
  size = 'md',
}: {
  avatarId: AvatarId;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const [failed, setFailed] = useState(false);
  const preset = AVATAR_OPTIONS.find((a) => a.id === avatarId) ?? AVATAR_OPTIONS[0];
  const dims =
    size === 'sm'
      ? 'h-10 w-10 text-xs'
      : size === 'lg'
      ? 'h-20 w-20 text-xl'
      : 'h-14 w-14 text-base';

  if (preset.image && !failed) {
    return (
      <img
        src={preset.image}
        alt={`Avatar ${name}`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${dims} rounded-2xl object-cover ring-2 ring-white shadow-sm shrink-0 bg-[#FFFDF5]`}
      />
    );
  }

  const initials =
    preset.monogram ||
    name
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || '')
      .join('') ||
    'SP';

  return (
    <div
      className={`${dims} ${preset.bgClass} ${preset.textClass} flex items-center justify-center rounded-2xl font-display font-bold ring-2 ring-white shadow-sm shrink-0`}
      aria-label={`Avatar ${name}`}
    >
      {initials}
    </div>
  );
}

export function StarRating({
  stars,
  max = 3,
  size = 'sm',
}: {
  stars: number;
  max?: number;
  size?: 'sm' | 'md';
}) {
  const iconSize = size === 'md' ? 'h-5 w-5' : 'h-4 w-4';
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${stars} dari ${max} bintang`}>
      {Array.from({ length: max }).map((_, idx) => {
        const filled = idx < stars;
        return (
          <Star
            key={idx}
            className={`${iconSize} ${
              filled ? 'fill-[#FBBF24] text-[#D97706]' : 'fill-slate-100 text-slate-300'
            }`}
          />
        );
      })}
    </div>
  );
}

export function SpeakButton({ text, label = 'Dengarkan' }: { text: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => speakEnglish(text)}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#1E3A8A] transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] cursor-pointer whitespace-nowrap shrink-0"
      aria-label={`${label}: ${text}`}
    >
      <Volume2 className="h-3.5 w-3.5" />
      <span>{label}</span>
    </button>
  );
}

export function FeedbackBanner({
  isCorrect,
  title,
  explanation,
}: {
  isCorrect: boolean;
  title?: string;
  explanation: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`animate-soft-pop flex items-start gap-3 rounded-xl border p-4 text-sm ${
        isCorrect
          ? 'border-[#0D9488]/30 bg-[#0D9488]/8 text-[#0F172A]'
          : 'border-amber-300 bg-amber-50 text-[#0F172A]'
      }`}
    >
      {isCorrect ? (
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
      ) : (
        <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
      )}
      <div className="space-y-1">
        <p className={`font-semibold ${isCorrect ? 'text-[#0F766E]' : 'text-amber-900'}`}>
          {title || (isCorrect ? 'Benar!' : 'Belum tepat — coba perhatikan penjelasannya:')}
        </p>
        <p className="leading-relaxed text-slate-700">{explanation}</p>
      </div>
    </div>
  );
}

export function BadgeIcon({ id, unlocked }: { id: string; unlocked: boolean }) {
  const cls = `h-5 w-5 ${unlocked ? 'text-current' : 'text-slate-400'}`;
  switch (id) {
    case 'first_step':
      return <Compass className={cls} />;
    case 'time_traveler':
      return <MapIcon className={cls} />;
    case 'verb_hunter':
      return <BookOpen className={cls} />;
    case 'sentence_master':
      return <Wand2 className={cls} />;
    case 'grammar_detective':
      return <Search className={cls} />;
    case 'was_were_wizard':
      return <Award className={cls} />;
    case 'past_storyteller':
      return <Feather className={cls} />;
    default:
      return <Star className={cls} />;
  }
}

export function BadgeCard({
  badge,
  unlocked,
}: {
  badge: BadgeDefinition;
  unlocked: boolean;
}) {
  const toneClass =
    badge.accent === 'deep'
      ? 'bg-[#1E3A8A]/10 text-[#1E3A8A]'
      : badge.accent === 'teal'
      ? 'bg-[#0D9488]/12 text-[#0F766E]'
      : badge.accent === 'yellow'
      ? 'bg-[#FBBF24]/25 text-amber-900'
      : 'bg-[#38BDF8]/18 text-[#0369A1]';

  return (
    <div
      className={`flex items-start gap-3 rounded-xl border p-4 transition-colors ${
        unlocked
          ? 'border-slate-200 bg-white shadow-xs'
          : 'border-dashed border-slate-200 bg-slate-50/70 opacity-75'
      }`}
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
          unlocked ? toneClass : 'bg-slate-200/70 text-slate-400'
        }`}
      >
        <BadgeIcon id={badge.id} unlocked={unlocked} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-display text-sm font-semibold text-[#0F172A] truncate">{badge.name}</h4>
          <span className={`text-xs font-medium shrink-0 ${unlocked ? 'text-[#0D9488]' : 'text-slate-400'}`}>
            {unlocked ? 'Diraih' : 'Terkunci'}
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          {unlocked ? badge.descriptionId : badge.criteriaId}
        </p>
      </div>
    </div>
  );
}
