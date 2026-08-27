/**
 * Built-in themes, for Monaco's interior and for the chrome around it.
 *
 * Syntax colours come from the source's own Spectrum Chroma strip -- the same
 * ramp the chrome uses for status marks -- rather than a ported VS Code
 * palette. That is what makes the code area read as part of this system
 * instead of an editor dropped into it.
 *
 * Two built-ins ship: Graphite, a neutral slate that is the default, and
 * Skeuomorphic Clean, the original maroon-cast design. They share the Chroma
 * ramp for syntax and differ only in their surfaces, so switching between them
 * changes the room's colour without changing what code looks like.
 */
import { monaco } from './langs.js';
import { emitter } from './events.js';

export const CHROMA = {
  green: '5EBD3E',
  yellow: 'FFB900',
  orange: 'F78200',
  red: 'E23838',
  purple: '973999',
  blue: '009CDF',
};

const BG = '000000';
const SURFACE = '521111';
const TEXT = 'FFFFFF';
const DIM = 'A1A1AA';

export const SKEUO_THEME = {
  base: 'vs-dark',
  inherit: true,
  rules: [
    { token: '', foreground: TEXT, background: BG },
    { token: 'comment', foreground: '7A5C5C', fontStyle: 'italic' },
    { token: 'keyword', foreground: CHROMA.orange },
    { token: 'keyword.control', foreground: CHROMA.orange },
    { token: 'string', foreground: CHROMA.green },
    { token: 'string.escape', foreground: CHROMA.yellow },
    { token: 'number', foreground: CHROMA.purple },
    { token: 'constant', foreground: CHROMA.purple },
    { token: 'regexp', foreground: CHROMA.red },
    { token: 'type', foreground: CHROMA.yellow },
    { token: 'type.identifier', foreground: CHROMA.yellow },
    { token: 'identifier', foreground: TEXT },
    { token: 'variable', foreground: TEXT },
    { token: 'variable.predefined', foreground: CHROMA.blue },
    { token: 'function', foreground: CHROMA.blue },
    { token: 'operator', foreground: DIM },
    { token: 'delimiter', foreground: DIM },
    { token: 'tag', foreground: CHROMA.orange },
    { token: 'attribute.name', foreground: CHROMA.yellow },
    { token: 'attribute.value', foreground: CHROMA.green },
    { token: 'metatag', foreground: CHROMA.purple },
    { token: 'annotation', foreground: CHROMA.purple },
    { token: 'invalid', foreground: CHROMA.red },
  ],
  colors: {
    'editor.background': '#' + BG,
    'editor.foreground': '#' + TEXT,
    'editorLineNumber.foreground': '#4A3333',
    'editorLineNumber.activeForeground': '#' + CHROMA.yellow,
    'editorCursor.foreground': '#' + CHROMA.yellow,
    'editor.selectionBackground': '#FFB90040',
    'editor.inactiveSelectionBackground': '#FFB90020',
    'editor.lineHighlightBackground': '#12080899',
    'editor.lineHighlightBorder': '#00000000',
    'editorIndentGuide.background1': '#2A1A1A',
    'editorIndentGuide.activeBackground1': '#5A3A3A',
    'editorWhitespace.foreground': '#3A2626',
    'editorBracketMatch.background': '#F7820033',
    'editorBracketMatch.border': '#' + CHROMA.orange,
    'editor.findMatchBackground': '#F7820066',
    'editor.findMatchHighlightBackground': '#F7820033',
    'editorGutter.background': '#' + BG,
    'editorWidget.background': '#' + SURFACE,
    'editorWidget.border': '#A3A3A366',
    'editorSuggestWidget.background': '#' + SURFACE,
    'editorSuggestWidget.border': '#A3A3A366',
    'editorSuggestWidget.selectedBackground': '#3D0D0D',
    'editorHoverWidget.background': '#' + SURFACE,
    'editorHoverWidget.border': '#A3A3A366',
    'input.background': '#' + BG,
    'input.border': '#A3A3A366',
    'focusBorder': '#' + CHROMA.yellow,
    'scrollbarSlider.background': '#52111199',
    'scrollbarSlider.hoverBackground': '#6B1A1ACC',
    'scrollbarSlider.activeBackground': '#' + CHROMA.orange,
    'minimap.background': '#' + BG,
    'editorOverviewRuler.border': '#00000000',
    'editorError.foreground': '#' + CHROMA.red,
    'editorWarning.foreground': '#' + CHROMA.orange,
    'editorInfo.foreground': '#' + CHROMA.blue,
  },
};

/**
 * Chrome tokens. A theme extension supplies the same shape and we write each
 * entry onto :root, so one contribution restyles the whole IDE -- panes, tabs
 * and status bar -- not just the code area.
 */
export const SKEUO_TOKENS = {
  '--primary': '#FFB900',
  '--secondary': '#000000',
  '--accent': '#F78200',
  '--bg': '#000000',
  '--surface': '#521111',
  '--text': '#FFFFFF',
  '--text-dim': '#A1A1AA',
  '--border': '#A3A3A3',
};

/**
 * Graphite -- the default.
 *
 * Same depth language and the same Chroma syntax ramp; the maroon cast is
 * replaced with a neutral slate, so the accent colour is the only chromatic
 * thing in the chrome. Inherits SKEUO_THEME's token rules rather than
 * restating them, because the point of the two themes is that code reads
 * identically in both.
 */
export const GRAPHITE_THEME = {
  base: 'vs-dark',
  inherit: true,
  rules: SKEUO_THEME.rules.map((rule) => {
    if (rule.token === 'comment') return { ...rule, foreground: '6B7280' };
    // Plain text, identifiers and variables all carry SKEUO's pure white,
    // which is harsh on a lighter ground than pure black.
    if (rule.foreground === TEXT) return { ...rule, foreground: 'E5E7EB' };
    return rule;
  }),
  colors: {
    ...SKEUO_THEME.colors,
    'editor.background': '#141517',
    'editor.foreground': '#E5E7EB',
    'editorLineNumber.foreground': '#4B5563',
    'editor.lineHighlightBackground': '#1C1E22',
    'editorIndentGuide.background1': '#26282D',
    'editorIndentGuide.activeBackground1': '#3F434B',
    'editorWhitespace.foreground': '#33363C',
    'editorGutter.background': '#141517',
    'editorWidget.background': '#1C1E22',
    'editorSuggestWidget.background': '#1C1E22',
    'editorSuggestWidget.selectedBackground': '#2A2D33',
    'editorHoverWidget.background': '#1C1E22',
    'input.background': '#141517',
    'minimap.background': '#141517',
    'scrollbarSlider.background': '#2A2D3399',
    'scrollbarSlider.hoverBackground': '#3F434BCC',
  },
};

export const GRAPHITE_TOKENS = {
  '--primary': '#FFB900',
  '--secondary': '#0E0F11',
  '--accent': '#F78200',
  '--bg': '#141517',
  '--surface': '#1C1E22',
  '--text': '#E5E7EB',
  '--text-dim': '#8B919B',
  '--border': '#9CA3AF',
};

/** The theme applied at startup when the user has not chosen one. */
export const DEFAULT_THEME = 'Graphite';

const themes = new Map();
let active = DEFAULT_THEME;

/**
 * Monaco only accepts /^[a-z0-9-]+$/i as a theme id, so a human label like
 * "Classic Dark" is slugified for Monaco while the label stays the key users
 * and the picker see.
 */
const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function registerTheme(name, { monaco: monacoTheme, tokens } = {}) {
  const id = slug(name);
  themes.set(name, { id, monacoTheme, tokens });
  if (monacoTheme) monaco.editor.defineTheme(id, monacoTheme);
  return { dispose: () => themes.delete(name) };
}

/** Custom properties the last applyTheme() wrote onto :root. */
let appliedKeys = [];

export function applyTheme(name) {
  const t = themes.get(name);
  if (!t) return false;
  if (t.monacoTheme) monaco.editor.setTheme(t.id);
  // Clear exactly what the previous theme set before applying the new one, so
  // switching back restores tokens.css rather than leaving residue. Tracking
  // the keys rather than assuming the default set means a theme may contribute
  // any custom property -- --edge-lit, say -- and still clean up after itself.
  const root = document.documentElement;
  for (const key of appliedKeys) root.style.removeProperty(key);
  appliedKeys = Object.keys(t.tokens || {});
  for (const [key, value] of Object.entries(t.tokens || {})) root.style.setProperty(key, value);
  active = name;
  emitter.emit('themeChanged', name);
  return true;
}

export const activeTheme = () => active;
/** The Monaco id for a registered theme label, for callers that need it. */
export const themeId = (name) => themes.get(name)?.id || slug(name);
export const themeNames = () => [...themes.keys()];

export function initThemes() {
  registerTheme('Graphite', { monaco: GRAPHITE_THEME, tokens: GRAPHITE_TOKENS });
  registerTheme('Skeuomorphic Clean', { monaco: SKEUO_THEME, tokens: SKEUO_TOKENS });
  applyTheme(DEFAULT_THEME);
}
