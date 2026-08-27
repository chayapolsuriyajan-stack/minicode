/**
 * Four themes from one extension.
 *
 * Each is the same two-part contribution the API documents: `monaco` for the
 * code area, `tokens` for the CSS custom properties the chrome is built from.
 * Registering several from one activate() is the ordinary case -- a theme is
 * data, and there is no reason to pay for four extensions to ship four of them.
 *
 * Syntax rules are written once and re-tinted per palette, so a keyword holds
 * the same visual role in every theme and only the hue moves.
 */

/** Which token type takes which slot in a palette's ramp. */
const rules = (c) => [
  { token: '', foreground: c.text },
  { token: 'comment', foreground: c.comment, fontStyle: 'italic' },
  { token: 'keyword', foreground: c.keyword },
  { token: 'keyword.control', foreground: c.keyword },
  { token: 'string', foreground: c.string },
  { token: 'string.escape', foreground: c.escape },
  { token: 'number', foreground: c.number },
  { token: 'number.date', foreground: c.number },
  { token: 'number.hex', foreground: c.number },
  { token: 'constant', foreground: c.number },
  { token: 'regexp', foreground: c.escape },
  { token: 'type', foreground: c.type },
  { token: 'type.identifier', foreground: c.type },
  { token: 'identifier', foreground: c.text },
  { token: 'variable', foreground: c.text },
  { token: 'variable.predefined', foreground: c.func },
  { token: 'function', foreground: c.func },
  { token: 'operator', foreground: c.dim },
  { token: 'delimiter', foreground: c.dim },
  { token: 'tag', foreground: c.keyword },
  { token: 'attribute.name', foreground: c.type },
  { token: 'attribute.value', foreground: c.string },
  { token: 'metatag', foreground: c.number },
  { token: 'annotation', foreground: c.number },
  { token: 'invalid', foreground: c.escape },
];

/** The editor-interior colours every theme has to fill in. */
const colors = (c) => ({
  'editor.background': '#' + c.bg,
  'editor.foreground': '#' + c.text,
  'editorLineNumber.foreground': '#' + c.gutter,
  'editorLineNumber.activeForeground': '#' + c.accent,
  'editorCursor.foreground': '#' + c.accent,
  'editor.selectionBackground': '#' + c.accent + '38',
  'editor.inactiveSelectionBackground': '#' + c.accent + '1C',
  'editor.lineHighlightBackground': '#' + c.line,
  'editor.lineHighlightBorder': '#00000000',
  'editorIndentGuide.background1': '#' + c.guide,
  'editorIndentGuide.activeBackground1': '#' + c.gutter,
  'editorWhitespace.foreground': '#' + c.guide,
  'editorBracketMatch.background': '#' + c.accent + '2A',
  'editorBracketMatch.border': '#' + c.accent,
  'editor.findMatchBackground': '#' + c.accent + '55',
  'editor.findMatchHighlightBackground': '#' + c.accent + '2A',
  'editorGutter.background': '#' + c.bg,
  'editorWidget.background': '#' + c.surface,
  'editorWidget.border': '#' + c.border + '66',
  'editorSuggestWidget.background': '#' + c.surface,
  'editorSuggestWidget.border': '#' + c.border + '66',
  'editorSuggestWidget.selectedBackground': '#' + c.line,
  'editorHoverWidget.background': '#' + c.surface,
  'editorHoverWidget.border': '#' + c.border + '66',
  'input.background': '#' + c.bg,
  'input.border': '#' + c.border + '66',
  'focusBorder': '#' + c.accent,
  'scrollbarSlider.background': '#' + c.surface + '99',
  'scrollbarSlider.hoverBackground': '#' + c.gutter + 'CC',
  'scrollbarSlider.activeBackground': '#' + c.accent,
  'minimap.background': '#' + c.bg,
  'editorOverviewRuler.border': '#00000000',
});

/** The :root custom properties that restyle the shell around the editor. */
const tokens = (c) => ({
  // The depth effects are built from a white top edge over a black cast
  // shadow, which only reads as "raised" on a dark ground. A light theme has
  // to invert both or every panel looks like it is glowing.
  ...(c.light
    ? {
      '--edge-lit': 'rgb(255 255 255 / 0.9)',
      '--edge-shadow': 'rgb(0 0 0 / 0.14)',
    }
    : {}),
  '--primary': '#' + c.accent,
  '--secondary': '#' + c.bg,
  '--accent': '#' + c.func,
  '--bg': '#' + c.bg,
  '--surface': '#' + c.surface,
  '--text': '#' + c.text,
  '--text-dim': '#' + c.dim,
  '--border': '#' + c.border,
});

const PALETTES = {
  // Deep indigo -- the coolest of the set, and the one furthest from the
  // default's neutral slate.
  Midnight: {
    bg: '11131C', surface: '1A1D2B', line: '202434', guide: '272B3C',
    gutter: '4C5370', border: '8891B0',
    text: 'D6DBEC', dim: '8891B0', comment: '5C6484',
    keyword: '9A86FD', string: '7FD88F', number: 'F7A76C',
    type: '6FC5E8', func: '5CB8F5', escape: 'F2777A', accent: '9A86FD',
  },
  // Low-saturation green over near-black. A long-session theme: the accent is
  // the only thing bright enough to pull the eye.
  Forest: {
    bg: '0F1613', surface: '17211D', line: '1D2823', guide: '243029',
    gutter: '46584E', border: '7E938A',
    text: 'D3E0D8', dim: '7E938A', comment: '54685C',
    keyword: '9BC978', string: 'D9C97E', number: 'E0A45E',
    type: '6FC2A5', func: '76B3C4', escape: 'E0776F', accent: '9BC978',
  },
  // The warm one, for anyone who liked the original maroon cast but wanted it
  // dialled back to a brown-black rather than a red.
  Ember: {
    bg: '17120F', surface: '221A16', line: '2A201B', guide: '332721',
    gutter: '5E483C', border: '9C8175',
    text: 'E8DCD3', dim: '9C8175', comment: '6B5346',
    keyword: 'E8944A', string: 'C4B45C', number: 'D9765A',
    type: 'D9A441', func: 'C9793F', escape: 'E05C4B', accent: 'E8944A',
  },
  // The only light theme in the build. Warm paper rather than pure white,
  // because a white page inside a dark shell is a headache at 2am.
  Paper: {
    light: true,
    bg: 'FAF7F0', surface: 'F0EBE0', line: 'EFE9DC', guide: 'DDD5C6',
    gutter: 'A79E8C', border: '6B6355',
    text: '2E2A24', dim: '6B6355', comment: '8A8272',
    keyword: 'A33B7B', string: '3F7A46', number: 'B0561F',
    type: '2F6F86', func: '2A5FA8', escape: 'B3352E', accent: 'A33B7B',
  },
};

export function activate(ide) {
  for (const [name, c] of Object.entries(PALETTES)) {
    ide.themes.register(name, {
      monaco: {
        // Paper is the one light theme, so it inherits Monaco's light base.
        // Getting this wrong leaves widget internals dark on a pale page.
        base: name === 'Paper' ? 'vs' : 'vs-dark',
        inherit: true,
        rules: rules(c),
        colors: colors(c),
      },
      tokens: tokens(c),
    });
  }
}
