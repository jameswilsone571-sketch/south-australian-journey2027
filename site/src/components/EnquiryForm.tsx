"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Lock, ArrowRight } from "lucide-react";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  travelDate: string;
  travellers: string;
  travelStyle: string;
  questions: string;
  message: string;
}

const EMPTY: FormState = {
  fullName: "",
  email: "",
  phone: "",
  travelDate: "",
  travellers: "2",
  travelStyle: "Couple",
  questions: "",
  message: "",
};

export default function EnquiryForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) e.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "Please enter a valid email address.";
    if (form.phone.trim() && !/^[+\d\s()\-]{6,20}$/.test(form.phone.trim())) e.phone = "Please enter a valid contact number, or leave this blank.";
    const count = Number(form.travellers);
    if (!Number.isInteger(count) || count < 1 || count > 20) e.travellers = "Please enter between 1 and 20 travellers.";
    if (!form.travelStyle) e.travelStyle = "Please select how you will be travelling.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) {
      const first = Object.keys(errors)[0];
      document.getElementById(`enquiry-${first || "fullName"}`)?.focus();
      return;
    }
    setSubmitted(true);
  };

  const fieldClass = (key: keyof FormState) =>
    `mt-2 w-full border bg-white px-4 py-3.5 min-h-[54px] text-[16px] text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-2 focus:ring-gold/60 transition-colors ${
      errors[key] ? "border-red-600" : "border-sandstone focus:border-forest"
    }`;

  if (submitted) {
    return (
      <div className="bg-white shadow-card p-8 md:p-12 border-t-4 border-gold" role="status" aria-live="polite">
        <CheckCircle2 className="w-12 h-12 text-forest" aria-hidden="true" />
        <h2 className="mt-5 font-display text-[30px] md:text-[36px] text-forest">Thank you, {form.fullName.trim().split(" ")[0]}.</h2>
        <p className="mt-4 text-[17px] leading-[1.8] text-charcoal/85">
          Your enquiry details have been checked successfully. This website is a concept demonstration, so no message has been
          transmitted or stored yet. When the enquiry system is connected for launch, your information will be used only to respond
          to your questions about the journey.
        </p>
        <button
          type="button"
          onClick={() => { setForm(EMPTY); setSubmitted(false); }}
          className="btn-outline-forest mt-8"
        >
          Prepare Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="bg-white shadow-card p-7 md:p-10 lg:p-12 border-t-4 border-gold">
      <h2 className="font-display text-[28px] md:text-[34px] text-forest">Register Your Interest</h2>
      <p className="mt-2 text-[15px] text-charcoal/75">Fields marked * are required. All fields are optional unless indicated.</p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
        <div>
          <label htmlFor="enquiry-fullName" className="block font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-forest">
            Full Name *
          </label>
          <input id="enquiry-fullName" type="text" autoComplete="name" value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)} aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "err-fullName" : undefined}
            placeholder="Your full name" className={fieldClass("fullName")} />
          {errors.fullName && <p id="err-fullName" className="mt-1.5 text-[13px] text-red-700">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-forest">
            Email Address *
          </label>
          <input id="enquiry-email" type="email" autoComplete="email" value={form.email}
            onChange={(e) => update("email", e.target.value)} aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "err-email" : undefined}
            placeholder="you@example.com" className={fieldClass("email")} />
          {errors.email && <p id="err-email" className="mt-1.5 text-[13px] text-red-700">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="block font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-forest">
            Contact Number
          </label>
          <input id="enquiry-phone" type="tel" autoComplete="tel" value={form.phone}
            onChange={(e) => update("phone", e.target.value)} aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "err-phone" : undefined}
            placeholder="Phone number" className={fieldClass("phone")} />
          {errors.phone && <p id="err-phone" className="mt-1.5 text-[13px] text-red-700">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-travelDate" className="block font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-forest">
            Preferred Travel Date
          </label>
          <input id="enquiry-travelDate" type="date" value={form.travelDate}
            onChange={(e) => update("travelDate", e.target.value)} className={fieldClass("travelDate")} />
        </div>

        <div>
          <label htmlFor="enquiry-travellers" className="block font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-forest">
            Number of Travellers
          </label>
          <input id="enquiry-travellers" type="number" min="1" max="20" value={form.travellers}
            onChange={(e) => update("travellers", e.target.value)} aria-invalid={!!errors.travellers}
            aria-describedby={errors.travellers ? "err-travellers" : undefined}
            className={fieldClass("travellers")} />
          {errors.travellers && <p id="err-travellers" className="mt-1.5 text-[13px] text-red-700">{errors.travellers}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-travelStyle" className="block font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-forest">
            Travelling As
          </label>
          <select id="enquiry-travelStyle" value={form.travelStyle}
            onChange={(e) => update("travelStyle", e.target.value)} aria-invalid={!!errors.travelStyle}
            className={fieldClass("travelStyle")}>
            <option value="Couple">Couple</option>
            <option value="Individual">Individual</option>
            <option value="Group">Group</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="enquiry-questions" className="block font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-forest">
            Questions or Special Requirements
          </label>
          <textarea id="enquiry-questions" rows={4} value={form.questions}
            onChange={(e) => update("questions", e.target.value)}
            placeholder="Departure dates, accessibility questions, dietary requirements or anything you would like to know"
            className={`${fieldClass("questions")} min-h-[120px] resize-y`} />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="enquiry-message" className="block font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-forest">
            Additional Message
          </label>
          <textarea id="enquiry-message" rows={4} value={form.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder="Tell us a little about the journey you are looking for"
            className={`${fieldClass("message")} min-h-[120px] resize-y`} />
        </div>
      </div>

      <div className="mt-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <p className="flex items-start gap-2 text-[13px] leading-relaxed text-charcoal/65 max-w-md">
          <Lock className="w-4 h-4 text-forest shrink-0 mt-1" aria-hidden="true" />
          Privacy-conscious demonstration form: nothing is transmitted or stored. Details will only be used to respond to your enquiry once live booking and email integrations are connected.
        </p>
        <button type="submit" className="btn-gold shrink-0">
          Enquire About the Journey <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
