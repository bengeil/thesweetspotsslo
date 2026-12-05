"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { googleRsvpUrl, saveDinnerRsvp } from "./api";
import "./dinner.css";

type Answer = "yes" | "no";
const responseKey = googleRsvpUrl ? "sweet-spots-google-rsvp" : "sweet-spots-dinner-response";

function InvitationWords() {
  return (
    <>
      <span className="dinner-title-line dinner-title-opening">YOU&apos;RE INVITED 🫵</span>
      <span className="dinner-title-line dinner-title-opening">TO THE...</span>
      <span className="dinner-title-line dinner-title-accent">SWEET SPOTS</span>
      <span className="dinner-title-line dinner-title-accent">&amp;</span>
      <span className="dinner-title-line dinner-title-accent">FRIENDS</span>
      <span className="dinner-title-line">DINNER 🍲</span>
    </>
  );
}

export default function DinnerInvitation() {
  const [step, setStep] = useState<"invite" | "rsvp" | "finish">("invite");
  const [answer, setAnswer] = useState<Answer | "">("");
  const [plusOne, setPlusOne] = useState<Answer | "">("");
  const [bringDish, setBringDish] = useState<Answer | "">("");
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [hasNavigated, setHasNavigated] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const responseId = useRef("");
  const navigated = useRef(false);

  useEffect(() => {
    if (navigated.current) heading.current?.focus();
  }, [step]);

  function goTo(next: typeof step) {
    navigated.current = true;
    setHasNavigated(true);
    setError("");
    setStep(next);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!answer || saving) return;
    if (!name.trim()) {
      setError("Enter your name.");
      return;
    }

    setSaving(true);
    setError("");
    try {
      // Reuse the same ID for edits and retries, including after a reload.
      if (!responseId.current) {
        responseId.current = localStorage.getItem(responseKey) || crypto.randomUUID();
        localStorage.setItem(responseKey, responseId.current);
      }
      await saveDinnerRsvp({
        id: responseId.current,
        name: name.trim(),
        answer,
        plusOne: answer === "yes" && plusOne === "yes",
        bringDish: answer === "yes" ? bringDish : null,
      });
      if (googleRsvpUrl) localStorage.removeItem(responseKey);
      goTo("finish");
    } catch {
      setError("Couldn’t save your RSVP. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main id="main" className="dinner-page">
      <div className="dinner-shell dinner-screen" key={step}>
        {step === "invite" && (
          <>
          {!hasNavigated && <div className="dinner-opening" aria-hidden="true">
            <div className="dinner-opening-words"><InvitationWords /></div>
          </div>}
          <div className={`dinner-layout ${hasNavigated ? "" : "dinner-invitation-layout"}`}>
            <div className="dinner-copy dinner-invitation-copy">
              <h1 className="dinner-invitation-title" ref={heading} tabIndex={-1}>
                <InvitationWords />
              </h1>
              <div className="dinner-details">
                <p>Thursday, December 17, 2026<br /><strong>7:00 PM</strong></p>
                <p>1704 Oceanaire Dr.</p>
              </div>
              <button className="dinner-button" onClick={() => goTo("rsvp")}>RSVP</button>
            </div>
            <div className="dinner-photo dinner-cutout">
              <Image src="/dinner-cutout.png" alt="Ryan in a hamburger costume with a friend"
                fill preload sizes="(max-width: 760px) 100vw, 45vw" />
            </div>
          </div>
          </>
        )}
        {step === "rsvp" && (
          <div className="dinner-form-wrap">
            <h1 ref={heading} tabIndex={-1}>RSVP</h1>
            <form onSubmit={submit}>
              <fieldset disabled={saving}>
                <legend>Will you join us?</legend>
                <div className="dinner-choices">
                  <label className={answer === "yes" ? "selected" : ""}>
                    <input type="radio" name="attendance" required checked={answer === "yes"}
                      onChange={() => setAnswer("yes")} /> Yes
                  </label>
                  <label className={answer === "no" ? "selected" : ""}>
                    <input type="radio" name="attendance" checked={answer === "no"}
                      onChange={() => setAnswer("no")} /> No
                  </label>
                </div>
              </fieldset>
              {answer === "yes" && (
                <fieldset disabled={saving}>
                  <legend>Will you be bringing a plus one?</legend>
                  <div className="dinner-choices">
                    <label className={plusOne === "yes" ? "selected" : ""}>
                      <input type="radio" name="plus-one" required checked={plusOne === "yes"}
                        onChange={() => setPlusOne("yes")} /> Yes
                    </label>
                    <label className={plusOne === "no" ? "selected" : ""}>
                      <input type="radio" name="plus-one" checked={plusOne === "no"}
                        onChange={() => setPlusOne("no")} /> No
                    </label>
                  </div>
                </fieldset>
              )}
              {answer === "yes" && (
                <fieldset disabled={saving}>
                  <legend>Can you bring a dish?</legend>
                  <div className="dinner-choices">
                    <label className={bringDish === "yes" ? "selected" : ""}>
                      <input type="radio" name="bring-dish" required checked={bringDish === "yes"}
                        onChange={() => setBringDish("yes")} /> Yes
                    </label>
                    <label className={bringDish === "no" ? "selected" : ""}>
                      <input type="radio" name="bring-dish" checked={bringDish === "no"}
                        onChange={() => setBringDish("no")} /> No
                    </label>
                  </div>
                </fieldset>
              )}
              <label className="dinner-label" htmlFor="dinner-name">Your name</label>
              <input id="dinner-name" className="dinner-input" value={name}
                onChange={(event) => setName(event.target.value)} required
                autoComplete="name" maxLength={100} disabled={saving} />
              {error && <p role="alert">{error}</p>}
              <button className="dinner-button" type="submit" disabled={saving}>
                {saving ? "Saving…" : "Submit RSVP"}
              </button>
              <button className="dinner-back" type="button" disabled={saving}
                onClick={() => goTo("invite")}>← Back</button>
            </form>
          </div>
        )}
        {step === "finish" && (
          <div className="dinner-layout">
            <div className="dinner-copy">
              <h1 ref={heading} tabIndex={-1}>
                {answer === "yes" ? "We're so glad you could join us!" : "Aw man, you will be dearly missed :("}
              </h1>
              {!googleRsvpUrl && <button className="dinner-back" onClick={() => goTo("rsvp")}>Edit RSVP</button>}
            </div>
            <div className="dinner-photo">
              <Image
                src={answer === "yes" ? "/dinner-computer.jpg" : "/dinner-missed.jpg"}
                alt={answer === "yes" ? "Three friends looking at a laptop" : "Two friends making sad faces and giving a thumbs down"}
                fill sizes="(max-width: 760px) 100vw, 45vw" />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
