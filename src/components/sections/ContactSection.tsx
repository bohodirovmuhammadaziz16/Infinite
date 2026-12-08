import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Info, Mail, Send, Terminal } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [activeChannelNote, setActiveChannelNote] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Iltimos, ismingizni kiriting (kamida 2 ta harf).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      next.email = "Iltimos, to‘g‘ri elektron pochta manzilini kiriting.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Xabaringiz kamida 10 ta belgidan iborat bo‘lishi kerak.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setDemoSubmitted(true);
    }
  };

  const handleChannelClick = (label: string) => {
    setActiveChannelNote(
      `${label} havolasi namuna (placeholder) sifatida ko‘rsatilgan — haqiqiy aloqa ma’lumotlari joylashtirilmagan.`
    );
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10 md:px-10 md:py-14">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Contact Info & Placeholders */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between lg:col-span-5"
        >
          <div>
            <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#607DAB] tabular-nums">
              <span>06</span>
              <span aria-hidden="true">·</span>
              <span>BOG‘LANISH</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl text-balance">
              Biron bir loyiha ustida ishlashni xohlaysizmi?
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-[#999DA8] sm:text-base">
              Zamonaviy veb-saytlar, interaktiv interfeyslar yoki hamkorlik takliflari bo‘yicha fikr almashish uchun quyidagi aloqa kanallari yoki demo shakl orqali murojaat qilishingiz mumkin.
            </p>

            {/* Honest Placeholder Channels */}
            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => handleChannelClick('Telegram')}
                className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-[#11131A]/90 px-5 py-4 text-left transition-colors hover:border-[#C9A76A]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
              >
                <div className="flex items-center gap-3.5">
                  <Send className="h-4 w-4 text-[#C9A76A]" />
                  <div>
                    <div className="text-sm font-medium text-[#F5F5F5]">Telegram</div>
                    <div className="font-mono text-xs text-[#999DA8]">
                      @telegram_havola (Namuna)
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-[#607DAB]">Placeholder</span>
              </button>

              <button
                type="button"
                onClick={() => handleChannelClick('Email')}
                className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-[#11131A]/90 px-5 py-4 text-left transition-colors hover:border-[#C9A76A]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
              >
                <div className="flex items-center gap-3.5">
                  <Mail className="h-4 w-4 text-[#C9A76A]" />
                  <div>
                    <div className="text-sm font-medium text-[#F5F5F5]">Elektron pochta</div>
                    <div className="font-mono text-xs text-[#999DA8]">
                      pochta@namuna.uz (Namuna)
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-[#607DAB]">Placeholder</span>
              </button>

              <button
                type="button"
                onClick={() => handleChannelClick('GitHub')}
                className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-[#11131A]/90 px-5 py-4 text-left transition-colors hover:border-[#C9A76A]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
              >
                <div className="flex items-center gap-3.5">
                  <Terminal className="h-4 w-4 text-[#C9A76A]" />
                  <div>
                    <div className="text-sm font-medium text-[#F5F5F5]">GitHub</div>
                    <div className="font-mono text-xs text-[#999DA8]">
                      github.com/foydalanuvchi (Namuna)
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-[#607DAB]">Placeholder</span>
              </button>
            </div>

            {activeChannelNote && (
              <p className="mt-4 rounded-xl border border-[#607DAB]/35 bg-[#607DAB]/10 px-4 py-3 text-xs leading-relaxed text-[#F5F5F5]/90">
                {activeChannelNote}
              </p>
            )}
          </div>

          <p className="mt-8 border-t border-white/10 pt-5 text-xs italic text-[#999DA8]">
            “Har bir eshik ortida — yangi imkoniyat. Har bir loyihada — yangi tajriba.”
          </p>
        </motion.div>

        {/* Right Functional Frontend Demo Form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <div className="rounded-2xl border border-white/10 bg-[#11131A]/95 p-6 sm:p-8">
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#C9A76A]/30 bg-[#C9A76A]/10 p-4 text-xs leading-relaxed text-[#F5F5F5]/90">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A76A]" />
              <span>
                <strong>Frontend demo eslatmasi:</strong> Ushbu shakl faqat mijoz tomonida (frontend) tekshiruv va demo ko‘rinishi uchun ishlaydi. Server mavjud emasligi sababli xabarlar haqiqatda yuborilmaydi.
              </span>
            </div>

            {demoSubmitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#C9A76A]" />
                <h2 className="mt-4 font-display text-2xl font-semibold text-[#F5F5F5]">
                  Forma muvaffaqiyatli tekshirildi (Demo)
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#999DA8]">
                  Kiritilgan barcha maydonlar tekshiruvdan o‘tdi. Eslatib o‘tamiz: backend server ulanmaganligi sababli xabar tashqi serverga yuborilmadi.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDemoSubmitted(false);
                    setForm({ name: '', email: '', message: '' });
                    setErrors({});
                  }}
                  className="mt-6 rounded-lg border border-white/15 bg-[#08090D] px-5 py-2.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#C9A76A] hover:text-[#C9A76A]"
                >
                  Shaklni tozalash
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#F5F5F5]">
                    Ismingiz
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Masalan: Sardor"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#08090D] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#999DA8]/50 focus:border-[#C9A76A] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#E57373]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#F5F5F5]">
                    Elektron pochta
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="ism@namuna.uz"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#08090D] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#999DA8]/50 focus:border-[#C9A76A] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#E57373]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[#F5F5F5]">
                    Xabaringiz
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Loyiha g‘oyasi yoki savolingizni yozing..."
                    className="mt-2 w-full resize-none rounded-xl border border-white/15 bg-[#08090D] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#999DA8]/50 focus:border-[#C9A76A] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#E57373]">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C9A76A] px-6 py-3.5 text-sm font-semibold text-[#08090D] transition-colors hover:bg-[#d8b87d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
                >
                  <span>Demo shaklni tekshirish</span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
