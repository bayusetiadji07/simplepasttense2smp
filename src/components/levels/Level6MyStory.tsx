import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, BookOpenCheck, CheckCircle2, Feather } from 'lucide-react';
import { APP_ASSETS } from '../../data/assets';
import {
  L6_CLOZE_ITEMS,
  L6_ORDER_ITEMS,
  SAMPLE_STORY,
  STORY_THEMES,
  STORY_WORD_BANK,
} from '../../data/curriculum';
import { evaluateRecountStory } from '../../lib/engine';
import { FeedbackBanner, SafeImage, SpeakButton } from '../CommonUI';
import type { LevelProgress, SavedStory } from '../../types/app';

interface Level6Props {
  progress: LevelProgress;
  studentName: string;
  savedStory?: SavedStory;
  onSound: (kind: 'correct' | 'wrong' | 'unlock') => void;
  onRecordActivity: (activityId: string, score: number, maxScore: number) => void;
  onSaveStory: (story: SavedStory) => void;
  onMaterialRead: () => void;
}

export function Level6MyStory({
  progress,
  studentName,
  savedStory,
  onSound,
  onRecordActivity,
  onSaveStory,
  onMaterialRead,
}: Level6Props) {
  const [tab, setTab] = useState<'material' | 'order' | 'cloze' | 'write'>('material');

  // Story Ordering state
  const [orderedIds, setOrderedIds] = useState<string[]>(L6_ORDER_ITEMS.map((i) => i.id));
  const [orderChecked, setOrderChecked] = useState(false);

  // Cloze state
  const [clozeAnswers, setClozeAnswers] = useState<Record<string, string>>({});

  // Story studio state
  const [themeId, setThemeId] = useState(savedStory?.themeId || STORY_THEMES[0].id);
  const [title, setTitle] = useState(savedStory?.title || 'My Last Holiday');
  const [orientation, setOrientation] = useState(savedStory?.orientation || '');
  const [events, setEvents] = useState(savedStory?.events || '');
  const [reorientation, setReorientation] = useState(savedStory?.reorientation || '');
  const [activeField, setActiveField] = useState<'orientation' | 'events' | 'reorientation'>('events');
  const [storySavedToast, setStorySavedToast] = useState(false);

  const selectedTheme = STORY_THEMES.find((t) => t.id === themeId) || STORY_THEMES[0];

  const liveRubric = useMemo(
    () => evaluateRecountStory({ title, orientation, events, reorientation }),
    [title, orientation, events, reorientation]
  );

  const moveItem = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= orderedIds.length) return;
    const copy = [...orderedIds];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setOrderedIds(copy);
    setOrderChecked(false);
  };

  const checkOrder = () => {
    setOrderChecked(true);
    let score = 0;
    orderedIds.forEach((id, idx) => {
      const item = L6_ORDER_ITEMS.find((i) => i.id === id);
      if (item && item.correctPosition === idx) score += 1;
    });
    onSound(score === 3 ? 'correct' : 'wrong');
    onRecordActivity('l6_order', score, 3);
  };

  const clozeDone = Object.keys(clozeAnswers).length === L6_CLOZE_ITEMS.length;

  useEffect(() => {
    if (clozeDone) {
      const score = L6_CLOZE_ITEMS.reduce((s, item) => s + (clozeAnswers[item.id] === item.answer ? 1 : 0), 0);
      onRecordActivity('l6_cloze', score, L6_CLOZE_ITEMS.length);
    }
  }, [clozeDone]);

  const handleCloze = (id: string, opt: string, answer: string) => {
    setClozeAnswers((prev) => {
      if (prev[id]) return prev;
      onSound(opt === answer ? 'correct' : 'wrong');
      return { ...prev, [id]: opt };
    });
  };

  const insertWord = (word: string) => {
    const append = (curr: string) => (curr.trim() ? `${curr.trimEnd()} ${word}` : word);
    if (activeField === 'orientation') setOrientation((v) => append(v));
    if (activeField === 'events') setEvents((v) => append(v));
    if (activeField === 'reorientation') setReorientation((v) => append(v));
  };

  const applyStarter = () => {
    setTitle(selectedTheme.title);
    setOrientation(selectedTheme.starters.orientation);
    setEvents(selectedTheme.starters.events);
    setReorientation(selectedTheme.starters.reorientation);
  };

  const handlePublishStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !orientation.trim() || !events.trim() || !reorientation.trim()) return;
    const story: SavedStory = {
      themeId: selectedTheme.id,
      themeTitle: selectedTheme.title,
      title: title.trim(),
      orientation: orientation.trim(),
      events: events.trim(),
      reorientation: reorientation.trim(),
      rubric: liveRubric,
      updatedAt: new Date().toISOString(),
    };
    onSaveStory(story);
    onSound('unlock');
    setStorySavedToast(true);
    setTimeout(() => setStorySavedToast(false), 3000);
  };

  const fullStoryEnglish = [orientation, events, reorientation].filter(Boolean).join(' ');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 w-fit" role="tablist">
        {[
          { id: 'material', label: '1. Struktur Recount' },
          { id: 'order', label: `2. Susun Cerita ${progress.activities.l6_order?.completed ? '✓' : ''}` },
          { id: 'cloze', label: `3. Lengkapi Cerita ${progress.activities.l6_cloze?.completed ? '✓' : ''}` },
          { id: 'write', label: `4. Digital Story Studio ${savedStory ? '✓' : ''}` },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => {
              if (item.id !== 'material') onMaterialRead();
              setTab(item.id as typeof tab);
            }}
            className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              tab === item.id ? 'bg-white text-[#1E3A8A] shadow-xs' : 'text-slate-600 hover:text-[#1E3A8A]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'material' && (
        <div className="space-y-6 animate-soft-pop">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                step: '1. Orientation',
                desc: 'Pembuka cerita yang mengenalkan siapa (who), kapan (when), dan di mana (where) kejadian berlangsung.',
                sample: 'Last Sunday, I went to the beach with my family.',
              },
              {
                step: '2. Events',
                desc: 'Urutan peristiwa masa lalu yang diceritakan secara kronologis dengan kata kerja Verb 2.',
                sample: 'We arrived in the morning. I played in the sand and swam with my brother.',
              },
              {
                step: '3. Reorientation',
                desc: 'Penutup cerita yang berisi perasaan, kesan, atau komentar pribadi penulis.',
                sample: 'I felt very happy. It was a wonderful day.',
              },
            ].map((part) => (
              <div key={part.step} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
                <h3 className="font-display text-base font-bold text-[#1E3A8A]">{part.step}</h3>
                <p className="text-xs leading-relaxed text-slate-600">{part.desc}</p>
                <p className="pt-2 text-xs italic text-[#0F766E]">“{part.sample}”</p>
              </div>
            ))}
          </div>

          {/* Illustrated Sample Story */}
          <div className="grid items-stretch overflow-hidden rounded-3xl border border-slate-200 bg-white md:grid-cols-12">
            <div className="md:col-span-5">
              <SafeImage
                src={APP_ASSETS.beachHoliday}
                alt="Ilustrasi liburan keluarga di pantai saat pagi cerah"
                fallbackTitle="My Last Holiday"
                className="h-full w-full object-cover aspect-[4/3] md:aspect-auto"
              />
            </div>
            <div className="flex flex-col justify-center p-6 md:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-[#1E3A8A]">
                  Contoh Cerita: “{SAMPLE_STORY.title}”
                </h3>
                <SpeakButton
                  text={`${SAMPLE_STORY.orientation} ${SAMPLE_STORY.events} ${SAMPLE_STORY.reorientation}`}
                  label="Bacakan"
                />
              </div>
              <p className="text-sm leading-relaxed text-slate-800">
                {SAMPLE_STORY.orientation} {SAMPLE_STORY.events} {SAMPLE_STORY.reorientation}
              </p>
              <p className="border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500">
                <strong>Terjemahan:</strong> {SAMPLE_STORY.translation}
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                onMaterialRead();
                setTab('order');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] cursor-pointer"
            >
              <span>Mulai Susun Cerita</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {tab === 'order' && (
        <div className="space-y-4 animate-soft-pop">
          <p className="text-sm text-slate-600">
            Urutkan tiga paragraf berikut sesuai struktur recount text: <strong>Orientation → Events → Reorientation</strong>.
          </p>
          <div className="space-y-3">
            {orderedIds.map((id, idx) => {
              const item = L6_ORDER_ITEMS.find((i) => i.id === id)!;
              const isRightPos = orderChecked && item.correctPosition === idx;
              const isWrongPos = orderChecked && item.correctPosition !== idx;
              return (
                <div
                  key={id}
                  className={`flex items-start gap-3 rounded-2xl border p-4 ${
                    isRightPos
                      ? 'border-[#0D9488] bg-[#0D9488]/6'
                      : isWrongPos
                      ? 'border-amber-300 bg-amber-50'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1E3A8A] font-display text-sm font-bold text-white">
                    {idx + 1}
                  </span>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm leading-relaxed text-slate-800">{item.text}</p>
                    {orderChecked && (
                      <p className={`text-xs font-semibold ${isRightPos ? 'text-[#0F766E]' : 'text-amber-800'}`}>
                        {isRightPos ? `✓ Tepat (${item.role})` : `Belum tepat — paragraf ini adalah ${item.role} (${item.labelHint})`}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveItem(idx, -1)}
                      aria-label={`Pindahkan paragraf ${idx + 1} ke atas`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#1E3A8A] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === orderedIds.length - 1}
                      onClick={() => moveItem(idx, 1)}
                      aria-label={`Pindahkan paragraf ${idx + 1} ke bawah`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#1E3A8A] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={checkOrder}
              className="min-h-[44px] rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F766E] cursor-pointer"
            >
              Periksa Urutan Cerita
            </button>
            {orderChecked && (
              <button
                type="button"
                onClick={() => setTab('cloze')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#1E3A8A] cursor-pointer"
              >
                <span>Lanjut: Lengkapi Cerita</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {tab === 'cloze' && (
        <div className="space-y-4 animate-soft-pop">
          <p className="text-sm text-slate-600">
            Lengkapi cerita kunjungan ke rumah paman di Bandung dengan bentuk lampau yang benar.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {L6_CLOZE_ITEMS.map((item) => {
              const picked = clozeAnswers[item.id];
              const answered = Boolean(picked);
              return (
                <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                  <p className="font-display text-base font-semibold text-[#0F172A]">
                    {item.before}{' '}
                    <span className="inline-block min-w-[64px] border-b-2 border-[#0D9488] text-center text-[#0D9488]">
                      {picked || '___'}
                    </span>{' '}
                    {item.after}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {item.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() => handleCloze(item.id, opt, item.answer)}
                        className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-sm font-semibold ${
                          answered && opt === item.answer
                            ? 'border-[#0D9488] bg-[#0D9488]/10 text-[#0F766E]'
                            : answered && picked === opt
                            ? 'border-amber-400 bg-amber-50 text-amber-900'
                            : 'border-slate-300 bg-white text-[#0F172A] hover:border-[#38BDF8] cursor-pointer'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {answered && (
                    <FeedbackBanner
                      isCorrect={picked === item.answer}
                      explanation={`Bentuk lampau yang tepat untuk konteks recount text ini adalah "${item.answer}".`}
                    />
                  )}
                </div>
              );
            })}
          </div>
          {Object.keys(clozeAnswers).length === L6_CLOZE_ITEMS.length && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setTab('write')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                <span>Buka Digital Story Studio</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'write' && (
        <div className="grid gap-6 lg:grid-cols-12 animate-soft-pop">
          {/* Left: Guided Writing Editor */}
          <form onSubmit={handlePublishStory} className="space-y-4 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <div>
                <label htmlFor="story-theme" className="block text-xs font-semibold text-slate-500">
                  Pilih Tema Cerita
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {STORY_THEMES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setThemeId(t.id);
                        setTitle(t.title);
                      }}
                      className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        themeId === t.id
                          ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                          : 'border-slate-300 bg-white text-[#1E3A8A] hover:bg-slate-50'
                      }`}
                    >
                      {t.title}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-slate-600">{selectedTheme.promptId}</p>
                <button
                  type="button"
                  onClick={applyStarter}
                  className="mt-2 text-xs font-semibold text-[#0D9488] underline cursor-pointer"
                >
                  Isi kerangka kalimat awal (starter template)
                </button>
              </div>

              <div>
                <label htmlFor="story-title" className="block text-sm font-semibold text-[#0F172A]">
                  Judul Cerita
                </label>
                <input
                  id="story-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-[#FFFDF5] px-3.5 py-2 text-sm focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="story-orientation" className="block text-sm font-semibold text-[#0F172A]">
                  1. Orientation <span className="text-xs font-normal text-slate-500">(kapan, siapa, di mana)</span>
                </label>
                <textarea
                  id="story-orientation"
                  rows={2}
                  required
                  value={orientation}
                  onFocus={() => setActiveField('orientation')}
                  onChange={(e) => setOrientation(e.target.value)}
                  placeholder="Contoh: Last Sunday, I went to the beach with my family."
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-[#FFFDF5] px-3.5 py-2 text-sm focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="story-events" className="block text-sm font-semibold text-[#0F172A]">
                  2. Events <span className="text-xs font-normal text-slate-500">(urutan kegiatan dengan Verb 2)</span>
                </label>
                <textarea
                  id="story-events"
                  rows={4}
                  required
                  value={events}
                  onFocus={() => setActiveField('events')}
                  onChange={(e) => setEvents(e.target.value)}
                  placeholder="Contoh: We arrived in the morning. First, I played in the sand. Then, we ate delicious food."
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-[#FFFDF5] px-3.5 py-2 text-sm focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="story-reorientation" className="block text-sm font-semibold text-[#0F172A]">
                  3. Reorientation <span className="text-xs font-normal text-slate-500">(perasaan / kesan penutup)</span>
                </label>
                <textarea
                  id="story-reorientation"
                  rows={2}
                  required
                  value={reorientation}
                  onFocus={() => setActiveField('reorientation')}
                  onChange={(e) => setReorientation(e.target.value)}
                  placeholder="Contoh: I felt very happy. It was a wonderful day."
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-[#FFFDF5] px-3.5 py-2 text-sm focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>

              {/* Word Bank helper */}
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs font-semibold text-slate-600">
                  Word Bank — ketuk kata untuk disisipkan ke bagian <strong>{activeField}</strong>:
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {STORY_WORD_BANK.map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => insertWord(w)}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#1E3A8A] hover:border-[#38BDF8] hover:bg-[#38BDF8]/10 cursor-pointer"
                    >
                      + {w}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  <Feather className="h-4 w-4" />
                  <span>Terbitkan Digital Story (+60 XP)</span>
                </button>
                {storySavedToast && (
                  <span role="status" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E]">
                    <CheckCircle2 className="h-4 w-4" /> Tersimpan &amp; badge Past Storyteller diraih!
                  </span>
                )}
              </div>
            </div>
          </form>

          {/* Right: Digital Story Preview + Live Rubric */}
          <div className="space-y-4 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
              <div className="bg-gradient-to-br from-[#1E3A8A] to-[#0D9488] p-5 text-white">
                <p className="text-xs font-medium text-[#FBBF24]">Digital Story Card</p>
                <h3 className="mt-1 font-display text-2xl font-bold">
                  {title.trim() || 'Judul Cerita Kamu'}
                </h3>
                <p className="mt-1 text-xs text-white/80">Ditulis oleh {studentName}</p>
              </div>
              <div className="space-y-3 p-5 text-sm leading-relaxed text-slate-800">
                <p>{orientation || <span className="italic text-slate-400">Orientation akan tampil di sini...</span>}</p>
                <p>{events || <span className="italic text-slate-400">Events akan tampil di sini...</span>}</p>
                <p>{reorientation || <span className="italic text-slate-400">Reorientation akan tampil di sini...</span>}</p>
                {fullStoryEnglish && (
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500 tabular-nums">{liveRubric.wordCount} kata</span>
                    <SpeakButton text={fullStoryEnglish} label="Dengarkan Cerita" />
                  </div>
                )}
              </div>
            </div>

            {/* Rubric Evaluation */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpenCheck className="h-5 w-5 text-[#0D9488]" />
                  <h4 className="font-display text-base font-bold text-[#1E3A8A]">Rubrik Penilaian</h4>
                </div>
                <span className="font-mono text-sm font-bold text-[#0D9488] tabular-nums">
                  {liveRubric.totalScore}/{liveRubric.maxScore} ({liveRubric.percent}%)
                </span>
              </div>

              <div className="divide-y divide-slate-100 text-xs">
                {[
                  { title: 'Grammar Accuracy', data: liveRubric.grammar },
                  { title: 'Vocabulary', data: liveRubric.vocabulary },
                  { title: 'Sentence Structure', data: liveRubric.structure },
                  { title: 'Story Organization', data: liveRubric.organization },
                ].map((c) => (
                  <div key={c.title} className="py-2.5">
                    <div className="flex items-center justify-between font-semibold text-[#0F172A]">
                      <span>{c.title}</span>
                      <span className="text-[#0F766E] tabular-nums">
                        {c.data.score}/4 · {c.data.label}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-600">{c.data.noteId}</p>
                  </div>
                ))}
              </div>

              {liveRubric.flaggedErrors.length > 0 && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950 space-y-1">
                  <p className="font-semibold">Perbaikan tata bahasa terdeteksi:</p>
                  {liveRubric.flaggedErrors.map((err, i) => (
                    <p key={i}>• {err}</p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
