import { useCallback, useEffect, useRef, useState } from 'react';
import Hero from './components/Hero.jsx';
import Skills from './components/Skills.jsx';
import TimeBar from './components/TimeBar.jsx';
import Work from './components/Work.jsx';
import { copy, profiles } from './content.js';
import { hourInIstanbul, isNight, skyStyle, timeFromHour } from './sky.js';
import { useLanguage } from './useLanguage.js';

const TRAVEL_MS = 1600;

/** The time of day, with `go` to travel smoothly to another one. */
function useTimeOfDay(start) {
  const [t, setT] = useState(start);
  const current = useRef(t);
  const frame = useRef(0);

  const slide = useCallback((next) => {
    cancelAnimationFrame(frame.current);
    current.current = next;
    setT(next);
  }, []);

  const go = useCallback(
    (to) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        slide(to);
        return;
      }
      cancelAnimationFrame(frame.current);
      const from = current.current;
      let began;
      const step = (now) => {
        began ??= now;
        const k = Math.min(1, (now - began) / TRAVEL_MS);
        current.current = from + (to - from) * k * k * (3 - 2 * k);
        setT(current.current);
        if (k < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    },
    [slide],
  );

  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return { t, slide, go };
}

/** `startTime` is only for tests; visitors start at the current time in Istanbul. */
export default function App({ startTime }) {
  const { t, slide, go } = useTimeOfDay(() => startTime ?? timeFromHour(hourInIstanbul()));
  const { language, toggle } = useLanguage();
  const text = copy[language];
  const night = isNight(t);

  useEffect(() => {
    document.title = text.title;
  }, [text]);

  return (
    <div className="site" data-night={night} style={skyStyle(t)}>
      <a className="skip" href="#work">
        {text.skip}
      </a>
      <Hero night={night} text={text} onLanguage={toggle} />
      <TimeBar t={t} text={text} onSlide={slide} onGo={go} />
      <Work night={night} language={language} text={text} />

      <Skills text={text} />

      <section id="about" className="wrap about">
        <h2>{text.aboutHeading}</h2>
        <div>
          {text.aboutText.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <a className="button" href={`${import.meta.env.BASE_URL}Kaan-Karamese-Resume.pdf`} download>
            {text.resume}
          </a>
        </div>
      </section>

      <footer id="contact">
        <div className="wrap">
          <h2>{text.contactHeading}</h2>
          <p>
            <a href={profiles.linkedin}>LinkedIn</a>
            <a href={profiles.github}>GitHub</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
