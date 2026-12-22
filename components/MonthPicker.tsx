'use client';

/** 'YYYY-MM' を delta ヶ月ずらす */
function shiftMonth(month: string, delta: number): string {
  const y = Number(month.slice(0, 4));
  const m = Number(month.slice(5, 7));
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

const navBtn =
  'shrink-0 inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 sm:px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 active:scale-95 transition';

const selectCls =
  'rounded-xl border border-slate-200 bg-slate-50 pl-3 pr-8 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer appearance-none bg-no-repeat bg-[length:14px] bg-[right_0.6rem_center]';

// プルダウンの矢印(appearance-none で消えるため自前で描く)
const chevron =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23334155' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")";

export default function MonthPicker({ month, onChange }: { month: string; onChange: (month: string) => void }) {
  const year = Number(month.slice(0, 4));
  const mon = Number(month.slice(5, 7));

  // 今年の前後数年を選べるようにし、選択中の年が範囲外でも必ず含める
  const thisYear = new Date().getFullYear();
  const from = Math.min(thisYear - 3, year);
  const to = Math.max(thisYear + 2, year);
  const years = Array.from({ length: to - from + 1 }, (_, i) => from + i);

  const set = (y: number, m: number) => onChange(`${y}-${String(m).padStart(2, '0')}`);

  return (
    <div className="card flex items-center justify-between gap-2">
      <button type="button" className={navBtn} onClick={() => onChange(shiftMonth(month, -1))} aria-label="前月へ">
        <span aria-hidden>‹</span>
        前月
      </button>

      <div className="flex items-center gap-2 min-w-0">
        <span className="hidden sm:inline font-bold text-sm text-slate-700 mr-1">対象月</span>
        <select
          aria-label="対象年"
          className={selectCls}
          style={{ backgroundImage: chevron }}
          value={year}
          onChange={(e) => set(Number(e.target.value), mon)}
        >
          {years.map((y) => (
            <option key={y} value={y}>
              {y}年
            </option>
          ))}
        </select>
        <select
          aria-label="対象月"
          className={selectCls}
          style={{ backgroundImage: chevron }}
          value={mon}
          onChange={(e) => set(year, Number(e.target.value))}
        >
          {MONTHS.map((m) => (
            <option key={m} value={m}>
              {m}月
            </option>
          ))}
        </select>
      </div>

      <button type="button" className={navBtn} onClick={() => onChange(shiftMonth(month, 1))} aria-label="次月へ">
        次月
        <span aria-hidden>›</span>
      </button>
    </div>
  );
}
