"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import { createContext, useContext, useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { navigation, navigationHref, services } from "@/content/home";
import { enquirySchema, type EnquiryErrors, type EnquiryField } from "@/lib/enquiry";
import { EnquiryVerification } from "./enquiry-verification";

type QuotationSelection = { service: string; location: string };

const QuotationSelectionContext = createContext<
  [QuotationSelection, (selection: QuotationSelection) => void] | null
>(null);

export function QuotationSelectionProvider({ children }: { children: ReactNode }) {
  const selection = useState({ service: "", location: "" });
  return <QuotationSelectionContext.Provider value={selection}>{children}</QuotationSelectionContext.Provider>;
}

export function MobileNavigation({ quotationHref, quotationLabel, showClients }: { quotationHref: string; quotationLabel: string; showClients: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  const menuId = useId();
  useEffect(() => {
    if (!expanded) return;
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !wrapper.current?.contains(event.target)) setExpanded(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [expanded]);
  return (
    <div className="mobile-nav" ref={wrapper} onKeyDown={(event) => {
      if (event.key === "Escape" && expanded) {
        setExpanded(false);
        button.current?.focus();
      }
    }}>
      <button ref={button} type="button" className="menu-button" aria-expanded={expanded} aria-controls={menuId} aria-label={expanded ? "Close navigation" : "Open navigation"} onClick={() => setExpanded(!expanded)}>{expanded ? <X/> : <Menu/>}</button>
      <nav id={menuId} aria-label="Mobile navigation" hidden={!expanded}>
        {navigation.filter(([, id]) => showClients || id !== "clients").map(([label, id]) => <Link key={id} href={navigationHref(id)} onClick={() => setExpanded(false)}>{label}</Link>)}
        <Link className="button" href={quotationHref} onClick={() => setExpanded(false)}>{quotationLabel} <ArrowRight aria-hidden="true" /></Link>
      </nav>
    </div>
  );
}

export function ServiceNavigation({ active }: { active: boolean }) {
  const details = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  function close() {
    if (details.current) details.current.open = false;
  }
  return (
    <details className="service-nav" ref={details} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) close();
    }} onKeyDown={(event) => {
      if (event.key === "Escape" && details.current?.open) {
        close();
        summary.current?.focus();
      }
    }}>
      <summary ref={summary} className={active ? "nav-home" : undefined}>Services <ChevronDown size={14} aria-hidden="true" /></summary>
      <div className="service-nav-menu">
        <Link href="/services" onClick={close}>All services</Link>
        {services.map(({ id, name }) => <Link key={id} href={`/services/${id}`} onClick={close}>{name}</Link>)}
      </div>
    </details>
  );
}

export function Finder() {
  const selection = useContext(QuotationSelectionContext);

  return (
    <form className="finder" aria-label="Find the right protection" onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const location = String(data.get("location") ?? "");
      selection?.[1]({ service: String(data.get("service") ?? ""), location: location === "other" ? "" : location });
      const form = document.getElementById("quotation");
      if (window.location.hash === "#quotation") form?.scrollIntoView();
      else window.location.hash = "quotation";
      form?.querySelector<HTMLInputElement>('[name="fullName"]')?.focus({ preventScroll: true });
    }}>
      <strong className="finder-title">Find the right protection</strong>
      <select name="service" aria-label="Service needed" defaultValue="">
        <option value="">Service needed</option>
        {services.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
      </select>
      <select name="location" aria-label="Site location" defaultValue="">
        <option value="">Site location</option>
        {["Colombo", "Gampaha", "Kalutara", "Kandy"].map((area) => <option key={area}>{area}</option>)}
        <option value="other">Other location</option>
      </select>
      <button className="button" type="submit">Request a Quotation <ArrowRight /></button>
    </form>
  );
}

function moveCarousel(list: HTMLDivElement | null, direction: number) {
  const child = list?.firstElementChild;
  if (!list || !child) return;
  const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
  const max = list.scrollWidth - list.clientWidth;
  const target = list.scrollLeft + direction * (child.getBoundingClientRect().width + gap);
  const left = direction < 0 && list.scrollLeft < 2 ? max : direction > 0 && list.scrollLeft >= max - 2 ? 0 : target;
  const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
  list.scrollTo({ left, behavior });
}

export function Carousel({ label, children }: { label: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const interacted = useRef(false);
  const trackId = useId();
  const [position, setPosition] = useState("");


  function move(direction: number) {
    interacted.current = true;
    moveCarousel(track.current, direction);
  }

  function updatePosition() {
    const list = track.current;
    if (!list || !interacted.current) return;
    const bounds = list.getBoundingClientRect();
    const seen = Array.from(list.children).reduce<number[]>((indices, child, index) => {
      const item = child.getBoundingClientRect();
      const visible = Math.min(item.right, bounds.right) - Math.max(item.left, bounds.left);
      if (visible >= item.width * 0.9) indices.push(index + 1);
      return indices;
    }, []);
    if (seen.length) setPosition(`${seen.length === 1 ? `Item ${seen[0]}` : `Items ${seen[0]} to ${seen.at(-1)}`} of ${list.children.length}`);
  }
  return (
    <div className="carousel" role="group" aria-label={label}>
      <button type="button" className="carousel-button" aria-controls={trackId} aria-label={`Previous ${label.toLowerCase()} item`} onClick={() => move(-1)}><ChevronLeft /></button>
      <div id={trackId} className="carousel-track" ref={track} onScroll={updatePosition} onPointerDown={() => { interacted.current = true; }} onWheel={() => { interacted.current = true; }}>{children}</div>
      <button type="button" className="carousel-button" aria-controls={trackId} aria-label={`Next ${label.toLowerCase()} item`} onClick={() => move(1)}><ChevronRight /></button>
      <span className="sr-only" role="status">{position}</span>
    </div>
  );
}

function FieldError({ name, errors, formId }: { name: EnquiryField; errors: EnquiryErrors; formId: string }) {
  return errors[name]?.[0] ? <span className="field-error" id={`${formId}-${name}-error`}>{errors[name][0]}</span> : null;
}

const subscribeToHydration = () => () => {};

export function ContactForm({ initialService = "", siteKey }: { initialService?: string; siteKey?: string }) {
  const hydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const localSelection = useState({ service: initialService, location: "" });
  const sharedSelection = useContext(QuotationSelectionContext);
  const [{ service, location }, setSelection] = sharedSelection ?? localSelection;
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [notice, setNotice] = useState<{ message: string; success: boolean } | null>(null);
  const [pending, setPending] = useState(false);
  const [token, setToken] = useState("");
  const [verificationCycle, setVerificationCycle] = useState(0);
  const submitting = useRef(false);
  const sentPayload = useRef<{ payload: string; id: string } | null>(null);
  const formId = initialService ? `quotation-${initialService}` : "quotation";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!siteKey || submitting.current) return;
    if (!token) {
      setNotice({ message: "Complete the verification before sending your enquiry.", success: false });
      return;
    }
    const form = event.currentTarget;
    setNotice(null);
    const fields = new FormData(form);
    const data = enquirySchema.safeParse(Object.fromEntries(fields));
    if (!data.success) {
      const fieldErrors = data.error.flatten().fieldErrors;
      setErrors(fieldErrors);
      const first = Object.keys(fieldErrors)[0];
      if (first) requestAnimationFrame(() => (form.elements.namedItem(first) as HTMLElement | null)?.focus());
      return;
    }
    setErrors({});
    submitting.current = true;
    setPending(true);
    try {
      const payload = JSON.stringify(data.data);
      if (sentPayload.current?.payload !== payload) sentPayload.current = { payload, id: crypto.randomUUID() };
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(19_000),
        body: JSON.stringify({ enquiry: data.data, website: fields.get("website"), token, requestId: sentPayload.current.id }),
      });
      const result = await response.json().catch(() => null);
      const message = response.status === 429 ? "Too many attempts. Please wait a minute and try again."
        : typeof result?.message === "string" ? result.message : "We couldn’t confirm submission. Please retry.";
      const accepted = response.ok && typeof result?.message === "string";
      setNotice({ message, success: accepted });
      if (result?.errors) setErrors(result.errors);
      if (accepted) {
        sentPayload.current = null;
        form.reset();
        setSelection({ service: initialService, location: "" });
      }
    } catch {
      setNotice({ message: "We couldn’t confirm submission. Please retry when your connection is stable.", success: false });
    } finally {
      submitting.current = false;
      setPending(false);
      setToken("");
      setVerificationCycle((cycle) => cycle + 1);
    }
  }

  function attributes(name: EnquiryField) {
    const descriptions = [errors[name] && `${formId}-${name}-error`, name === "message" && `${formId}-message-note`].filter(Boolean).join(" ");
    return { name, "aria-invalid": Boolean(errors[name]), "aria-describedby": descriptions || undefined };
  }

  return (
    <form className="quotation" id={formId} aria-labelledby={`${formId}-title`} method="post" action="/api/enquiries" onSubmit={submit} noValidate>
      <h2 id={`${formId}-title`}>Request a quotation</h2>
      <noscript><p>Enable JavaScript to send an enquiry online, or <Link href="/#contact">see our contact section</Link>.</p></noscript>
      <fieldset className="form-fields" disabled={!hydrated || pending}>
        <label>Full name <b aria-hidden="true">*</b><input {...attributes("fullName")} placeholder="Enter your full name" autoComplete="name" maxLength={100} required /><FieldError name="fullName" errors={errors} formId={formId} /></label>
        <label>Phone number <b aria-hidden="true">*</b><input {...attributes("phone")} type="tel" placeholder="e.g. 077 123 4567" autoComplete="tel" maxLength={30} required /><FieldError name="phone" errors={errors} formId={formId} /></label>
        <label>Email (optional)<input {...attributes("email")} type="email" placeholder="Enter your email" autoComplete="email" maxLength={254} /><FieldError name="email" errors={errors} formId={formId} /></label>
        <label>Service needed <b aria-hidden="true">*</b><select {...attributes("service")} value={service} onChange={(event) => setSelection({ service: event.target.value, location })} required><option value="">Select a service</option>{services.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}</select><FieldError name="service" errors={errors} formId={formId} /></label>
        <label className="wide-field">Site location <b aria-hidden="true">*</b><input {...attributes("location")} value={location} onChange={(event) => setSelection({ service, location: event.target.value })} placeholder="Enter site location (e.g. city / area)" maxLength={160} required /><FieldError name="location" errors={errors} formId={formId} /></label>
        <label className="wide-field">
          <span className="field-caption">Your requirements <b aria-hidden="true">*</b></span>
          <textarea {...attributes("message")} placeholder="Briefly describe your security requirements" rows={3} maxLength={2000} required />
          <span className="field-hint" id={`${formId}-message-note`}>Please leave out confidential or sensitive details.</span>
          <FieldError name="message" errors={errors} formId={formId} />
        </label>
      </fieldset>
      <div className="trap" aria-hidden="true"><label>Leave this field empty<input name="website" autoComplete="off" tabIndex={-1} /></label></div>
      {hydrated && siteKey && <EnquiryVerification key={verificationCycle} siteKey={siteKey} onToken={setToken} />}
      {hydrated && siteKey && !token && (
        <p className="form-note" id={`${formId}-verification-note`}>Complete the security verification to enable Send enquiry.</p>
      )}
      <button
        className="button send"
        type="submit"
        disabled={!siteKey || !hydrated || !token || pending}
        aria-describedby={hydrated && siteKey && !token ? `${formId}-verification-note` : undefined}
      >
        {pending ? "Sending…" : "Send enquiry"} <ArrowRight aria-hidden="true" />
      </button>
      <div role="status" aria-atomic="true">{notice && <p className={notice.success ? "form-notice success" : "form-notice"}>{notice.message}</p>}</div>
      <p className="form-note">Read how we handle your enquiry in our <Link href="/privacy">privacy information</Link>.</p>
    </form>
  );
}

export function WhatsApp({ number }: { number?: string }) {
  const digits = number?.replace(/\D/g, "");
  const icon = <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.89 9.89 0 0 0-8.6 14.77L2 22l5.37-1.4A9.91 9.91 0 1 0 12.04 2Zm0 18.15a8.18 8.18 0 0 1-4.17-1.14l-.3-.18-3.19.83.85-3.11-.2-.32a8.23 8.23 0 1 1 7 3.92Zm4.51-6.14c-.25-.12-1.48-.73-1.71-.81-.23-.09-.39-.13-.56.12-.16.25-.64.81-.79.98-.15.16-.29.18-.54.06-.25-.13-1.05-.39-2.01-1.24-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.38-.43.12-.15.16-.26.24-.42.09-.17.05-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.49-.4-.42-.56-.43h-.47c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.08s.89 2.42 1.01 2.58c.13.17 1.76 2.7 4.26 3.78.6.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.48-.61 1.69-1.19.2-.58.2-1.08.14-1.19-.06-.1-.23-.16-.48-.29Z"/></svg>;
  if (digits) return <a className="whatsapp" href={`https://wa.me/${digits}`} target="_blank" rel="noreferrer" aria-label="Message Info Lanka on WhatsApp">{icon}</a>;
  return null;
}
