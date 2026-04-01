export function GovernanceGateCard() {
  return (
    <section className="paper-panel p-5">
      <div className="eyebrow">Governance Gate</div>
      <h3 className="mt-2 font-display text-xl tracking-tight text-slate-950">
        Digital readiness stays explicit
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        The workflow either returns to redesign or is approved for execution. This gate keeps the
        architecture governed instead of assumed.
      </p>

      <div className="mt-4 rounded-[24px] border border-slate-300 bg-slate-50 p-4">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[22px] border-2 border-slate-900 bg-white text-center text-[10px] font-semibold tracking-[0.16em] uppercase text-slate-900 [transform:rotate(45deg)]">
          <span className="block [transform:rotate(-45deg)]">Is digital workflow fully defined?</span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[18px] border border-red-200 bg-red-50 p-3.5">
            <div className="text-xs font-semibold tracking-[0.16em] uppercase text-red-700">
              No
            </div>
            <div className="mt-1 text-sm font-medium text-red-900">Return to redesign</div>
            <p className="mt-1 text-sm leading-relaxed text-red-800">
              Rework workflow, tool alignment, dashboards, and translation logic.
            </p>
          </div>
          <div className="rounded-[18px] border border-emerald-200 bg-emerald-50 p-3.5">
            <div className="text-xs font-semibold tracking-[0.16em] uppercase text-emerald-700">
              Yes
            </div>
            <div className="mt-1 text-sm font-medium text-emerald-900">Approve execution</div>
            <p className="mt-1 text-sm leading-relaxed text-emerald-800">
              Proceed on the approved persistent workflow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
