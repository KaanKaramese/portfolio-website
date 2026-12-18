import { memo } from 'react';
import { screenImage } from '../content.js';
import Scene from './Scene.jsx';

// Widths of the "lines of code" on the laptop screen, and how far each is indented.
const FILES = [70, 90, 60, 80, 50];
const LINES = [
  ['key', 46, 0],
  ['text', 78, 1],
  ['name', 52, 1],
  ['text', 64, 2],
  ['soft', 40, 2],
  ['name', 58, 1],
  ['key', 24, 0],
];

function Laptop() {
  return (
    <div className="laptop" aria-hidden="true">
      <div className="screen">
        <div className="files">
          {FILES.map((width) => (
            <i key={width} style={{ width: `${width}%` }} />
          ))}
        </div>
        <div className="code">
          {LINES.map(([kind, width, indent], i) => (
            <i key={i} className={kind} style={{ width: `${width}%`, marginLeft: `${indent * 5}%` }} />
          ))}
        </div>
        <img className="game" src={screenImage} alt="" width="1280" height="720" />
      </div>
      <div className="base" />
    </div>
  );
}

export default memo(function Hero({ night, text, onLanguage, children }) {
  return (
    <header className="hero">
      <Scene />
      <nav className="menu wrap" aria-label={text.menu}>
        <strong>Kaan Karameşe</strong>
        <div>
          <a href="#work">{text.work}</a>
          <a href="#skills">{text.skills}</a>
          <a href="#about">{text.about}</a>
          <a href="#contact">{text.contact}</a>
        </div>
        <button type="button" className="language" lang={text.otherLanguage === 'English' ? 'en' : 'tr'} onClick={onLanguage}>
          {text.otherLanguage}
        </button>
      </nav>
      <div className="intro wrap">
        <div aria-live="polite">
          <div className="rise" key={night ? 'night' : 'day'}>
            <h1>{night ? text.nightHeading : text.dayHeading}</h1>
            <p>{night ? text.nightIntro : text.dayIntro}</p>
          </div>
        </div>
        <Laptop />
      </div>
    </header>
  );
});
