export const QuantityStepper = ({ value, onChange }: { value: number, onChange: (v: number) => void; }) => (
  <div className="flex items-center ">
    <button
      type="button"
      aria-label="Decrease quantity"
      onClick={() => onChange(Math.max(0, value - 1))}
      className={`px-2 py-1 flex items-center justify-center transition-colors border border-gray-200 rounded text-sm bg-white overflow-hidden  ${value === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-50'}`}
      disabled={value === 0}
    >
      <span className="text-lg leading-none select-none">−</span>
    </button>
    <span className="px-2 py-1 font-bold min-w-[2rem] text-center select-none text-gray-900">{value}</span>
    <button
      type="button"
      aria-label="Increase quantity"
      onClick={() => onChange(value + 1)}
      className="px-2 py-1 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors border border-gray-200 rounded text-sm bg-white overflow-hidden"
    >
      <span className="text-lg leading-none select-none">+</span>
    </button>
  </div>
);