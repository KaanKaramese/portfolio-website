import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, test } from 'vitest';
import App from './App.jsx';
import { copy, exercises, projects } from './content.js';

const heading = () => screen.getByRole('heading', { level: 1 }).textContent;
const work = () => within(screen.getByRole('main'));

beforeEach(() => {
  window.history.replaceState(null, '', '/?lang=tr');
});

test('shows the bank work by day, without the personal projects', () => {
  render(<App startTime={0} />);
  expect(heading()).toBe('Gündüz yazılım geliştiriyorum.');
  expect(work().getByRole('heading', { name: 'Bono, repo ve tahvil altyapısı' })).toBeInTheDocument();
  expect(work().queryByRole('heading', { name: 'Still' })).not.toBeInTheDocument();
  expect(work().queryByRole('heading', { name: 'Gothic Arena' })).not.toBeInTheDocument();
});

test('the night button switches to games and web projects, the day button switches back', async () => {
  render(<App startTime={0} />);
  await userEvent.click(screen.getByRole('button', { name: 'Gece' }));
  expect(heading()).toBe('Gece oyun yapıyorum.');
  expect(work().getByRole('heading', { name: 'Gothic Arena' })).toBeInTheDocument();
  expect(work().getByRole('heading', { name: 'Still' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Gece' })).toHaveAttribute('aria-pressed', 'true');

  await userEvent.click(screen.getByRole('button', { name: 'Gündüz' }));
  expect(heading()).toBe('Gündüz yazılım geliştiriyorum.');
});

test('night falls on the slider at six o’clock', () => {
  render(<App startTime={0} />);
  const slider = screen.getByRole('slider');
  fireEvent.change(slider, { target: { value: '59' } });
  expect(heading()).toBe('Gündüz yazılım geliştiriyorum.');
  fireEvent.change(slider, { target: { value: '60' } });
  expect(slider).toHaveAttribute('aria-valuetext', '18.00');
  expect(heading()).toBe('Gece oyun yapıyorum.');
});

test('switches language and remembers it', async () => {
  const { unmount } = render(<App startTime={1} />);
  await userEvent.click(screen.getByRole('button', { name: 'English' }));
  expect(heading()).toBe('By night, I make games.');
  expect(document.documentElement).toHaveAttribute('lang', 'en');
  expect(document.title).toBe(copy.en.title);
  unmount();

  window.history.replaceState(null, '', '/');
  render(<App startTime={1} />);
  expect(heading()).toBe('By night, I make games.');
});

test('both languages have every text', () => {
  expect(Object.keys(copy.en)).toEqual(Object.keys(copy.tr));
  expect(copy.en.job.parts.length).toBe(copy.tr.job.parts.length);
  expect(copy.en.skillGroups.map(([, skills]) => skills.length)).toEqual(copy.tr.skillGroups.map(([, skills]) => skills.length));
  for (const project of [...projects.games, ...projects.web]) {
    for (const language of ['tr', 'en']) {
      expect(project[language].name && project[language].text && project[language].alt).toBeTruthy();
    }
  }
  expect(exercises.every((e) => e.tr && e.en && e.href)).toBe(true);
});

test('the skills are there at any hour', () => {
  for (const startTime of [0, 1]) {
    const { unmount } = render(<App startTime={startTime} />);
    const skills = within(screen.getByRole('heading', { name: 'Yetenekler' }).closest('section'));
    for (const skill of ['Java Spring', 'Mikroservis mimarisi', 'React', 'Godot']) {
      expect(skills.getByText(skill)).toBeInTheDocument();
    }
    unmount();
  }
});
