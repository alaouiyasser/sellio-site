import Icon from './Icon';

/** SELLIO wordmark with the yellow outlined gear above the I. */
export default function Logo({ light = false, size = 26 }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`} style={{ fontSize: size }} aria-label="Sellio">
      SELL
      <span className="logo__i">
        I
        <Icon name="settings" size={Math.round(size * 0.62)} stroke={2.6} className="logo__gear" />
      </span>
      O
    </span>
  );
}
