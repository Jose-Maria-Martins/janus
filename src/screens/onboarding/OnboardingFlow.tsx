import { useEffect, useRef, useState, type ChangeEvent, type PointerEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeftRight, Building2, Check, ChevronRight, ClipboardPlus, FileUp, ListChecks, Plus, Search, ShieldCheck, X } from 'lucide-react';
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
import { data, insurerById } from '@/data';
import { getState, setState } from '@/data/store';
import { formatEUR, formatNif, initials, POLICY_LABEL } from '@/lib/format';
import { todayIso } from '@/lib/dates';
import { activePolicies, annualTotal } from '@/lib/policy';
import type { PolicyType } from '@/types';

type Step = 'welcome' | 'how' | 'nif' | 'lookup' | 'company' | 'insurers' | 'form' | 'contact' | 'agreement' | 'gathering';
type Path = 'find' | 'upload' | 'form';
type FormRow = { insurerId: string; types: PolicyType[] };

/** The steps of each way in, in order. "Upload" ends in the Import screen. */
const PATHS: Record<Path, Step[]> = {
  find: ['how', 'nif', 'lookup', 'company', 'insurers', 'contact', 'agreement', 'gathering'],
  upload: ['how', 'contact', 'agreement'],
  form: ['how', 'form', 'contact', 'agreement', 'gathering'],
};

const COMMON_TYPES: PolicyType[] = ['work_accident', 'vehicles', 'multirisk', 'liability', 'health', 'cyber'];
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const phoneOk = (v: string) => v.replace(/\D/g, '').length >= 9;

/**
 * First visit: welcome → how do you want to add your policies?
 * - Let us find them: NIF → company check → your insurers → contact → broker agreement → we gather them.
 * - Upload them: contact → broker agreement → the Import screen.
 * - Short form: insurers and covers → contact → broker agreement → we gather them.
 */
export function OnboardingFlow() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('welcome');
  const [path, setPath] = useState<Path>('find');
  const [nif, setNif] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const [rows, setRows] = useState<FormRow[]>([{ insurerId: '', types: [] }]);
  const [contact, setContact] = useState({ name: '', email: '', phone: '' });
  const [agreed, setAgreed] = useState(false);
  const [signed, setSigned] = useState(false);
  const { company, policies: all } = getState();
  const policies = activePolicies(all);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const order = PATHS[path];
  const back = () => {
    const i = order.indexOf(step);
    let prev = order[i - 1] ?? 'welcome';
    if (prev === 'lookup') prev = 'nif';
    setStep(prev);
  };
  const next = () => {
    const after = order[order.indexOf(step) + 1];
    if (after) setStep(after);
    else finish('/import');
  };

  const finish = (to: string) => {
    setState((s) => ({
      ...s,
      onboarded: true,
      company: nif ? { ...s.company, nif } : s.company,
      contact: { name: contact.name.trim(), email: contact.email.trim(), phone: contact.phone.trim() },
      brokerAgreement: { signedBy: contact.name.trim(), signedOn: todayIso() },
    }));
    navigate(to, { replace: true });
  };

  const flow = (onBack: () => void, content: ReactNode, footer?: ReactNode) => (
    <FlowScreen progress={order.indexOf(step) / (order.length - 1)} onBack={onBack} footer={footer}>
      {content}
    </FlowScreen>
  );

  const gatherFrom = path === 'form' ? rows.map((r) => r.insurerId).filter(Boolean) : picked;

  let screen: ReactNode;

  if (step === 'welcome') {
    screen = (
      <div className="flex min-h-dvh flex-col px-5 pt-[max(48px,env(safe-area-inset-top))]">
        <div className="flex items-center gap-2.5">
          <img src="/favicon.svg" alt="" className="size-9" />
          <span className="text-2xl font-extrabold tracking-tight">janus</span>
        </div>
        <h1 className="mt-14 text-4xl leading-tight font-bold tracking-tight">All your company's insurance, in one app</h1>
        <ul className="mt-10 space-y-5">
          {(
            [
              [ShieldCheck, 'See every policy, what it covers and what it costs'],
              [ArrowLeftRight, 'Compare prices before you renew'],
              [ClipboardPlus, 'Report a claim in a few minutes'],
            ] as const
          ).map(([Icon, text]) => (
            <li key={text} className="flex items-center gap-4">
              <IconCircle className="size-11 bg-primary/15 text-primary">
                <Icon />
              </IconCircle>
              <span className="text-lg">{text}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-col gap-1 pt-10 pb-[max(20px,env(safe-area-inset-bottom))]">
          <Button size="lg" className="w-full" onClick={() => setStep('how')}>
            Get started
          </Button>
          <p className="py-3 text-center text-sm text-muted-foreground">Takes about a minute</p>
        </div>
      </div>
    );
  } else if (step === 'how') {
    const options: [Path, typeof Search, string, string][] = [
      ['find', Search, 'Let us find them for you', 'Type your NIF and tell us your insurers. We collect the rest.'],
      ['upload', FileUp, 'Upload them yourself', 'Have the PDFs? Upload them and we read them for you.'],
      ['form', ListChecks, 'Fill in a short form', 'Pick your insurers and what you have with each.'],
    ];
    screen = flow(
      back,
      <>
        <FlowHeading title="How do you want to add your policies?">You can always add more later.</FlowHeading>
        <div className="mt-6 flex flex-col gap-3">
          {options.map(([id, Icon, title, text]) => (
            <Card key={id} className={`py-1.5 ${id === 'find' ? 'ring-2 ring-primary' : ''}`}>
              <div className="px-1.5">
                <Item asChild>
                  <button
                    onClick={() => {
                      setPath(id);
                      setStep(PATHS[id][1]);
                    }}
                  >
                    <ItemMedia>
                      <IconCircle className={id === 'find' ? 'bg-primary/15 text-primary' : undefined}>
                        <Icon />
                      </IconCircle>
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>
                        {title}
                        {id === 'find' && <Badge>Easiest</Badge>}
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
          ))}
        </div>
      </>,
    );
  } else if (step === 'nif') {
    screen = flow(
      back,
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
      () => setStep('nif'),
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
      back,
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
        <Button size="lg" className="w-full" onClick={() => setStep('insurers')}>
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
      back,
      <>
        <FlowHeading title="Who insures you today?">Tick every insurer you have a policy with. We'll ask them for your policies.</FlowHeading>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {data.insurers.map((insurer) => {
            const on = picked.includes(insurer.id);
            return (
              <button
                key={insurer.id}
                onClick={() => toggle(insurer.id)}
                aria-pressed={on}
                className={`relative flex flex-col items-center gap-2 rounded-xl border-2 bg-card px-3 py-4 transition-colors ${on ? 'border-primary' : 'border-transparent'}`}
              >
                <InsurerLogo insurer={insurer} size={48} />
                <span className="text-sm font-medium">{insurer.name}</span>
                {on && (
                  <span className="absolute top-2 right-2 grid size-5 place-items-center rounded-full bg-primary">
                    <Check className="size-3" strokeWidth={3.5} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </>,
      <>
        <Button size="lg" className="w-full" disabled={picked.length === 0} onClick={next}>
          Continue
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
      back,
      <>
        <FlowHeading title="What do you have, and with whom?">Pick an insurer, then tick what you have with them.</FlowHeading>
        <div className="mt-6 flex flex-col gap-3">
          {rows.map((row, i) => (
            <Card key={i} className="gap-4 px-4">
              <div className="flex items-center gap-2">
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
                      className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${on ? 'border-primary bg-primary/15 text-primary' : 'border-input text-muted-foreground'}`}
                    >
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
  } else if (step === 'contact') {
    const set = (key: keyof typeof contact) => (e: ChangeEvent<HTMLInputElement>) => setContact((c) => ({ ...c, [key]: e.target.value }));
    const valid = contact.name.trim() !== '' && emailOk(contact.email) && phoneOk(contact.phone);
    screen = flow(
      back,
      <>
        <FlowHeading title="How can we reach you?">We'll send you a link to set your password, and tell you when your policies are in.</FlowHeading>
        <FieldGroup className="mt-6 gap-4">
          <Field>
            <FieldLabel htmlFor="contact-name">Your name</FieldLabel>
            <Input id="contact-name" autoComplete="name" value={contact.name} onChange={set('name')} placeholder="Ana Ribeiro" />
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
      </>,
      <Button size="lg" className="w-full" disabled={!valid} onClick={next}>
        Continue
      </Button>,
    );
  } else if (step === 'agreement') {
    screen = flow(
      back,
      <>
        <FlowHeading title="Let us act for you">To get your policies and better prices, insurers need your OK. Here is what it means:</FlowHeading>
        <Card className="mt-6 gap-3 px-4">
          {[
            'We can ask insurers for your policies and documents.',
            'We can get offers for you at renewal.',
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
        <label className="mt-4 flex items-start gap-3 px-1 text-sm">
          <Checkbox checked={agreed} onCheckedChange={(v) => setAgreed(v === true)} className="mt-0.5" />
          <span>
            I agree that we act as the broker of {company.name}
            {nif ? ` (NIF ${formatNif(nif)})` : ''}.
          </span>
        </label>
      </>,
      <Button size="lg" className="w-full" disabled={!agreed || !signed} onClick={next}>
        Sign and continue
      </Button>,
    );
  } else {
    screen = (
      <FlowScreen
        onBack={back}
        footer={
          <Button size="lg" className="w-full" onClick={() => finish('/')}>
            Go to the app
          </Button>
        }
      >
        <Gathering insurerIds={gatherFrom} email={contact.email.trim()} total={annualTotal(policies)} count={policies.length} />
      </FlowScreen>
    );
  }

  return <div className="mx-auto min-h-dvh w-full max-w-[560px] bg-background">{screen}</div>;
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

/** Each insurer shows Requested, then Received one by one (sped up for the demo). */
function Gathering({ insurerIds, email, total, count }: { insurerIds: string[]; email: string; total: number; count: number }) {
  const [received, setReceived] = useState(0);
  const all = received >= insurerIds.length;

  useEffect(() => {
    if (all) return;
    const t = setTimeout(() => setReceived((n) => n + 1), 1600);
    return () => clearTimeout(t);
  }, [received, all]);

  return (
    <>
      <FlowHeading title={all ? 'Everything is in' : "Thanks! We're gathering everything"}>
        {all
          ? `We found ${count} policies, ${formatEUR(total)} a year in total.`
          : `We've asked each insurer for your policies. We'll email ${email || 'you'} when everything is in, usually within 2 working days.`}
      </FlowHeading>
      <Card className="mt-6 py-1.5">
        <div className="px-1.5">
          {insurerIds.map((id, i) => {
            const done = i < received;
            return (
              <Item key={id}>
                <ItemMedia>
                  <InsurerLogo insurer={insurerById(id)} />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{insurerById(id).name}</ItemTitle>
                </ItemContent>
                <ItemActions>
                  <Badge variant={done ? 'default' : 'secondary'} className={done ? 'bg-success' : undefined}>
                    {done ? 'Received' : 'Requested'}
                  </Badge>
                </ItemActions>
              </Item>
            );
          })}
        </div>
      </Card>
      {!all && <p className="mt-3 px-1 text-sm text-muted-foreground">You can go to the app now. In this demo, the policies arrive in a few seconds.</p>}
    </>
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
