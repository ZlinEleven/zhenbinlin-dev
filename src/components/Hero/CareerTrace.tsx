import { useEffect, useState, type CSSProperties } from 'react';
import timeline from '../../data/timeline';
import { endOf, formatRange, startOf, toDecimalYear } from '../../lib/dates';
import type { RoleKind } from '../../types';

const legend: { kind: RoleKind; name: string }[] = [
  { kind: 'industry', name: 'Engineering roles' },
  { kind: 'degree', name: 'Degrees' },
  { kind: 'campus', name: 'Campus and teams' },
];

const domainStart = Math.min(...timeline.map((entry) => startOf(entry.start)));

/** Bars at least this wide (as a percentage of the chart) hold their own label. */
const INSIDE_LABEL_MIN_WIDTH = 30;
const INSIDE_LABEL_MIN_WIDTH_NARROW = 35;
/** On wide screens, a bar ending before this point has room for a label to its right. */
const RIGHT_LABEL_MAX_END = 79;
/** Year ticks closer than this to the "Now" label would collide with it. */
const NOW_LABEL_CLEARANCE = 5;

/**
 * The career drawn the way a distributed trace is: one bar per role on a shared
 * time axis, so overlapping work shows up as overlapping bars.
 */
const CareerTrace = () => {
  // The build date keeps prerendered HTML and first render identical; the visitor's date then takes over.
  const [now, setNow] = useState(() => toDecimalYear(new Date(__BUILD_TIME__)));
  useEffect(() => setNow(toDecimalYear(new Date())), []);

  const toPercent = (year: number) => ((year - domainStart) / (now - domainStart)) * 100;

  const years = Array.from(
    { length: Math.floor(now) - Math.ceil(domainStart) + 1 },
    (_, index) => Math.ceil(domainStart) + index,
  ).filter((year) => toPercent(year) <= 100 - NOW_LABEL_CLEARANCE);

  return (
    <div className="trace" style={{ '--rows': timeline.length } as CSSProperties}>
      <div className="trace-plot">
        {years.map((year) => {
          // Gridlines rise only as far as the staircase, leaving the space above it clear.
          const firstRow = timeline.findIndex((entry) => startOf(entry.start) <= year);
          return (
            <span
              key={year}
              className="trace-gridline"
              style={{ left: `${toPercent(year)}%`, '--from': firstRow } as CSSProperties}
              aria-hidden="true"
            />
          );
        })}
        <span className="trace-now" aria-hidden="true" />

        <ol aria-label="Career timeline, newest first">
          {timeline.map((entry) => {
            const left = toPercent(startOf(entry.start));
            const right = entry.end ? Math.min(toPercent(endOf(entry.end)), 100) : 100;
            const width = right - left;

            // Wide screens label to the right where it fits, keeping clear of the name.
            const label =
              width >= INSIDE_LABEL_MIN_WIDTH
                ? 'inside'
                : right < RIGHT_LABEL_MAX_END
                  ? 'right'
                  : 'left';
            // Narrow screens use whichever side has more room.
            const labelNarrow =
              width >= INSIDE_LABEL_MIN_WIDTH_NARROW
                ? 'inside'
                : left > 100 - right
                  ? 'left'
                  : 'right';

            return (
              <li key={entry.id} className="trace-row">
                <a
                  href={`#${entry.id}`}
                  className={`trace-span trace-span-${entry.kind}`}
                  data-ongoing={entry.end ? undefined : ''}
                  data-label={label}
                  data-label-narrow={labelNarrow}
                  style={
                    {
                      left: `${left}%`,
                      width: `${width}%`,
                      '--delay': `${Math.round(left * 9)}ms`,
                    } as CSSProperties
                  }
                >
                  <span className="trace-bar" aria-hidden="true" />
                  <span className="trace-label">
                    <strong>{entry.chartLabel}</strong>{' '}
                    <span className="trace-detail">{entry.chartDetail}</span>
                  </span>
                  <span className="trace-dates">{formatRange(entry.start, entry.end)}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="trace-axis" aria-hidden="true">
        {years.map((year) => (
          <span key={year} style={{ left: `${toPercent(year)}%` }}>
            <span className="max-sm:hidden">{year}</span>
            <span className="sm:hidden">’{String(year).slice(2)}</span>
          </span>
        ))}
        <span className="trace-axis-now">Now</span>
      </div>

      <ul className="trace-legend">
        {legend.map(({ kind, name }) => (
          <li key={kind}>
            <span className={`trace-swatch trace-swatch-${kind}`} aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CareerTrace;
