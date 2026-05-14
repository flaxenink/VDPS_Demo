import { useState } from "react";

/* ── Inline SVG Icons ── */

function PlusIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

/* ── Section 1: Quick Money Snapshot ── */

function SnapshotCard({ balance, spentThisWeek, savedThisMonth }) {
  return (
    <div className="rounded-vpds bg-visa-blue p-5 shadow-vpds-md">
      <p className="text-overline text-text-on-active/60">Current Balance</p>
      <p className="mt-1 text-display-2 text-text-on-active">${balance.toLocaleString()}</p>

      <div className="my-4 h-px bg-text-on-active/20" />

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-overline text-text-on-active/60">Spent This Week</p>
          <p className="mt-1 text-headline-3 text-visa-gold">${spentThisWeek.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-overline text-text-on-active/60">Saved This Month</p>
          <p className="mt-1 text-headline-3 text-text-on-active">${savedThisMonth.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}

/* ── Section 2: Quick Add Money ── */

function QuickAddMoney({ addAmount, setAddAmount, addCategory, setAddCategory }) {
  function handleSubmit(e) {
    e.preventDefault();
    if (!addAmount || Number(addAmount) <= 0) return;
    // Mock: just reset the form
    setAddAmount("");
  }

  return (
    <div className="rounded-vpds bg-surface-2 p-5">
      <p className="text-subtitle-1 text-text-primary">Quick Add</p>

      {/* Segmented toggle */}
      <div className="mt-3 flex rounded-vpds bg-surface-3 p-1">
        <button
          type="button"
          onClick={() => setAddCategory("income")}
          className={`vpds-focus flex-1 rounded-vpds py-2 text-button-md transition-colors ${
            addCategory === "income"
              ? "bg-messaging-positive text-text-on-active shadow-vpds-xs"
              : "text-text-subtle hover:text-text-primary"
          }`}
        >
          Income
        </button>
        <button
          type="button"
          onClick={() => setAddCategory("expense")}
          className={`vpds-focus flex-1 rounded-vpds py-2 text-button-md transition-colors ${
            addCategory === "expense"
              ? "bg-messaging-negative text-text-on-active shadow-vpds-xs"
              : "text-text-subtle hover:text-text-primary"
          }`}
        >
          Expense
        </button>
      </div>

      {/* Input row */}
      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <div className="flex flex-1 items-center rounded-vpds border-vpds border-border bg-surface-1 px-3 focus-within:border-visa-blue transition-colors h-[42px]">
          <span className="text-body-2 text-text-subtle">$</span>
          <input
            type="number"
            inputMode="decimal"
            placeholder="0.00"
            value={addAmount}
            onChange={(e) => setAddAmount(e.target.value)}
            className="vpds-focus flex-1 bg-transparent py-2.5 pl-1 text-body-2 text-text-primary outline-none placeholder:text-disabled"
          />
        </div>
        <button
          type="submit"
          className={`vpds-focus flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-vpds text-text-on-active transition-colors ${
            addCategory === "income"
              ? "bg-messaging-positive hover:bg-messaging-positive/90"
              : "bg-messaging-negative hover:bg-messaging-negative/90"
          }`}
          aria-label={`Add ${addCategory}`}
        >
          <PlusIcon />
        </button>
      </form>
    </div>
  );
}

/* ── Section 3: Savings Goals ── */

function GoalBar({ label, emoji, saved, target }) {
  const pct = Math.min(Math.round((saved / target) * 100), 100);
  const remaining = target - saved;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="text-subtitle-3 text-text-primary">
          {emoji} {label}
        </span>
        <span className="text-body-3 text-text-subtle">
          ${saved.toLocaleString()} / ${target.toLocaleString()}
        </span>
      </div>

      {/* Progress track */}
      <div className="h-2 w-full overflow-hidden rounded-pill bg-surface-3">
        <div
          className="h-full rounded-pill bg-visa-blue transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="flex items-center justify-between">
        <span className="text-label-sm text-visa-blue font-semibold">{pct}%</span>
        <span className="text-label-sm text-text-subtle">${remaining.toLocaleString()} to go</span>
      </div>
    </div>
  );
}

function SavingsGoals({ goals }) {
  return (
    <div className="rounded-vpds bg-surface-2 p-5">
      <p className="text-subtitle-1 text-text-primary">Savings Goals</p>
      <div className="mt-4 flex flex-col gap-5">
        {goals.map((g) => (
          <GoalBar key={g.label} {...g} />
        ))}
      </div>
    </div>
  );
}

/* ── Section 4: Smart Money Split ── */

function SmartMoneySplit({ splitConfig }) {
  const total = splitConfig.reduce((s, c) => s + c.amount, 0);

  return (
    <div className="rounded-vpds bg-surface-2 p-5">
      <p className="text-subtitle-1 text-text-primary">Smart Money Split</p>
      <p className="mt-1 text-body-3 text-text-subtle">How your next deposit auto-divides</p>

      {/* Stacked bar */}
      <div className="mt-4 flex h-3 w-full overflow-hidden rounded-pill">
        {splitConfig.map((item, i) => (
          <div
            key={item.label}
            className={`h-full ${item.color} ${i === 0 ? "rounded-l-pill" : ""} ${
              i === splitConfig.length - 1 ? "rounded-r-pill" : ""
            }`}
            style={{ width: `${item.pct}%` }}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-col gap-3">
        {splitConfig.map((item) => (
          <div key={item.label} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`inline-block h-2.5 w-2.5 rounded-full ${item.color}`} />
              <span className="text-body-2 text-text-primary">{item.label}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-subtitle-3 text-text-primary">${item.amount}</span>
              <span className="text-body-3 text-text-subtle">{item.pct}%</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 border-t border-border pt-3 flex items-center justify-between">
        <span className="text-body-2 text-text-subtle">Total per deposit</span>
        <span className="text-subtitle-1 text-text-primary">${total}</span>
      </div>
    </div>
  );
}

/* ── Section 5: Weekly Habit Check-In ── */

function WeeklyHabitCheckIn({ habitData }) {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const streak = habitData.filter(Boolean).length;

  return (
    <div className="rounded-vpds bg-surface-2 p-5">
      <div className="flex items-center justify-between">
        <p className="text-subtitle-1 text-text-primary">Weekly Check-In</p>
        <span className="rounded-pill bg-visa-gold/20 px-3 py-1 text-label-sm font-semibold text-visa-gold-pressed">
          {streak}-day streak 🔥
        </span>
      </div>

      <p className="mt-2 text-body-3 text-text-subtle">
        You&apos;re building strong money habits. Keep it up!
      </p>

      {/* Day dots */}
      <div className="mt-4 flex justify-between">
        {days.map((day, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5">
            <span className="text-label-sm text-text-subtle">{day}</span>
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                habitData[i]
                  ? "bg-messaging-positive text-text-on-active"
                  : "bg-surface-3 text-disabled"
              }`}
            >
              {habitData[i] ? <CheckIcon /> : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Mock Data ── */

const MOCK_BALANCE = 2847.5;
const MOCK_SPENT_THIS_WEEK = 312;
const MOCK_SAVED_THIS_MONTH = 485;

const MOCK_GOALS = [
  { label: "New Gear", emoji: "🏋️", saved: 120, target: 350 },
  { label: "Travel Fund", emoji: "✈️", saved: 640, target: 1200 },
  { label: "Life After Sports", emoji: "🎓", saved: 1800, target: 5000 },
];

const MOCK_SPLIT = [
  { label: "Spend", color: "bg-visa-blue", amount: 500, pct: 50 },
  { label: "Save", color: "bg-messaging-positive", amount: 300, pct: 30 },
  { label: "Tax", color: "bg-visa-gold", amount: 200, pct: 20 },
];

const MOCK_HABITS = [true, true, true, true, true, false, false];

/* ── Main Dashboard ── */

export default function Dashboard({ onLogout }) {
  const [addAmount, setAddAmount] = useState("");
  const [addCategory, setAddCategory] = useState("income");

  return (
    <div className="flex min-h-dvh justify-center bg-surface-2 px-4 py-6">
      <div className="w-full max-w-[375px] rounded-vpds bg-surface-1 shadow-vpds-lg p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-body-3 text-text-subtle">Welcome back,</p>
            <p className="text-headline-4 text-text-primary">Jordan</p>
          </div>
          <button
            onClick={onLogout}
            className="vpds-focus flex h-btn-sm items-center gap-1.5 rounded-vpds border-vpds border-border px-3 text-button-md text-text-subtle hover:border-visa-blue hover:text-visa-blue transition-colors"
          >
            <LogoutIcon />
            Sign out
          </button>
        </div>

        {/* Card stack */}
        <div className="flex flex-col gap-4">
          <SnapshotCard
            balance={MOCK_BALANCE}
            spentThisWeek={MOCK_SPENT_THIS_WEEK}
            savedThisMonth={MOCK_SAVED_THIS_MONTH}
          />

          <QuickAddMoney
            addAmount={addAmount}
            setAddAmount={setAddAmount}
            addCategory={addCategory}
            setAddCategory={setAddCategory}
          />

          <SavingsGoals goals={MOCK_GOALS} />

          <SmartMoneySplit splitConfig={MOCK_SPLIT} />

          <WeeklyHabitCheckIn habitData={MOCK_HABITS} />
        </div>
      </div>
    </div>
  );
}
