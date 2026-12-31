import type { ReactNode } from 'react';

interface DetailsProps {
  id: string;
  /** Always visible. Clicking anywhere on it opens the bullets. */
  children: ReactNode;
  bullets: string[];
  /** Starts open. */
  open?: boolean;
  /** Stays at the bottom of the card, open or closed. */
  footer?: ReactNode;
}

/** A card that shows the short version and opens for the rest. */
const Details = ({ id, children, bullets, open, footer }: DetailsProps) => {
  return (
    <div className="card">
      <details id={id} open={open}>
        <summary>
          {children}
          <span className="card-toggle">Details</span>
        </summary>
        <ul className="bullets pb-5 pl-10 pr-5">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </details>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
};

export default Details;
