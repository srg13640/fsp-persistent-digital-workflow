export function GovernanceGateCard() {
  return (
    <section className="paper-panel p-5">
      <div className="eyebrow">Governance Gate</div>
      <h3 className="mt-2 font-display text-xl tracking-tight text-slate-950">
        Digital readiness is a visible decision point, not an implicit assumption
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        The governance layer decides whether the workflow is ready to execute as a governed digital
        system. Failure returns the event to redesign; success authorizes execution on the persistent
        workflow.
      </p>

      <div className="mt-5 rounded-[28px] border border-slate-300 bg-slate-50 p-5">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[26px] border-2 border-slate-900 bg-white text-center text-xs font-semibold tracking-[0.16em] uppercase text-slate-900 [transform:rotate(45deg)]">
          <span className="block [transform:rotate(-45deg)]">Is digital workflow fully defined?</span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[22px] border border-red-200 bg-red-50 p-4">
            <div className="text-xs font-semibold tracking-[0.16em] uppercase text-red-700">
              No
            </div>
            <div className="mt-2 text-sm font-medium text-red-900">Return to redesign</div>
            <p className="mt-2 text-sm leading-relaxed text-red-800">
              Rework workflow definitions, tool alignment, dashboard readiness, and translation logic.
            </p>
          </div>
          <div className="rounded-[22px] border border-emerald-200 bg-emerald-50 p-4">
            <div className="text-xs font-semibold tracking-[0.16em] uppercase text-emerald-700">
              Yes
            </div>
            <div className="mt-2 text-sm font-medium text-emerald-900">Approve execution</div>
            <p className="mt-2 text-sm leading-relaxed text-emerald-800">
              Proceed with the event on the persistent workflow using approved apps, products, and governance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

