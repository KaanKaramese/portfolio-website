import { memo } from 'react';

export default memo(function Skills({ text }) {
  return (
    <section id="skills" className="wrap skills">
      <h2>{text.skills}</h2>
      <dl className="rows">
        {text.skillGroups.map(([name, skills]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>
              <ul>
                {skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
});
