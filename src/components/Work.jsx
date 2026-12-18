import { memo } from 'react';
import { exercises, projects } from '../content.js';
import DayJob from './DayJob.jsx';

function Project({ project, language, text, wide }) {
  const { name, text: description, alt } = project[language];
  return (
    <article className={wide ? 'project wide' : 'project'}>
      <img src={project.image} alt={alt} width="1280" height="720" loading="lazy" decoding="async" />
      <div>
        <h3>{name}</h3>
        <p>{description}</p>
        <p className="tools">{project.tools}</p>
        {(project.live || project.code) && (
          <p className="links">
            {project.live && (
              <a href={project.live} aria-label={`${name}: ${project.play ? text.play : text.live}`}>
                {project.play ? text.play : text.live}
              </a>
            )}
            {project.code && (
              <a href={project.code} aria-label={`${name}: ${text.code}`}>
                {text.code}
              </a>
            )}
          </p>
        )}
      </div>
    </article>
  );
}

function Projects({ list, language, text }) {
  return (
    <div className="projects">
      {list.map((project, i) => (
        <Project key={project.id} project={project} language={language} text={text} wide={i === 0} />
      ))}
    </div>
  );
}

export default memo(function Work({ night, language, text }) {
  return (
    <main id="work" className="wrap work" tabIndex={-1}>
      {night ? (
        <>
          <h2>{text.nightWork}</h2>
          <Projects list={projects.games} language={language} text={text} />
          <h2 className="next">{text.webWork}</h2>
          <Projects list={projects.web} language={language} text={text} />
          <section className="exercises">
            <h3>{text.exercises}</h3>
            <ul>
              {exercises.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item[language]}</a>
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : (
        <DayJob text={text} />
      )}
    </main>
  );
});
