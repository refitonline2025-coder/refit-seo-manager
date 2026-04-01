'use client';

interface Props {
  months: string[];
  currentMonth: string;
  onSelect: (month: string) => void;
  onAddMonth: () => void;
}

export default function MonthSelector({
  months,
  currentMonth,
  onSelect,
  onAddMonth,
}: Props) {
  const formatMonth = (m: string) => {
    const [y, mo] = m.split('-');
    return `${y}年${parseInt(mo)}月`;
  };

  return (
    <div className="flex items-center gap-2">
      {months.map((m) => (
        <button
          key={m}
          onClick={() => onSelect(m)}
          className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
            currentMonth === m
              ? 'border-[#4a9eff] text-[#4a9eff] bg-[#4a9eff]/10'
              : 'border-[#1e1e1e] text-neutral-400 hover:text-white'
          }`}
        >
          {formatMonth(m)}
        </button>
      ))}
      <button
        onClick={onAddMonth}
        className="px-3 py-1.5 text-sm rounded-lg border border-dashed border-[#2a2a2a] text-neutral-500 hover:text-white hover:border-[#4a9eff] transition-colors"
      >
        + 月を追加
      </button>
    </div>
  );
}
