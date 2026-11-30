import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BellRing, CalendarClock, Check, FileStack, PiggyBank, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { IconCircle } from '@/components/IconCircle';
import { InsurerLogo } from '@/components/InsurerLogo';
import { data, insurerById } from '@/data';
import { nextRenewal } from '@/lib/attention';
import { daysUntil } from '@/lib/dates';
import { formatEUR, POLICY_LABEL } from '@/lib/format';

/** The questions a busy owner asks; the headline cycles through them. */
const QUESTIONS = ['When does our insurance renew?', 'Are we paying too much?', 'What are we covered for?', "Where's our claim?"];

const PAINS = [
  [FileStack, 'No more messy files', 'Every policy in one place'],
  [ShieldCheck, 'Know what you are covered for', 'In simple words, no small print'],
  [PiggyBank, 'Stop overpaying', 'We check your prices every year'],
  [BellRing, 'Never miss a renewal', 'A reminder well before each one'],
] as const;

/** First screen: a question that changes, the answer as floating cards, then the button. */
export function Welcome({ onStart, onLogin }: { onStart: () => void; onLogin: () => void }) {
  const [q, setQ] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setQ((n) => (n + 1) % QUESTIONS.length), 2600);
    return () => clearInterval(t);
  }, []);

  const next = nextRenewal();
  const days = daysUntil(next.renewalDate);
  const cheapest = data.quotes.filter((x) => x.policyType === next.type).sort((a, b) => a.annualPremium - b.annualPremium)[0];
  const saving = cheapest ? next.annualPremium - cheapest.annualPremium : 0;

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip">
      {/* Soft glows behind everything */}
      <div aria-hidden className="pointer-events-none absolute -top-32 -left-24 size-96 rounded-full bg-primary/40 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-64 -right-32 size-80 rounded-full bg-link/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-[28rem] -left-20 size-64 rounded-full bg-success/10 blur-3xl" />

      <header className="relative flex items-center justify-between px-5 pt-[max(20px,env(safe-area-inset-top))]">
        <div className="flex items-center gap-2.5">
          <img src="/favicon.svg" alt="" className="size-9" />
          <span className="text-2xl font-extrabold tracking-tight">janus</span>
        </div>
        <Button variant="link" onClick={onLogin}>
          Log in
        </Button>
      </header>

      <div className="relative px-5">
        <div className="mt-10 h-[5.5rem] sm:h-[6rem]">
          <AnimatePresence mode="wait">
            <motion.h1
              key={q}
              initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
              transition={{ duration: 0.35 }}
              className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl"
            >
              {QUESTIONS[q]}
            </motion.h1>
          </AnimatePresence>
        </div>
        <p className="mt-3 text-lg text-muted-foreground">
          Your company's insurance, <span className="font-semibold text-foreground">under control.</span> Answers in seconds, not phone calls.
        </p>

        {/* The answer, as the app shows it */}
        <div className="relative mx-auto mt-8 h-[19.5rem] max-w-[400px]">
          <Floating delay={0} className="absolute top-0 left-0 w-[78%]">
            <div className="flex items-center gap-3">
              <IconCircle className="bg-warning/15 text-warning">
                <CalendarClock />
              </IconCircle>
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{POLICY_LABEL[next.type]} renews in</p>
                <p className="text-2xl font-bold tabular-nums">{days} days</p>
              </div>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
              <motion.div
                className="h-full rounded-full bg-warning"
                initial={{ width: '0%' }}
                animate={{ width: `${Math.max(8, 100 - (days / 365) * 100)}%` }}
                transition={{ delay: 0.4, duration: 1.2, ease: 'easeOut' }}
              />
            </div>
          </Floating>

          {saving > 0 && (
            <Floating delay={0.15} className="absolute top-[5.75rem] right-0 w-[76%]">
              <p className="text-sm text-muted-foreground">Same cover, cheaper</p>
              <p className="text-2xl font-bold text-success tabular-nums">Save {formatEUR(saving)}</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex -space-x-2">
                  {data.insurers.slice(0, 4).map((i) => (
                    <InsurerLogo key={i.id} insurer={i} size={26} />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">a year with {insurerById(cheapest.insurerId).name}</span>
              </div>
            </Floating>
          )}

          <Floating delay={0.3} className="absolute bottom-0 left-[4%] w-[62%]">
            <div className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-success">
                <Check className="size-4" strokeWidth={3.5} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">Claim approved</p>
                <p className="text-xs text-muted-foreground">Paid out in 6 days</p>
              </div>
            </div>
          </Floating>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PAINS.map(([Icon, title, text], i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              className="flex items-center gap-4 rounded-2xl bg-card/70 px-4 py-3.5"
            >
              <IconCircle className="bg-primary/15 text-primary">
                <Icon />
              </IconCircle>
              <div className="min-w-0">
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-muted-foreground">{text}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="sticky bottom-0 mt-auto flex flex-col gap-1 bg-gradient-to-t from-background from-70% to-transparent px-5 pt-10 pb-[max(20px,env(safe-area-inset-bottom))]">
        <Button size="lg" className="w-full" onClick={onStart}>
          Get started
        </Button>
        <p className="py-3 text-center text-sm text-muted-foreground">Free · Takes about 2 minutes · No paperwork</p>
      </div>
    </div>
  );
}

/** A glass card that slides in, then drifts up and down. */
function Floating({ delay, className, children }: { delay: number; className: string; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, type: 'spring', stiffness: 200, damping: 20 }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, delay: delay * 4, repeat: Infinity, ease: 'easeInOut' }}
        className="liquid-glass rounded-2xl p-4"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
