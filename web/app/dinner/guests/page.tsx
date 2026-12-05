"use client";

import { useState } from "react";
import { dinnerRequest } from "../api";
import "../dinner.css";

type Guest = { name: string; answer: "yes" | "no"; plusOne: boolean; bringDish: "yes" | "no" | null };

export default function DinnerGuests() {
  const [password, setPassword] = useState("");
  const [guests, setGuests] = useState<Guest[] | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadGuests(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await dinnerRequest("/guests", {
        headers: { Authorization: `Bearer ${password}` },
        cache: "no-store",
      });
      if (response.status === 401) {
        setGuests(null);
        setError("Incorrect host password.");
        return;
      }
      if (!response.ok) throw new Error("Could not load guest list.");
      setGuests(await response.json());
    } catch {
      setError("Couldn’t load the guest list. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main id="main" className="dinner-page">
      <div className="dinner-shell dinner-form-wrap">
        <h1>Guest list</h1>
        <form onSubmit={loadGuests}>
          {guests === null && (
            <>
              <label className="dinner-label" htmlFor="host-password">Host password</label>
              <input className="dinner-input" id="host-password" type="password"
                value={password} onChange={(event) => setPassword(event.target.value)} required />
            </>
          )}
          <button className="dinner-button" type="submit" disabled={loading}>
            {loading ? "Loading…" : guests === null ? "Open guest list" : "Refresh"}
          </button>
        </form>
        {error && <p role="alert">{error}</p>}
        {guests && (
          <div className="dinner-choices dinner-guest-list" aria-live="polite">
            {(["yes", "no"] as const).map((answer) => {
              const group = guests.filter((guest) => guest.answer === answer);
              const plusOnes = group.filter((guest) => guest.plusOne).length;
              return (
                <div key={answer}>
                  <h2>{answer === "yes" ? "Coming" : "Can’t make it"} ({group.length})</h2>
                  {answer === "yes" && <p>{group.length + plusOnes} seats total</p>}
                  <ul>
                    {group.map((guest, index) => (
                      <li key={index}>
                        {guest.name}{guest.plusOne && " +1"}
                        {answer === "yes" && ` — Dish: ${guest.bringDish === "yes" ? "Yes" : guest.bringDish === "no" ? "No" : "No answer"}`}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
