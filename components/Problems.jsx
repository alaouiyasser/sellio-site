'use client';
import { useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import VideoBlock from './VideoBlock';

export default function Problems({ t }) {
  const [after, setAfter] = useState(true);
  return (
    <section className="section" id="demo">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2>{t.title}</h2>
          <p>{t.sub}</p>
        </Reveal>

        <Reveal delay={100}>
          <VideoBlock
            src="/videos/sellio-presentation-web.mp4"
            poster="/videos/sellio-presentation-poster.jpg"
            label={t.video}
          />
        </Reveal>

        <Reveal className="switch" delay={100}>
          <button className={!after ? 'is-on' : ''} onClick={() => setAfter(false)}>{t.before}</button>
          <button className={after ? 'is-on' : ''} onClick={() => setAfter(true)}>{t.after}</button>
          <span className="switch__thumb" style={{ transform: `translateX(${after ? '100%' : '0'})` }} />
        </Reveal>

        <div className="problems">
          {t.items.map((it, i) => (
            <Reveal key={it.title} delay={i * 120} className={`flip ${after ? 'flip--after' : ''}`}>
              <div className="flip__inner">
                <div className="flip__face flip__face--before">
                  <span className="icon-badge icon-badge--red"><Icon name={it.icon} size={22} /></span>
                  <h3>{it.title}</h3>
                  <p>{it.problem}</p>
                  <span className="flip__tag flip__tag--red"><Icon name="xCircle" size={15} /> {t.before}</span>
                </div>
                <div className="flip__face flip__face--after">
                  <span className="icon-badge"><Icon name="check" size={22} stroke={2.6} /></span>
                  <h3>{it.title}</h3>
                  <p>{it.solution}</p>
                  <span className="flip__tag"><Icon name="check" size={15} stroke={3} /> {t.after}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
