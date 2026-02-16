type ThresholdInputProps = {
  value: number;
  onChange: (value: number) => void;
};

export function ThresholdInput({ value, onChange }: ThresholdInputProps) {
  return (
    <label className="flex flex-col gap-1 text-sm text-zinc-700">
      <span className="font-medium">Minimum monthly sales</span>
      <div className="flex items-center gap-2">
        <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs text-zinc-500">
          $
        </span>
        <input
          type="number"
          min={0}
          className="w-32 rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={Number.isNaN(value) ? "" : value}
          onChange={(event) => {
            const next = Number(event.target.value);
            onChange(Number.isNaN(next) ? 0 : next);
          }}
        />
      </div>
    </label>
  );
}

