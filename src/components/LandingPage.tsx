import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Map as MapIcon,
  PencilLine,
  Trophy,
} from 'lucide-react';
import { APP_ASSETS, AVATAR_OPTIONS } from '../data/assets';
import { LEVELS_META } from '../data/curriculum';
import { ExplorerAvatar, SafeImage } from './CommonUI';
import type { AvatarId, LevelId, StudentProfile } from '../types/app';

const CLASS_CHOICES = ['VIII-A', 'VIII-B', 'VIII-C', 'VIII-D', 'VIII-E', 'VIII-F'];

interface LandingPageProps {
  profile: StudentProfile;
  totalXp: number;
  totalStars: number;
  hasProgress: boolean;
  diagnosticDone: boolean;
  identityNotice?: string | null;
  onSaveIdentityAndEnter: (
    name: string,
    className: string,
    avatarId: AvatarId,
    target: 'dashboard' | 'diagnostic'
  ) => void;
  onStart: () => void;
  onStartDiagnostic: () => void;
  onOpenLevel: (id: LevelId) => void;
}

export function LandingPage({
  profile,
  totalXp,
  totalStars,
  hasProgress,
  diagnosticDone,
  identityNotice,
  onSaveIdentityAndEnter,
  onStart,
  onStartDiagnostic,
}: LandingPageProps) {
  const [editing, setEditing] = useState(!profile.profileCompleted);
  const [name, setName] = useState(profile.name);
  const [className, setClassName] = useState(profile.className || 'VIII-A');
  const [avatarId, setAvatarId] = useState<AvatarId>(profile.avatarId);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setName(profile.name);
    setClassName(profile.className || 'VIII-A');
    setAvatarId(profile.avatarId);
    if (!profile.profileCompleted) {
      setEditing(true);
    }
  }, [profile.name, profile.className, profile.avatarId, profile.profileCompleted]);

  const validateAndSubmit = (target: 'dashboard' | 'diagnostic') => {
    const cleaned = name.trim();
    if (cleaned.length < 2) {
      setErrorMsg('Silakan isi nama lengkap atau nama panggilan (minimal 2 huruf).');
      const el = document.getElementById('landing-student-name');
      el?.focus();
      return;
    }
    setErrorMsg('');
    setEditing(false);
    onSaveIdentityAndEnter(cleaned, className, avatarId, target);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-10">
      {/* Hero Split: Welcome + Student Identity Gate on left, 3D Adventure visual on right */}
      <section className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-sm font-semibold text-[#0D9488]">
            Bahasa Inggris SMP Kelas VIII · Fase D
          </p>
          <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#1E3A8A]">
            Travel to the Past, Master Your English!
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Lengkapi identitas siswa terlebih dahulu sebelum menjelajahi enam wilayah petualangan
            Simple Past Tense.
          </p>

          {/* Student Identity Card (Gate before entering the app) */}
          <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            {editing ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  validateAndSubmit('dashboard');
                }}
                noValidate
                className="space-y-4"
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#1E3A8A]">
                      Identitas Siswa
                    </h2>
                    <p className="text-xs text-slate-500">
                      Nama, kelas, dan avatar akan tampil di Dashboard &amp; Laporan Belajar.
                    </p>
                  </div>
                  {profile.profileCompleted && (
                    <button
                      type="button"
                      onClick={() => setEditing(false)}
                      className="text-xs font-semibold text-slate-500 hover:text-[#1E3A8A] cursor-pointer"
                    >
                      Batal
                    </button>
                  )}
                </div>

                {(identityNotice || errorMsg) && (
                  <p
                    role="alert"
                    className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900"
                  >
                    {errorMsg || identityNotice}
                  </p>
                )}

                <div className="grid gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-8">
                    <label
                      htmlFor="landing-student-name"
                      className="block text-xs font-semibold text-[#0F172A]"
                    >
                      Nama Lengkap / Panggilan
                    </label>
                    <input
                      id="landing-student-name"
                      type="text"
                      maxLength={40}
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      placeholder="Contoh: Bima Pratama"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#FFFDF5] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label
                      htmlFor="landing-student-class"
                      className="block text-xs font-semibold text-[#0F172A]"
                    >
                      Kelas
                    </label>
                    <select
                      id="landing-student-class"
                      value={className}
                      onChange={(e) => setClassName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#FFFDF5] px-3 py-2.5 text-sm text-[#0F172A] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                    >
                      {CLASS_CHOICES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#0F172A]">Pilih Avatar</span>
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {AVATAR_OPTIONS.map((opt) => {
                      const selected = avatarId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setAvatarId(opt.id)}
                          aria-label={`Pilih avatar ${opt.label}`}
                          aria-pressed={selected}
                          className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 transition-colors cursor-pointer ${
                            selected
                              ? 'border-[#1E3A8A] bg-[#38BDF8]/12 ring-1 ring-[#1E3A8A]'
                              : 'border-slate-200 bg-white hover:border-[#38BDF8]'
                          }`}
                        >
                          <ExplorerAvatar avatarId={opt.id} name={opt.label} size="sm" />
                          <span className="text-[11px] font-medium text-[#0F172A] truncate max-w-full">
                            {opt.label.split(' ')[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] cursor-pointer whitespace-nowrap"
                  >
                    <span>Masuk ke Aplikasi</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => validateAndSubmit('diagnostic')}
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#1E3A8A] transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8]/8 cursor-pointer whitespace-nowrap"
                  >
                    <ClipboardCheck className="h-4 w-4 text-[#0D9488]" />
                    <span>Tes Diagnostik</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <ExplorerAvatar
                      avatarId={profile.avatarId}
                      name={profile.name}
                      size="lg"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0D9488]">
                        Identitas Siswa Aktif · Kelas {profile.className}
                      </p>
                      <h2 className="font-display text-xl font-bold text-[#0F172A] truncate">
                        {profile.name}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                        {totalXp} XP · {totalStars}/18 Bintang
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#1E3A8A] hover:bg-slate-50 cursor-pointer shrink-0"
                  >
                    <PencilLine className="h-3.5 w-3.5" />
                    <span>Ubah</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={onStart}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] cursor-pointer whitespace-nowrap"
                  >
                    <span>{hasProgress ? 'Lanjutkan Petualangan' : 'Masuk ke Aplikasi'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onStartDiagnostic}
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#1E3A8A] transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8]/8 cursor-pointer whitespace-nowrap"
                  >
                    <ClipboardCheck className="h-4 w-4 text-[#0D9488]" />
                    <span>{diagnosticDone ? 'Hasil Diagnostik' : 'Tes Diagnostik'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-[#1E3A8A] shadow-sm">
            <SafeImage
              src={APP_ASSETS.hero}
              alt="Dua siswa SMP bertualang melintasi gerbang kompas waktu menuju pantai, sekolah, dan jembatan kuno"
              fallbackTitle="Simple Past Adventure"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Summary Metrics Strip */}
      <section className="mt-10 grid grid-cols-2 gap-4 border-y border-slate-200 py-6 sm:grid-cols-4 sm:gap-6">
        <div>
          <p className="font-display text-2xl font-bold text-[#1E3A8A] tabular-nums">6 Level</p>
          <p className="mt-1 text-xs text-slate-600">Materi &amp; tantangan berjenjang</p>
        </div>
        <div>
          <p className="font-display text-2xl font-bold text-[#0D9488] tabular-nums">17 Verbs</p>
          <p className="mt-1 text-xs text-slate-600">7 regular &amp; 10 irregular verbs inti</p>
        </div>
        <div>
          <p className="font-display text-2xl font-bold text-[#0284C7] tabular-nums">30 Soal</p>
          <p className="mt-1 text-xs text-slate-600">Asesmen akhir acak &amp; analisis</p>
        </div>
        <div>
          <p className="font-display text-2xl font-bold text-[#D97706] tabular-nums">8 Badges</p>
          <p className="mt-1 text-xs text-slate-600">Penghargaan dari penguasaan nyata</p>
        </div>
      </section>

      {/* 6 Learning Regions Roadmap */}
      <section className="mt-14">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1E3A8A] sm:text-3xl">
              Enam Wilayah Petualangan Waktu
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Setiap wilayah membuka kompetensi baru setelah kamu meraih minimal 1 bintang.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEVELS_META.map((lvl) => (
            <div
              key={lvl.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#38BDF8]/70"
            >
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-[#1E3A8A]">Level {lvl.id}</span>
                <span>{lvl.regionName}</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#0F172A]">{lvl.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{lvl.shortDescId}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How Learning Works */}
      <section className="mt-14 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
        <h2 className="font-display text-2xl font-bold text-[#1E3A8A]">
          Alur Belajar yang Terukur
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#0369A1]">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-[#0F172A]">1. Cek Awal</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Kerjakan Tes Diagnostik 6 soal untuk mengetahui titik awal kemampuanmu sebelum menjelajah.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0D9488]/12 text-[#0F766E]">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-[#0F172A]">2. Pahami &amp; Mainkan</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Pelajari konsep singkat berbahasa Indonesia lalu selesaikan latihan interaktif dengan umpan balik langsung.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBBF24]/25 text-amber-900">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-[#0F172A]">3. Cerita &amp; Evaluasi</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Terbitkan Digital Story pribadimu dan ikuti Evaluasi Akhir 30 soal untuk laporan kompetensi lengkap.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
            <span>Progres tersimpan otomatis di perangkatmu sehingga aman saat halaman dimuat ulang.</span>
          </div>
          <button
            type="button"
            onClick={() => {
              if (!profile.profileCompleted) {
                validateAndSubmit('dashboard');
              } else {
                onStart();
              }
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E] cursor-pointer whitespace-nowrap"
          >
            <MapIcon className="h-4 w-4" />
            <span>Buka Aplikasi</span>
          </button>
        </div>
      </section>
    </div>
  );
}
