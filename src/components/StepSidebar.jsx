import React from "react";

function StepButton({ active, icon: Icon, title, subtitle, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 border-b border-zinc-200 px-4 py-4 text-left transition ${
        active ? "bg-zinc-100" : "bg-white hover:bg-zinc-50"
      }`}
    >
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border ${
          active ? "border-yellow-500 bg-yellow-50" : "border-zinc-300 bg-white"
        }`}
      >
        {Icon ? <Icon className={`h-5 w-5 ${active ? "text-yellow-600" : "text-zinc-700"}`} /> : null}
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-[0.18em] text-zinc-400">Korak</div>
        <div className="text-base font-semibold text-zinc-900">{title}</div>
        {subtitle ? <div className="text-xs text-zinc-500">{subtitle}</div> : null}
      </div>
    </button>
  );
}

export default function StepSidebar({ steps, activeStep, setActiveStep, cartItems }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
      <div className="border-b border-zinc-200 px-4 py-3">
        <div className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-500">Koraci</div>
      </div>

      <div>
        {steps.map((step) => (
          <StepButton
            key={step.id}
            active={activeStep === step.id}
            icon={step.icon}
            title={step.title}
            subtitle={step.subtitle}
            onClick={() => setActiveStep(step.id)}
          />
        ))}
      </div>

      <div className="border-t border-zinc-200 px-4 py-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-zinc-500">Košarica</span>
          <span className="font-semibold text-zinc-900">{cartItems.length}</span>
        </div>
      </div>
    </div>
  );
}
