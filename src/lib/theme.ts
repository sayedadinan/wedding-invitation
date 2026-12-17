import { wedding, type ThemeName } from '../config/wedding';

/** Other words people might type in the link, for each theme. */
const ALIASES: Record<string, ThemeName> = {
  navy: 'navy', blue: 'navy',
  green: 'green', emerald: 'green',
  pink: 'pink', blush: 'pink', rose: 'pink',
  maroon: 'maroon', wine: 'maroon', burgundy: 'maroon',
  black: 'black',
  ivory: 'ivory', cream: 'ivory', white: 'ivory',
  lavender: 'lavender', lilac: 'lavender', purple: 'lavender',
};

/** The theme named in the link (?theme=green), or the default one. */
export function pickTheme(): ThemeName {
  const asked = new URLSearchParams(window.location.search).get('theme')?.trim().toLowerCase() ?? '';
  return ALIASES[asked] ?? wedding.defaultTheme;
}

/** Puts the theme's colours on the page as CSS variables, and tints the phone's browser bar to match. */
export function applyTheme(name: ThemeName) {
  const theme = wedding.themes[name];
  for (const [key, value] of Object.entries(theme)) {
    document.documentElement.style.setProperty(`--c-${key}`, value);
  }
  document.documentElement.dataset.theme = name;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme.paper);
}
