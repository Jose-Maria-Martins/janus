import { useSyncExternalStore } from 'react';
import { daysBetween, todayIso } from '../lib/dates';
import type { Activity, Certificate, Claim, Company, Payment, Policy, TeamMember } from '../types';
import { data, shiftDates } from '.';

/** Everything the user can change in the demo. Saved in localStorage so it survives a reload. */
export type State = {
  company: Company;
  policies: Policy[];
  payments: Payment[];
  activity: Activity[];
  certificates: Certificate[];
  claims: Claim[];
  team: TeamMember[];
  /** Which reminders the company wants; shown on Profile. */
  notifications: Record<NotificationKind, boolean>;
  /** Set once the welcome flow is finished; until then Home sends first-time visitors to /welcome. */
  onboarded: boolean;
  /** Who signed up in the welcome flow; we send them updates. */
  contact?: { name: string; email: string; phone: string };
  /** When the broker agreement was signed in the welcome flow, and by whom. */
  brokerAgreement?: { signedBy: string; signedOn: string };
};

export type NotificationKind = 'renewals' | 'payments' | 'claims';

const KEY = 'janus:v2';

const initial = (): State => ({
  company: data.company,
  policies: data.policies,
  payments: data.payments,
  activity: data.activity,
  certificates: [],
  claims: data.claims,
  team: data.team,
  notifications: { renewals: true, payments: true, claims: true },
  onboarded: false,
});

/** Saved dates are moved forward by the days since saving, like the mock data. */
function load(): State {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) {
      const { savedOn, state } = JSON.parse(saved) as { savedOn: string; state: State };
      // Anything missing from an older save comes from the mock data.
      return { ...initial(), ...shiftDates(state, daysBetween(savedOn, todayIso())) };
    }
  } catch {
    // Storage blocked or corrupt: start from the mock data.
  }
  return initial();
}

let state = load();
const listeners = new Set<() => void>();

export function setState(update: (s: State) => State) {
  state = update(state);
  try {
    localStorage.setItem(KEY, JSON.stringify({ savedOn: todayIso(), state }));
  } catch {
    // Not saved; the change still applies until the page reloads.
  }
  listeners.forEach((l) => l());
}

export const getState = () => state;

/** Back to the mock data, as on a first visit: the welcome flow shows again. */
export function resetDemo() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing saved to clear.
  }
  state = initial();
  listeners.forEach((l) => l());
}

export function useStore(): State {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
}

/** Adds a row to the top of the activity list, dated today. */
export const activityToday = (a: Omit<Activity, 'date'>): Activity => ({ ...a, date: todayIso() });
