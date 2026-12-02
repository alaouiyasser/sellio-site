import Icon from './Icon';
import Reveal from './Reveal';

export default function Features({ t }) {
  return (
    <section className="section section--white">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title}</h2>
        </Reveal>
        <div className="bento">
          {t.items.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 100} className={`bento__card bento__card--${i}`}>
              <span className="icon-badge icon-badge--anim"><Icon name={f.icon} size={22} /></span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
