import React, { useState } from 'react';
import { Check, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { AVATAR_OPTIONS } from '../data/assets';
import { BADGE_DEFINITIONS, getTotalStars } from '../lib/engine';
import { BadgeCard, ExplorerAvatar } from './CommonUI';
import type { AppState, AvatarId } from '../types/app';

interface ProfilePageProps {
  state: AppState;
  onSaveProfile: (name: string, className: string, avatarId: AvatarId) => void;
  onToggleSound: () => void;
  onResetAll: () => void;
}

const CLASS_CHOICES = ['VIII-A', 'VIII-B', 'VIII-C', 'VIII-D', 'VIII-E', 'VIII-F'];

export function ProfilePage({
  state,
  onSaveProfile,
  onToggleSound,
  onResetAll,
}: ProfilePageProps) {
  const [name, setName] = useState(state.profile.name);
  const [className, setClassName] = useState(state.profile.className);
  const [avatarId, setAvatarId] = useState<AvatarId>(state.profile.avatarId);
  const [savedMsg, setSavedMsg] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) return;
    onSaveProfile(cleaned, className, avatarId);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#1E3A8A]">Profil Siswa</h1>
      <p className="mt-1 text-sm text-slate-600">
        Sesuaikan nama, kelas, avatar petualang, dan preferensi audio belajarmu.
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-slate-200 bg-white p-6 md:col-span-8"
        >
          <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
            <ExplorerAvatar avatarId={avatarId} name={name || 'Siswa'} size="lg" />
            <div>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                {name.trim() || 'Nama Siswa'}
              </h2>
              <p className="text-sm text-slate-500">
                Kelas {className} · {state.totalXp} XP · {getTotalStars(state.levels)}/18 Bintang
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-5">
            <div>
              <label htmlFor="student-name" className="block text-sm font-semibold text-[#0F172A]">
                Nama Lengkap / Panggilan
              </label>
              <input
                id="student-name"
                type="text"
                maxLength={40}
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Bima Pratama"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#FFFDF5] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
              />
            </div>

            <div>
              <label htmlFor="student-class" className="block text-sm font-semibold text-[#0F172A]">
                Kelas
              </label>
              <select
                id="student-class"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#FFFDF5] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
              >
                {CLASS_CHOICES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#0F172A]">Pilih Avatar</span>
              <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {AVATAR_OPTIONS.map((opt) => {
                  const selected = avatarId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAvatarId(opt.id)}
                      className={`flex flex-col items-center gap-2 rounded-2xl border p-3 transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#1E3A8A] bg-[#38BDF8]/10 ring-1 ring-[#1E3A8A]'
                          : 'border-slate-200 bg-white hover:border-[#38BDF8]'
                      }`}
                    >
                      <ExplorerAvatar avatarId={opt.id} name={opt.label} size="md" />
                      <span className="text-xs font-medium text-[#0F172A] whitespace-nowrap">
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] cursor-pointer"
            >
              <Check className="h-4 w-4" />
              <span>Simpan Profil</span>
            </button>
            {savedMsg && (
              <span role="status" className="text-sm font-medium text-[#0D9488]">
                Profil berhasil disimpan!
              </span>
            )}
          </div>
        </form>

        {/* Preferences & Reset Panel */}
        <div className="flex flex-col gap-4 md:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-display text-base font-bold text-[#0F172A]">Suara Efek Game</h3>
            <p className="mt-1 text-xs text-slate-600">
              Bunyi lembut saat jawaban benar, salah, atau membuka level baru.
            </p>
            <button
              type="button"
              onClick={onToggleSound}
              className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#1E3A8A] hover:bg-slate-50 cursor-pointer"
            >
              {state.soundEnabled ? (
                <>
                  <Volume2 className="h-4 w-4 text-[#0D9488]" />
                  <span>Suara: Aktif</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4 text-slate-400" />
                  <span>Suara: Nonaktif</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-display text-base font-bold text-[#0F172A]">Penyimpanan Progres</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Progres tersimpan lokal di browser ini dan siap dihubungkan ke akun siswa terpusat di masa depan.
            </p>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset Semua Progres</span>
            </button>
          </div>
        </div>
      </div>

      {/* Earned Badges */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-bold text-[#1E3A8A]">Penghargaan &amp; Badges</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BADGE_DEFINITIONS.map((b) => (
            <BadgeCard key={b.id} badge={b} unlocked={state.unlockedBadges.includes(b.id)} />
          ))}
        </div>
      </section>

      {/* In-Page Reset Confirmation Modal */}
      {confirmReset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="animate-soft-pop w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <h2 id="reset-dialog-title" className="font-display text-lg font-bold text-[#0F172A]">
              Reset seluruh progres belajar?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              XP, bintang, badge, hasil tes, dan cerita tersimpan akan dihapus dan kembali ke awal.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[42px] rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetAll();
                }}
                className="min-h-[42px] rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 cursor-pointer"
              >
                Ya, Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
