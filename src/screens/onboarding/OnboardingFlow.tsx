import { useEffect, useRef, useState, type ChangeEvent, type PointerEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Building2, Check, ChevronRight, FileText, FileUp, ListChecks, Mail, Plus, Send, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FlowHeading, FlowScreen } from '@/components/FlowScreen';
import { IconCircle } from '@/components/IconCircle';
import { InsurerLogo } from '@/components/InsurerLogo';
import { RowTitle } from '@/components/RowTitle';
import { SuccessTick } from '@/components/SuccessTick';
import { data, insurerById } from '@/data';
import { getState, setState } from '@/data/store';
import { todayIso } from '@/lib/dates';
import { formatEUR, formatNif, initials, POLICY_LABEL } from '@/lib/format';
import { activePolicies, annualTotal } from '@/lib/policy';
import type { PolicyType } from '@/types';
import { Welcome } from './Welcome';

type Step = 'welcome' | 'account' | 'how' | 'nif' | 'lookup' | 'company' | 'insurers' | 'form' | 'upload' | 'agreement' | 'gathering' | 'done';
type Path = 'request' | 'upload' | 'form';
type FormRow = { insurerId: string; types: PolicyType[] };
type Upload = { name: string; read: boolean };

/** The steps of each way in, in order. Sign-up comes first, so we can remind people who stop half-way. */
const PATHS: Record<Path, Step[]> = {
  request: ['account', 'how', 'nif', 'lookup', 'company', 'insurers', 'agreement', 'gathering'],
  upload: ['account', 'how', 'upload', 'agreement', 'done'],
  form: ['account', 'how', 'form', 'agreement', 'gathering'],
};

const COMMON_TYPES: PolicyType[] = ['work_accident', 'vehicles', 'multirisk', 'liability', 'health', 'cyber'];
const SAMPLE_FILES = ['Zurich - Acidentes de trabalho 2026.pdf', 'Fidelidade - Frota automóvel.pdf', 'Ageas - Multirriscos escritório.pdf'];
const DEMO_ACCOUNT = { name: 'Ana Ribeiro', email: 'ana.ribeiro@gmail.com', phone: '' };
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const phoneOk = (v: string) => v.replace(/\D/g, '').length >= 9;

/**
 * First visit: welcome → create an account → how do you want to add your policies?
 * - We ask your insurers: NIF → company check → your insurers → signed OK → each insurer approves and sends.
 * - Upload PDFs: upload → signed OK → done.
 * - Short form: insurers and covers → signed OK → each insurer approves and sends.
 */
export function OnboardingFlow() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('welcome');
  const [path, setPath] = useState<Path>('request');
  const [nif, setNif] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const [rows, setRows] = useState<FormRow[]>([{ insurerId: '', types: [] }]);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [contact, setContact] = useState({ name: '', email: '', phone: '' });
  const [withEmail, setWithEmail] = useState(false);
  const [connecting, setConnecting] = useState<'Google' | 'Apple' | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [signed, setSigned] = useState(false);
  const { company, policies: all } = getState();
  const policies = activePolicies(all);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const order = PATHS[path];
  const back = () => {
    let prev = order[order.indexOf(step) - 1] ?? 'welcome';
    if (prev === 'lookup') prev = 'nif';
    setStep(prev);
  };
  const next = () => setStep(order[order.indexOf(step) + 1]);

  const finish = () => {
    setState((s) => ({
      ...s,
      onboarded: true,
      company: nif ? { ...s.company, nif } : s.company,
      contact: contact.email ? { name: contact.name.trim(), email: contact.email.trim(), phone: contact.phone.trim() } : s.contact,
      brokerAgreement: signed ? { signedBy: contact.name.trim(), signedOn: todayIso() } : s.brokerAgreement,
    }));
    navigate('/', { replace: true });
  };

  const social = (provider: 'Google' | 'Apple') => {
    setConnecting(provider);
    setTimeout(() => {
      setContact(DEMO_ACCOUNT);
      setConnecting(null);
      setStep('how');
    }, 1100);
  };

  const flow = (content: ReactNode, footer?: ReactNode) => (
    <FlowScreen progress={order.indexOf(step) / (order.length - 1)} onBack={back} footer={footer}>
      {content}
    </FlowScreen>
  );

  const insurerIds = path === 'form' ? rows.map((r) => r.insurerId).filter(Boolean) : picked;
  let screen: ReactNode;

  if (step === 'welcome') {
    screen = <Welcome onStart={() => setStep('account')} onLogin={finish} />;
  } else if (step === 'account') {
    const set = (key: keyof typeof contact) => (e: ChangeEvent<HTMLInputElement>) => setContact((c) => ({ ...c, [key]: e.target.value }));
    const valid = contact.name.trim() !== '' && emailOk(contact.email) && phoneOk(contact.phone);
    screen = flow(
      <>
        <FlowHeading title="Create your account">So you can pick up where you left off, and we can tell you when your policies are in.</FlowHeading>
        <div className="mt-8 flex flex-col gap-3">
          <Button size="lg" variant="secondary" className="w-full" disabled={!!connecting} onClick={() => social('Google')}>
            <GoogleMark /> {connecting === 'Google' ? 'Connecting…' : 'Continue with Google'}
          </Button>
          <Button size="lg" variant="secondary" className="w-full" disabled={!!connecting} onClick={() => social('Apple')}>
            <AppleMark /> {connecting === 'Apple' ? 'Connecting…' : 'Continue with Apple'}
          </Button>
        </div>
        <div className="my-6 flex items-center gap-3 text-sm text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or
          <span className="h-px flex-1 bg-border" />
        </div>
        <AnimatePresence initial={false} mode="wait">
          {withEmail ? (
            <motion.div key="form" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <FieldGroup className="gap-4">
                <Field>
                  <FieldLabel htmlFor="contact-name">Your name</FieldLabel>
                  <Input id="contact-name" autoFocus autoComplete="name" value={contact.name} onChange={set('name')} placeholder="Ana Ribeiro" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="contact-email">Work email</FieldLabel>
                  <Input id="contact-email" type="email" autoComplete="email" value={contact.email} onChange={set('email')} placeholder="ana@empresa.pt" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="contact-phone">Mobile number</FieldLabel>
                  <Input id="contact-phone" type="tel" inputMode="tel" autoComplete="tel" value={contact.phone} onChange={set('phone')} placeholder="+351 912 345 678" />
                </Field>
              </FieldGroup>
              <p className="mt-3 px-1 text-sm text-muted-foreground">We'll email you a link to set your password.</p>
            </motion.div>
          ) : (
            <motion.div key="button" exit={{ opacity: 0 }}>
              <Button size="lg" variant="secondary" className="w-full" onClick={() => setWithEmail(true)}>
                <Mail /> Sign up with email
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </>,
      withEmail ? (
        <Button size="lg" className="w-full" disabled={!valid} onClick={next}>
          Create account
        </Button>
      ) : (
        <p className="py-3 text-center text-xs text-muted-foreground">By continuing you agree to our terms and privacy policy.</p>
      ),
    );
  } else if (step === 'how') {
    const options: [Path, typeof Send, string, string][] = [
      ['request', Send, 'We ask your insurers', 'Type your NIF and pick your insurers. You sign once, they send us your policies.'],
      ['upload', FileUp, 'Upload your PDFs', 'Have the documents? We read them and fill in everything.'],
      ['form', ListChecks, 'Fill in a short form', 'Tell us what you have with whom. We ask for the rest.'],
    ];
    screen = flow(
      <>
        <FlowHeading title={`Hi${contact.name ? ` ${contact.name.trim().split(' ')[0]}` : ''}! How do you want to add your policies?`}>
          You can always add more later.
        </FlowHeading>
        <div className="mt-6 flex flex-col gap-3">
          {options.map(([id, Icon, title, text], i) => (
            <motion.div key={id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
              <Card className={`py-1.5 ${i === 0 ? 'bg-gradient-to-br from-primary/25 to-card ring-2 ring-primary' : ''}`}>
                <div className="px-1.5">
                  <Item asChild>
                    <button
                      onClick={() => {
                        setPath(id);
                        setStep(PATHS[id][2]);
                      }}
                    >
                      <ItemMedia>
                        <IconCircle className={i === 0 ? 'bg-primary text-primary-foreground' : 'bg-primary/15 text-primary'}>
                          <Icon />
                        </IconCircle>
                      </ItemMedia>
                      <ItemContent>
                        <ItemTitle>
                          {title}
                          {i === 0 && <Badge>Easiest</Badge>}
                        </ItemTitle>
                        <ItemDescription>{text}</ItemDescription>
                      </ItemContent>
                      <ItemActions>
                        <ChevronRight className="size-5 text-muted-foreground" />
                      </ItemActions>
                    </button>
                  </Item>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </>,
    );
  } else if (step === 'nif') {
    screen = flow(
      <>
        <FlowHeading title="What's your company's NIF?">We'll find your company's details, so you don't have to type them.</FlowHeading>
        <Input
          autoFocus
          inputMode="numeric"
          autoComplete="off"
          value={formatNif(nif)}
          onChange={(e) => setNif(e.target.value.replace(/\D/g, '').slice(0, 9))}
          placeholder="123 456 789"
          aria-label="NIF"
          className="mt-6 text-lg tracking-wider tabular-nums"
        />
        <p className="mt-3 px-1 text-sm text-muted-foreground">Any 9 digits work in this demo.</p>
      </>,
      <Button size="lg" className="w-full" disabled={nif.length !== 9} onClick={() => setStep('lookup')}>
        Continue
      </Button>,
    );
  } else if (step === 'lookup') {
    screen = flow(
      <Working
        title="Looking up your company…"
        detail={`NIF ${formatNif(nif)}`}
        checks={['Name and address', 'What the company does', 'Size and payroll']}
        onDone={() => setStep('company')}
      >
        <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 1.4, repeat: Infinity }} className="mx-auto w-fit">
          <IconCircle className="size-24 bg-card text-primary [&_svg]:size-11">
            <Building2 />
          </IconCircle>
        </motion.div>
      </Working>,
    );
  } else if (step === 'company') {
    screen = flow(
      <>
        <FlowHeading title="Is this your company?" />
        <Card className="mt-6 gap-0 px-4 pt-5 pb-1.5">
          <div className="flex items-center gap-4 pb-3">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary text-lg font-bold">{initials(company.name)}</span>
            <div className="min-w-0">
              <p className="text-xl leading-tight font-semibold">{company.name}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">NIF {formatNif(nif)}</p>
            </div>
          </div>
          <dl>
            <Row label="Sector" value={`${company.sector} (CAE ${company.cae})`} />
            <Row label="City" value={company.city} />
            <Row label="People" value={String(company.employees)} />
            <Row label="Revenue" value={company.revenueBand} />
          </dl>
        </Card>
      </>,
      <>
        <Button size="lg" className="w-full" onClick={next}>
          Yes, that's us
        </Button>
        <Button size="lg" variant="link" className="w-full" onClick={() => setStep('nif')}>
          No, change the NIF
        </Button>
      </>,
    );
  } else if (step === 'insurers') {
    const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
    screen = flow(
      <>
        <FlowHeading title="Who insures you today?">Tick every insurer you have a policy with. We'll ask each of them for your policies.</FlowHeading>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {data.insurers.map((insurer) => {
            const on = picked.includes(insurer.id);
            return (
              <motion.button
                key={insurer.id}
                whileTap={{ scale: 0.96 }}
                onClick={() => toggle(insurer.id)}
                aria-pressed={on}
                className={`relative flex flex-col items-center gap-2 rounded-xl border-2 px-3 py-4 transition-colors ${on ? 'border-primary bg-primary/15' : 'border-transparent bg-card'}`}
              >
                <InsurerLogo insurer={insurer} size={48} />
                <span className="text-sm font-medium">{insurer.name}</span>
                {on && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-2 right-2 grid size-5 place-items-center rounded-full bg-primary">
                    <Check className="size-3" strokeWidth={3.5} />
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </div>
      </>,
      <>
        <Button size="lg" className="w-full" disabled={picked.length === 0} onClick={next}>
          {picked.length ? `Continue with ${picked.length} insurer${picked.length > 1 ? 's' : ''}` : 'Continue'}
        </Button>
        <Button
          size="lg"
          variant="link"
          className="w-full"
          onClick={() => {
            setPicked(data.insurers.map((i) => i.id));
            next();
          }}
        >
          Not sure? Ask all of them
        </Button>
      </>,
    );
  } else if (step === 'form') {
    const used = rows.map((r) => r.insurerId);
    const update = (i: number, row: Partial<FormRow>) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, ...row } : r)));
    const valid = rows.every((r) => r.insurerId && r.types.length > 0);
    screen = flow(
      <>
        <FlowHeading title="What do you have, and with whom?">Pick an insurer, then tick what you have with them. Add as many as you need.</FlowHeading>
        <div className="mt-6 flex flex-col gap-3">
          {rows.map((row, i) => (
            <Card key={i} className="gap-4 px-4">
              <div className="flex items-center gap-3">
                {row.insurerId ? (
                  <InsurerLogo insurer={insurerById(row.insurerId)} size={36} />
                ) : (
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-sm font-semibold">{i + 1}</span>
                )}
                <Select value={row.insurerId} onValueChange={(v) => update(i, { insurerId: v })}>
                  <SelectTrigger className="w-full" aria-label="Insurer">
                    <SelectValue placeholder="Pick an insurer" />
                  </SelectTrigger>
                  <SelectContent>
                    {data.insurers
                      .filter((ins) => ins.id === row.insurerId || !used.includes(ins.id))
                      .map((ins) => (
                        <SelectItem key={ins.id} value={ins.id}>
                          {ins.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
                {rows.length > 1 && (
                  <Button variant="ghost" size="icon" aria-label="Remove" onClick={() => setRows((rs) => rs.filter((_, j) => j !== i))}>
                    <X />
                  </Button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {COMMON_TYPES.map((t) => {
                  const on = row.types.includes(t);
                  return (
                    <button
                      key={t}
                      aria-pressed={on}
                      onClick={() => update(i, { types: on ? row.types.filter((x) => x !== t) : [...row.types, t] })}
                      className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors ${on ? 'border-primary bg-primary/15 text-foreground' : 'border-input text-muted-foreground'}`}
                    >
                      {on && <Check className="size-3.5 text-primary" strokeWidth={3} />}
                      {POLICY_LABEL[t]}
                    </button>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>
        {rows.length < data.insurers.length && (
          <Button variant="link" className="mt-2 px-1" onClick={() => setRows((rs) => [...rs, { insurerId: '', types: [] }])}>
            <Plus /> Add another insurer
          </Button>
        )}
      </>,
      <Button size="lg" className="w-full" disabled={!valid} onClick={next}>
        Continue
      </Button>,
    );
  } else if (step === 'upload') {
    const add = (names: string[]) => {
      const fresh = names.filter((n) => !uploads.some((u) => u.name === n));
      setUploads((u) => [...u, ...fresh.map((name) => ({ name, read: false }))]);
      fresh.forEach((name, i) => setTimeout(() => setUploads((u) => u.map((x) => (x.name === name ? { ...x, read: true } : x))), 1200 + i * 700));
    };
    const ready = uploads.length > 0 && uploads.every((u) => u.read);
    screen = flow(
      <>
        <FlowHeading title="Upload your policies">The PDFs your insurers or broker sent you. We read them and fill in the details.</FlowHeading>
        <label className="mt-6 flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-input bg-card px-6 py-8 text-center transition-colors hover:border-primary hover:bg-primary/10">
          <span className="grid size-14 place-items-center rounded-full bg-primary">
            <FileUp className="size-6" />
          </span>
          <span className="mt-4 text-lg font-semibold">Choose PDFs</span>
          <span className="mt-1 text-sm text-muted-foreground">One or several, from your phone or computer</span>
          <input type="file" multiple accept="application/pdf,.pdf" className="sr-only" onChange={(e) => add(Array.from(e.target.files ?? []).map((f) => f.name))} />
        </label>
        {uploads.length === 0 && (
          <Button variant="link" className="mt-2 w-full" onClick={() => add(SAMPLE_FILES)}>
            No PDFs at hand? Use sample files
          </Button>
        )}
        {uploads.length > 0 && (
          <Card className="mt-3 py-1.5">
            <div className="px-1.5">
              {uploads.map((u) => (
                <Item key={u.name}>
                  <ItemMedia>
                    <IconCircle>
                      <FileText />
                    </IconCircle>
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle className="line-clamp-1">{u.name}</ItemTitle>
                    <ItemDescription>{u.read ? 'Read, details filled in' : 'Reading…'}</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    {u.read ? (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="grid size-6 place-items-center rounded-full bg-success">
                        <Check className="size-3.5" strokeWidth={3.5} />
                      </motion.span>
                    ) : (
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="size-6 rounded-full border-2 border-secondary border-t-primary"
                      />
                    )}
                  </ItemActions>
                </Item>
              ))}
            </div>
          </Card>
        )}
      </>,
      <Button size="lg" className="w-full" disabled={!ready} onClick={next}>
        Continue
      </Button>,
    );
  } else if (step === 'agreement') {
    const asking = path !== 'upload' && insurerIds.length > 0;
    screen = flow(
      <>
        <FlowHeading title={asking ? 'Your OK for your insurers' : 'Let us look after it'}>
          {asking
            ? 'Insurers only share your policies with your permission. Sign once and we send it to each of them.'
            : 'To get you better prices and handle renewals, we need your OK to act for your company.'}
        </FlowHeading>
        {asking && (
          <div className="mt-5 flex items-center gap-3">
            <div className="flex -space-x-2">
              {insurerIds.map((id) => (
                <InsurerLogo key={id} insurer={insurerById(id)} size={32} />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              Goes to {insurerIds.length} insurer{insurerIds.length > 1 ? 's' : ''}
            </span>
          </div>
        )}
        <Card className="mt-5 gap-3 px-4">
          {[
            asking ? 'Your insurers send us your policies and documents.' : 'We keep your policies and documents up to date.',
            'We get offers for you before each renewal.',
            'We never buy, switch or cancel anything without your yes.',
            'You can stop it at any time, in one tap.',
          ].map((line) => (
            <p key={line} className="flex items-start gap-3">
              <Check className="mt-0.5 size-4 shrink-0 text-success" strokeWidth={3} />
              {line}
            </p>
          ))}
        </Card>
        <p className="mt-6 mb-2 px-1 text-sm text-muted-foreground">Sign here{contact.name ? `, ${contact.name.trim()}` : ''}</p>
        <SignaturePad onChange={setSigned} />
        <label className="mt-4 flex items-start gap-3 px-1 pb-2 text-sm">
          <Checkbox checked={agreed} onCheckedChange={(v) => setAgreed(v === true)} className="mt-0.5" />
          <span>
            I agree that Janus acts as the insurance broker of {company.name}
            {nif ? ` (NIF ${formatNif(nif)})` : ''}.
          </span>
        </label>
      </>,
      <Button size="lg" className="w-full" disabled={!agreed || !signed} onClick={next}>
        {asking ? 'Sign and send' : 'Sign and continue'}
      </Button>,
    );
  } else if (step === 'gathering') {
    screen = (
      <FlowScreen
        onBack={back}
        footer={
          <Button size="lg" className="w-full" onClick={finish}>
            Go to the app
          </Button>
        }
      >
        <Gathering insurerIds={insurerIds} email={contact.email.trim()} />
      </FlowScreen>
    );
  } else {
    screen = (
      <FlowScreen
        onBack={back}
        footer={
          <Button size="lg" className="w-full" onClick={finish}>
            Go to the app
          </Button>
        }
      >
        <div className="pt-6 text-center">
          <SuccessTick />
          <h1 className="mt-6 text-3xl font-bold tracking-tight">You're all set</h1>
          <p className="mt-2 text-muted-foreground">
            We read {uploads.length} document{uploads.length > 1 ? 's' : ''} and found {policies.length} policies, {formatEUR(annualTotal(policies))} a year.
          </p>
        </div>
        <PolicyList />
      </FlowScreen>
    );
  }

  return (
    <div className="mx-auto min-h-dvh w-full max-w-[560px] bg-background">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.18 }}>
          {screen}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** The company's policies, as found. */
function PolicyList() {
  const policies = activePolicies(getState().policies);
  return (
    <Card className="mt-8 py-1.5">
      <div className="px-1.5">
        {policies.map((p) => (
          <Item key={p.id}>
            <ItemMedia>
              <InsurerLogo insurer={insurerById(p.insurerId)} />
            </ItemMedia>
            <ItemContent>
              <RowTitle amount={formatEUR(p.annualPremium)}>{POLICY_LABEL[p.type]}</RowTitle>
              <ItemDescription className="line-clamp-1">
                {insurerById(p.insurerId).name} · {p.policyNumber}
              </ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </div>
    </Card>
  );
}

const STAGES = ['Request sent', 'Approved', 'Policies received'];

/** Each insurer moves from request sent, to approved, to policies received (sped up for the demo). */
function Gathering({ insurerIds, email }: { insurerIds: string[]; email: string }) {
  const [tick, setTick] = useState(0);
  // Insurer i is approved at tick 2 + i and has sent its policies at tick 4 + i, so they arrive one after another.
  const stageOf = (i: number) => Math.min(2, Math.max(0, Math.floor((tick - 2 - i) / 2) + 1));
  const all = insurerIds.every((_, i) => stageOf(i) === 2);

  useEffect(() => {
    if (all) return;
    const t = setTimeout(() => setTick((n) => n + 1), 900);
    return () => clearTimeout(t);
  }, [tick, all]);

  return (
    <>
      <AnimatePresence mode="wait">
        {all ? (
          <motion.div key="all" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="pt-2 text-center">
            <SuccessTick />
            <h1 className="mt-6 text-3xl font-bold tracking-tight">Everything is in</h1>
            <p className="mt-2 text-muted-foreground">Your insurers approved and sent us your policies.</p>
          </motion.div>
        ) : (
          <motion.div key="wait" exit={{ opacity: 0 }}>
            <FlowHeading title="Done! We've asked your insurers">
              Most reply within 2 to 5 working days. We'll email {email || 'you'} and send a notification as each one comes in.
            </FlowHeading>
          </motion.div>
        )}
      </AnimatePresence>

      <Card className="mt-6 gap-0 py-1.5">
        {insurerIds.map((id, i) => {
          const stage = stageOf(i);
          return (
            <div key={id} className="px-4 py-3">
              <div className="flex items-center gap-3">
                <InsurerLogo insurer={insurerById(id)} size={36} />
                <p className="flex-1 font-semibold">{insurerById(id).name}</p>
                <Badge variant={stage === 2 ? 'default' : 'secondary'} className={stage === 2 ? 'bg-success' : undefined}>
                  {STAGES[stage]}
                </Badge>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {STAGES.map((s, j) => (
                  <span key={s} className="h-1.5 overflow-hidden rounded-full bg-secondary">
                    <motion.span
                      className={`block h-full ${stage === 2 ? 'bg-success' : 'bg-primary'}`}
                      initial={false}
                      animate={{ width: j <= stage ? '100%' : '0%' }}
                      transition={{ duration: 0.5 }}
                    />
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </Card>

      {all ? <PolicyList /> : <p className="mt-3 px-1 text-sm text-muted-foreground">You can go to the app now. In this demo, the insurers reply in a few seconds.</p>}
    </>
  );
}

/** A picture, a heading, and three checks ticking off one by one; then moves on. */
function Working({ title, detail, checks, onDone, children }: { title: string; detail: string; checks: string[]; onDone: () => void; children: ReactNode }) {
  const [done, setDone] = useState(0);

  useEffect(() => {
    const t = done === checks.length ? setTimeout(onDone, 500) : setTimeout(() => setDone((n) => n + 1), 700);
    return () => clearTimeout(t);
  }, [done, checks.length, onDone]);

  return (
    <div className="pt-10 text-center">
      {children}
      <h1 className="mt-8 text-2xl font-bold">{title}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
      <ul className="mx-auto mt-8 max-w-[300px] space-y-3 text-left">
        {checks.map((label, i) => (
          <li key={label} className={`flex items-center gap-3 transition-colors ${i < done ? 'text-foreground' : 'text-muted-foreground'}`}>
            <span className={`grid size-6 shrink-0 place-items-center rounded-full transition-colors ${i < done ? 'bg-success' : 'bg-secondary'}`}>
              {i < done && <Check className="size-3.5" strokeWidth={3.5} />}
            </span>
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className="shrink-0 text-sm text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}

/** Sign with a finger or the mouse. Tells the parent once there is a signature. */
function SignaturePad({ onChange }: { onChange: (signed: boolean) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [empty, setEmpty] = useState(true);

  useEffect(() => {
    const canvas = ref.current!;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = canvas.offsetWidth * ratio;
    canvas.height = canvas.offsetHeight * ratio;
    const ctx = canvas.getContext('2d')!;
    ctx.scale(ratio, ratio);
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = getComputedStyle(canvas).color;
  }, []);

  const point = (e: PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };

  const clear = () => {
    const canvas = ref.current!;
    canvas.getContext('2d')!.clearRect(0, 0, canvas.width, canvas.height);
    setEmpty(true);
    onChange(false);
  };

  return (
    <div className="relative">
      <canvas
        ref={ref}
        aria-label="Signature"
        className="h-36 w-full touch-none rounded-xl border-2 border-dashed border-input bg-card text-foreground"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drawing.current = true;
          const ctx = e.currentTarget.getContext('2d')!;
          ctx.beginPath();
          ctx.moveTo(...point(e));
        }}
        onPointerMove={(e) => {
          if (!drawing.current) return;
          const ctx = e.currentTarget.getContext('2d')!;
          ctx.lineTo(...point(e));
          ctx.stroke();
          if (empty) {
            setEmpty(false);
            onChange(true);
          }
        }}
        onPointerUp={() => (drawing.current = false)}
      />
      {empty ? (
        <span className="pointer-events-none absolute inset-0 grid place-items-center text-sm text-muted-foreground">Draw your signature</span>
      ) : (
        <Button variant="link" size="sm" className="absolute top-1 right-1" onClick={clear}>
          Clear
        </Button>
      )}
    </div>
  );
}

/** Placeholder sign-in marks, in the text colour. */
function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current">
      <path d="M21.35 11.1H12v2.98h5.35c-.23 1.4-1.64 4.1-5.35 4.1-3.22 0-5.85-2.67-5.85-5.95S8.78 6.28 12 6.28c1.83 0 3.06.78 3.76 1.45l2.57-2.47C16.68 3.72 14.55 2.8 12 2.8 6.92 2.8 2.8 6.92 2.8 12s4.12 9.2 9.2 9.2c5.31 0 8.83-3.73 8.83-8.99 0-.6-.07-1.06-.15-1.51Z" />
    </svg>
  );
}

function AppleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current">
      <path d="M16.37 12.55c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.76 2.28-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.4-.92-2.42-3.66ZM14.1 5.8c.63-.77 1.06-1.83.94-2.89-.91.04-2.01.61-2.66 1.37-.58.67-1.09 1.75-.96 2.79 1.02.08 2.05-.52 2.68-1.27Z" />
    </svg>
  );
}
