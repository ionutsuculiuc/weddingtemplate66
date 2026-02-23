"use client";

import { useState } from "react";
import { OrnamentDivider, OrnamentSmall, SectionWrapper } from "./Ornament";

type Attendance = null | "da" | "nu";

export default function RsvpForm() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<Attendance>(null);
  const [guests, setGuests] = useState("1");
  const [menuNormal, setMenuNormal] = useState(0);
  const [menuVegan, setMenuVegan] = useState(0);
  const [message, setMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; attendance?: string }>(
    {}
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newErrors: { name?: string; attendance?: string } = {};
    if (!name.trim()) newErrors.name = "Vă rugăm introduceți numele";
    if (!attendance) newErrors.attendance = "Vă rugăm selectați o opțiune";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    if (attendance === "da") {
      setToastMessage("Mulțumim pentru confirmare! Abia așteptăm să vă vedem!");
    } else {
      setToastMessage("Mulțumim că ne-ați anunțat. Ne veți lipsi!");
    }

    setShowToast(true);
    setName("");
    setAttendance(null);
    setGuests("1");
    setMenuNormal(0);
    setMenuVegan(0);
    setMessage("");
    setTimeout(() => setShowToast(false), 3000);
  }

  const guestCount = parseInt(guests);

  // Sync menu counts when guest count changes
  function handleGuestsChange(val: string) {
    const n = parseInt(val);
    setGuests(val);
    // Reset menu counts if they exceed new total
    if (menuNormal + menuVegan > n) {
      setMenuNormal(n);
      setMenuVegan(0);
    }
  }

  function handleMenuNormalChange(val: number) {
    const clamped = Math.max(0, Math.min(val, guestCount));
    setMenuNormal(clamped);
    setMenuVegan(guestCount - clamped);
  }

  function handleMenuVeganChange(val: number) {
    const clamped = Math.max(0, Math.min(val, guestCount));
    setMenuVegan(clamped);
    setMenuNormal(guestCount - clamped);
  }

  return (
    <SectionWrapper id="confirmare">
      <p className="engraved mb-1 text-center text-xs sm:text-sm">
        Vă așteptăm
      </p>
      <h2 className="text-center font-heading text-3xl font-bold sm:text-4xl gold-text">
        Confirmare Prezență
      </h2>

      <OrnamentDivider />

      <p className="mx-auto mb-10 max-w-md text-center text-brown/60">
        Vă rugăm să confirmați prezența până la data de{" "}
        <span className="font-heading text-gold">1 August 2026</span>
      </p>

      <form
        onSubmit={handleSubmit}
        className="royal-frame mx-auto max-w-lg space-y-6 px-6 py-10 sm:px-10 sm:py-12"
        noValidate
      >
        {/* Nume */}
        <div>
          <label
            htmlFor="name"
            className="engraved mb-2 block text-xs sm:text-sm"
          >
            Nume complet
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Numele și prenumele"
            className="form-input w-full rounded-sm px-4 py-3.5 font-body"
          />
          {errors.name && (
            <p className="mt-1.5 text-sm text-red-600/70">{errors.name}</p>
          )}
        </div>

        {/* Da / Nu — checkboxes */}
        <div>
          <p className="engraved mb-3 text-xs sm:text-sm">
            Veți participa?
          </p>
          <div className="space-y-3">
            <label
              className="flex cursor-pointer items-center gap-3 rounded-sm border border-gold/15 bg-cream-light/30 px-4 py-3.5 transition-all hover:border-gold/30 hover:bg-cream-light/50"
              onClick={() => {
                setAttendance("da");
                if (errors.attendance)
                  setErrors((prev) => ({ ...prev, attendance: undefined }));
              }}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-all ${
                  attendance === "da"
                    ? "border-gold bg-gold"
                    : "border-cream-deep bg-cream-light/50"
                }`}
              >
                {attendance === "da" && (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    className="text-cream-light"
                  >
                    <path
                      d="M2 6L5 9L10 3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <span className="font-heading text-base text-brown-dark">
                Da, vom fi acolo
              </span>
            </label>

            <label
              className="flex cursor-pointer items-center gap-3 rounded-sm border border-gold/15 bg-cream-light/30 px-4 py-3.5 transition-all hover:border-gold/30 hover:bg-cream-light/50"
              onClick={() => {
                setAttendance("nu");
                if (errors.attendance)
                  setErrors((prev) => ({ ...prev, attendance: undefined }));
              }}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-all ${
                  attendance === "nu"
                    ? "border-gold bg-gold"
                    : "border-cream-deep bg-cream-light/50"
                }`}
              >
                {attendance === "nu" && (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    className="text-cream-light"
                  >
                    <path
                      d="M2 6L5 9L10 3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <span className="font-heading text-base text-brown-dark">
                Nu putem ajunge
              </span>
            </label>
          </div>
          {errors.attendance && (
            <p className="mt-1.5 text-sm text-red-600/70">
              {errors.attendance}
            </p>
          )}
        </div>

        {/* Conditional fields for "Da" */}
        {attendance === "da" && (
          <div className="slide-down space-y-6">
            {/* Nr persoane */}
            <div>
              <label
                htmlFor="guests"
                className="engraved mb-2 block text-xs sm:text-sm"
              >
                Număr persoane
              </label>
              <select
                id="guests"
                value={guests}
                onChange={(e) => handleGuestsChange(e.target.value)}
                className="form-input w-full rounded-sm px-4 py-3.5 font-body"
              >
                <option value="1">1 persoană</option>
                <option value="2">2 persoane</option>
                <option value="3">3 persoane</option>
                <option value="4">4 persoane</option>
                <option value="5">5 persoane</option>
              </select>
            </div>

            {/* Meniu */}
            <div>
              <p className="engraved mb-3 text-xs sm:text-sm">
                Preferințe meniu
              </p>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-sm border border-gold/15 bg-cream-light/30 px-4 py-3">
                  <span className="font-body text-brown-dark">
                    Meniu normal
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        handleMenuNormalChange(menuNormal - 1)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/25 text-gold transition-colors hover:bg-gold/10"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-heading text-lg text-brown-dark">
                      {menuNormal}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleMenuNormalChange(menuNormal + 1)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/25 text-gold transition-colors hover:bg-gold/10"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-sm border border-gold/15 bg-cream-light/30 px-4 py-3">
                  <span className="font-body text-brown-dark">Meniu vegan</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        handleMenuVeganChange(menuVegan - 1)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/25 text-gold transition-colors hover:bg-gold/10"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-heading text-lg text-brown-dark">
                      {menuVegan}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleMenuVeganChange(menuVegan + 1)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/25 text-gold transition-colors hover:bg-gold/10"
                    >
                      +
                    </button>
                  </div>
                </div>

                <p className="text-center text-sm text-brown-light/50">
                  Total: {menuNormal + menuVegan} din {guestCount}{" "}
                  {guestCount === 1 ? "persoană" : "persoane"}
                </p>
              </div>
            </div>

            {/* Mesaj */}
            <div>
              <label
                htmlFor="message"
                className="engraved mb-2 block text-xs sm:text-sm"
              >
                Mesaj pentru miri{" "}
                <span className="normal-case tracking-normal text-brown-light/40">
                  (opțional)
                </span>
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Scrieți un mesaj pentru miri..."
                rows={3}
                className="form-input w-full resize-none rounded-sm px-4 py-3.5 font-body"
              />
            </div>
          </div>
        )}

        {/* Message for "Nu" */}
        {attendance === "nu" && (
          <div className="slide-down">
            <div>
              <label
                htmlFor="message-nu"
                className="engraved mb-2 block text-xs sm:text-sm"
              >
                Mesaj{" "}
                <span className="normal-case tracking-normal text-brown-light/40">
                  (opțional)
                </span>
              </label>
              <textarea
                id="message-nu"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ne pare rău că nu puteți ajunge..."
                rows={3}
                className="form-input w-full resize-none rounded-sm px-4 py-3.5 font-body"
              />
            </div>
          </div>
        )}

        <OrnamentSmall />

        {/* Submit */}
        <button
          type="submit"
          className="btn-gold w-full rounded-sm px-8 py-4 font-heading text-base uppercase tracking-widest sm:text-lg"
        >
          {attendance === "nu" ? "Trimite Răspunsul" : "Confirmă Prezența"}
        </button>
      </form>

      {/* Toast */}
      {showToast && (
        <div className="toast fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-sm border border-gold/30 bg-cream px-8 py-4 shadow-[0_0_30px_rgba(184,148,63,0.12)]">
          <p className="text-center font-heading text-gold">
            {toastMessage}
          </p>
        </div>
      )}
    </SectionWrapper>
  );
}
