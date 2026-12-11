import { useEffect, type ComponentType, type ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router';
import { setState, useStore } from './data/store';
import { useIsDesktop } from './lib/useMediaQuery';
import { keepState } from './segurinho/dc';
import { Logic as AskLogic } from './segurinho/screens/Ask.logic';
import { Logic as AskDesktopLogic } from './segurinho/screens/AskDesktop.logic';
import './segurinho/segurinho.css';
import { Ask } from './segurinho/screens/Ask';
import { AskDesktop } from './segurinho/screens/AskDesktop';
import { Buy } from './segurinho/screens/Buy';
import { BuyDesktop } from './segurinho/screens/BuyDesktop';
import { BuyReview } from './segurinho/screens/BuyReview';
import { BuyReviewDesktop } from './segurinho/screens/BuyReviewDesktop';
import { CheckIn } from './segurinho/screens/CheckIn';
import { CheckInDesktop } from './segurinho/screens/CheckInDesktop';
import { ClaimDetail } from './segurinho/screens/ClaimDetail';
import { ClaimDetailDesktop } from './segurinho/screens/ClaimDetailDesktop';
import { Claims } from './segurinho/screens/Claims';
import { ClaimsDesktop } from './segurinho/screens/ClaimsDesktop';
import { CompareDesktop } from './segurinho/screens/CompareDesktop';
import { CompareOffers } from './segurinho/screens/CompareOffers';
import { Connect } from './segurinho/screens/Connect';
import { ConnectDesktop } from './segurinho/screens/ConnectDesktop';
import { Consent } from './segurinho/screens/Consent';
import { ConsentDesktop } from './segurinho/screens/ConsentDesktop';
import { HomeDesktop } from './segurinho/screens/HomeDesktop';
import { Insurers } from './segurinho/screens/Insurers';
import { InsurersDesktop } from './segurinho/screens/InsurersDesktop';
import { Login } from './segurinho/screens/Login';
import { LoginDesktop } from './segurinho/screens/LoginDesktop';
import { Main } from './segurinho/screens/Main';
import { Policies } from './segurinho/screens/Policies';
import { PoliciesDesktop } from './segurinho/screens/PoliciesDesktop';
import { PolicyDesktop } from './segurinho/screens/PolicyDesktop';
import { PolicyDetail } from './segurinho/screens/PolicyDetail';
import { Profile } from './segurinho/screens/Profile';
import { ProfileDesktop } from './segurinho/screens/ProfileDesktop';
import { ReportCovered } from './segurinho/screens/ReportCovered';
import { ReportCoveredDesktop } from './segurinho/screens/ReportCoveredDesktop';
import { SignUp } from './segurinho/screens/SignUp';
import { SignUpDesktop } from './segurinho/screens/SignUpDesktop';
import { Tracking } from './segurinho/screens/Tracking';
import { TrackingDesktop } from './segurinho/screens/TrackingDesktop';
import { Welcome } from './segurinho/screens/Welcome';
import { WelcomeDesktop } from './segurinho/screens/WelcomeDesktop';

/** The chat keeps its conversation while you move around the app. */
keepState(AskLogic, 'chat');
keepState(AskDesktopLogic, 'chat');

/**
 * Every screen is a port of a Segurinho mockup (design/segurinho-mockups),
 * with a phone version and a desktop version from 1024px.
 */
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <HashEvents />
      <Routes>
        <Route path="welcome" element={<Pick phone={Welcome} desktop={WelcomeDesktop} />} />
        <Route path="welcome/login" element={<Pick phone={Login} desktop={LoginDesktop} />} />
        <Route path="welcome/account" element={<Pick phone={SignUp} desktop={SignUpDesktop} />} />
        <Route path="welcome/connect" element={<Pick phone={Connect} desktop={ConnectDesktop} />} />
        <Route path="welcome/insurers" element={<Pick phone={Insurers} desktop={InsurersDesktop} />} />
        <Route path="welcome/consent" element={<Pick phone={Consent} desktop={ConsentDesktop} />} />
        <Route path="welcome/arriving" element={<Onboarded><Pick phone={Tracking} desktop={TrackingDesktop} /></Onboarded>} />
        <Route index element={<FirstVisit />} />
        <Route path="check-in" element={<Pick phone={CheckIn} desktop={CheckInDesktop} />} />
        <Route path="buy" element={<Pick phone={Buy} desktop={BuyDesktop} />} />
        <Route path="buy/bike" element={<Pick phone={BuyReview} desktop={BuyReviewDesktop} />} />
        <Route path="policies" element={<Pick phone={Policies} desktop={PoliciesDesktop} />} />
        <Route path="policies/:id" element={<Pick phone={PolicyDetail} desktop={PolicyDesktop} byHash />} />
        <Route path="compare" element={<Pick phone={CompareOffers} desktop={CompareDesktop} />} />
        <Route path="ask" element={<Pick phone={Ask} desktop={AskDesktop} />} />
        <Route path="claims" element={<Pick phone={Claims} desktop={ClaimsDesktop} />} />
        <Route path="claims/new" element={<Pick phone={ReportCovered} desktop={ReportCoveredDesktop} />} />
        <Route path="claims/:id" element={<Pick phone={ClaimDetail} desktop={ClaimDetailDesktop} byHash />} />
        <Route path="profile" element={<Pick phone={Profile} desktop={ProfileDesktop} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

/** The phone mockup below 1024px, the desktop one from there. */
/** byHash: the hash picks what the screen shows (/policies#travel), so a new hash opens it afresh. */
function Pick({ phone: Phone, desktop: Desktop, byHash }: { phone: ComponentType; desktop: ComponentType; byHash?: boolean }) {
  const { hash } = useLocation();
  const key = byHash ? hash : undefined;
  return useIsDesktop() ? <Desktop key={key} /> : <Phone key={key} />;
}

/** New screens open at the top; going back keeps the browser's scroll position. */
function ScrollToTop() {
  const { pathname } = useLocation();
  const pop = useNavigationType() === 'POP';
  useEffect(() => {
    if (!pop) window.scrollTo(0, 0);
  }, [pathname, pop]);
  return null;
}

/**
 * In-app links change the URL's #hash without the browser's hashchange event.
 * Desktop Home listens for it to open the chat (the sidebar's "Chat" goes to /#chat), so send it.
 */
function HashEvents() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) window.dispatchEvent(new HashChangeEvent('hashchange'));
  }, [hash]);
  return null;
}

/** Reaching the end of the welcome flow counts as signed up: Home stops sending you to it. */
function Onboarded({ children }: { children: ReactNode }) {
  useEffect(() => {
    setState((s) => (s.onboarded ? s : { ...s, onboarded: true }));
  }, []);
  return children;
}

/**
 * Home. A first visit straight to the site starts at the welcome flow; arriving from
 * inside the app (say, "Log in" on the welcome page) goes straight to Home.
 */
function FirstVisit() {
  const { onboarded } = useStore();
  const fromInsideApp = (window.history.state?.idx ?? 0) > 0;
  if (!onboarded && !fromInsideApp) return <Navigate to="/welcome" replace />;
  return (
    <Onboarded>
      <Pick phone={Main} desktop={HomeDesktop} />
    </Onboarded>
  );
}
