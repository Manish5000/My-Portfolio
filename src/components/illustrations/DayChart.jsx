// A made-up day: asleep, a morning run, a desk job, an evening walk.
const HOURS = [2, 1, 1, 1, 2, 8, 62, 96, 40, 18, 12, 16, 30, 22, 10, 12, 14, 26, 58, 74, 36, 18, 8, 3]
const PEAK = HOURS.indexOf(Math.max(...HOURS))

export default function DayChart() {
  return (
    <div aria-hidden="true" className="flex aspect-[16/10] flex-col justify-end bg-[#d9e5f6] p-5 text-midnight sm:p-8">
      <div className="flex flex-1 items-end gap-[3px] border-b border-midnight/40 sm:gap-1.5">
        {HOURS.map((value, hour) => (
          <span
            key={hour}
            className={`day-bar flex-1 ${hour === PEAK ? 'bg-marigold' : 'bg-[#2a549f]'}`}
            style={{ height: `${value}%`, '--i': hour }}
          />
        ))}
      </div>
      <div className="mt-3 flex justify-between text-base leading-none tabular-nums">
        <span>00</span>
        <span>06</span>
        <span>12</span>
        <span>18</span>
        <span>24</span>
      </div>
    </div>
  )
}
