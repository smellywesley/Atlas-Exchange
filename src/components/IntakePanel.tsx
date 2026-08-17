"use client";

import { FormEvent, useEffect, useState } from "react";
import type { ExchangePlan, ExchangeProfileInput } from "@/lib/schema";

type IntakePanelProps = {
  plan: ExchangePlan;
  onSubmit: (input: ExchangeProfileInput, allowAiGuidance: boolean) => Promise<void>;
  disabled?: boolean;
};

export function IntakePanel({ plan, onSubmit, disabled = false }: IntakePanelProps) {
  const [budget, setBudget] = useState(plan.profile.monthlyBudgetSgd);
  const [months, setMonths] = useState(plan.profile.stayLengthMonths);
  const [housing, setHousing] = useState(plan.profile.housingPreference);
  const [style, setStyle] = useState(plan.profile.travelStyle);
  const [startDate, setStartDate] = useState(plan.profile.startDate);
  const [endDate, setEndDate] = useState(plan.profile.endDate);
  const [dietaryNeeds, setDietaryNeeds] = useState(plan.profile.dietaryNeeds.join(", "));
  const [plannedActivities, setPlannedActivities] = useState(plan.profile.plannedActivities.join(", "));
  const [academicYear, setAcademicYear] = useState(plan.profile.academicYear ?? "");
  const [nusModuleCodes, setNusModuleCodes] = useState(
    (plan.profile.nusModuleCodes ?? []).join(", ")
  );
  const [allowAiGuidance, setAllowAiGuidance] = useState(false);

  useEffect(() => {
    setBudget(plan.profile.monthlyBudgetSgd);
    setMonths(plan.profile.stayLengthMonths);
    setHousing(plan.profile.housingPreference);
    setStyle(plan.profile.travelStyle);
    setStartDate(plan.profile.startDate);
    setEndDate(plan.profile.endDate);
    setDietaryNeeds(plan.profile.dietaryNeeds.join(", "));
    setPlannedActivities(plan.profile.plannedActivities.join(", "));
    setAcademicYear(plan.profile.academicYear ?? "");
    setNusModuleCodes((plan.profile.nusModuleCodes ?? []).join(", "));
    setAllowAiGuidance(false);
  }, [plan]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (disabled) return;
    void onSubmit({
      partnerUniversityId: plan.profile.partnerUniversityId,
      monthlyBudgetSgd: budget,
      stayLengthMonths: months,
      housingPreference: housing,
      travelStyle: style,
      dietaryNeeds: splitList(dietaryNeeds),
      plannedActivities: splitList(plannedActivities),
      academicYear: academicYear.trim(),
      nusModuleCodes: splitList(nusModuleCodes).map((code) => code.toUpperCase()),
      startDate: startDate || undefined,
      endDate: endDate || undefined
    }, allowAiGuidance).catch((error) => {
      console.error("Plan submission failed", error);
    });
  }

  function addSuggestedModule(code: string) {
    const codes = splitList(nusModuleCodes).map((item) => item.toUpperCase());
    if (codes.includes(code) || codes.length >= 6) return;
    setNusModuleCodes([...codes, code].join(", "));
  }

  return (
    <form
      className="intake-panel"
      onSubmit={submit}
      aria-busy={disabled || undefined}
      aria-describedby={disabled ? "intake-report-lock" : undefined}
    >
      <fieldset className="intake-lock-fieldset" disabled={disabled}>
      <div>
        <span className="panel-label">Student intake</span>
        <h3>{plan.profile.destinationCity} exchange requirements</h3>
        <p>
          Update the real constraints used by the plan, packing list, and downloadable PDF.
        </p>
      </div>

      <div className="intake-field-grid">
        <label>
          Exchange start date
          <input
            type="date"
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
          />
        </label>

        <label>
          Exchange end date
          <input
            type="date"
            min={startDate || undefined}
            value={endDate}
            onChange={(event) => setEndDate(event.target.value)}
          />
        </label>
      </div>

      <label>
        Monthly budget in SGD
        <input
          type="number"
          min={800}
          max={12000}
          value={budget}
          onChange={(event) => setBudget(Number(event.target.value))}
        />
      </label>

      <label>
        Stay length in months
        <input
          type="number"
          min={1}
          max={12}
          value={months}
          onChange={(event) => setMonths(Number(event.target.value))}
        />
      </label>

      <fieldset>
        <legend>Housing preference</legend>
        <div className="segmented-control">
          {(["school", "shared", "solo", "hotel"] as const).map((option) => (
            <button
              key={option}
              type="button"
              className={housing === option ? "selected" : ""}
              aria-pressed={housing === option}
              onClick={() => setHousing(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <label>
        Dietary needs
        <input
          type="text"
          value={dietaryNeeds}
          placeholder="Halal, vegetarian, allergies"
          onChange={(event) => setDietaryNeeds(event.target.value)}
        />
      </label>

      <label>
        Planned activities
        <input
          type="text"
          value={plannedActivities}
          placeholder="Museums, hiking, football"
          onChange={(event) => setPlannedActivities(event.target.value)}
        />
      </label>

      <div className="intake-field-grid">
        <label>
          NUS academic year
          <input
            type="text"
            value={academicYear}
            placeholder="2026-2027"
            pattern="[0-9]{4}-[0-9]{4}"
            onChange={(event) => setAcademicYear(event.target.value)}
          />
        </label>

        <label>
          NUS module codes
          <input
            type="text"
            value={nusModuleCodes}
            placeholder="CS1010S, IS1108"
            onChange={(event) => setNusModuleCodes(event.target.value)}
          />
        </label>
      </div>

      {plan.academics.suggestedModuleCodes.length > 0 && (
        <div className="module-suggestions" aria-label="Approved module examples">
          <span>Approved examples for {plan.partnerUniversity.name}</span>
          <div>
            {plan.academics.suggestedModuleCodes.map((code) => (
              <button key={code} type="button" onClick={() => addSuggestedModule(code)}>
                {code}
              </button>
            ))}
          </div>
        </div>
      )}

      <fieldset>
        <legend>Travel style</legend>
        <div className="segmented-control">
          {(["budget", "balanced", "comfort"] as const).map((option) => (
            <button
              key={option}
              type="button"
              className={style === option ? "selected" : ""}
              aria-pressed={style === option}
              onClick={() => setStyle(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="qna-consent plan-ai-consent">
        <input
          type="checkbox"
          checked={allowAiGuidance}
          onChange={(event) => setAllowAiGuidance(event.target.checked)}
        />
        <span>
          Use OpenAI to rank this plan&apos;s priorities. Destination, dates, travel style, budget
          breakdown, housing options and trade-offs, packing and logistics items,
          and source snippets may be sent to OpenAI. Names and contact details are
          never requested here.
        </span>
      </label>

      <button className="button primary full-width" type="submit">
        {allowAiGuidance ? "Regenerate with AI guidance" : "Regenerate plan"}
      </button>
      </fieldset>
      {disabled && (
        <p id="intake-report-lock" role="status">
          Plan inputs are temporarily locked while Atlas updates or prepares the current report.
        </p>
      )}
    </form>
  );
}

function splitList(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}
