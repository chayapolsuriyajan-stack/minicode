/**
 * Language resolution and the lazy-loading strategy.
 *
 * The base bundle imports `editor.api` (the editor with *no* languages) plus
 * the basic-languages contribution -- 20 KB of pure registration data covering
 * ~84 languages. Each registration carries its file extensions and a
 * `loader: () => import('./rust.js')`, so Monaco fetches a grammar only when a
 * model of that language is first created. Opening one .rs file pulls one
 * ~12 KB chunk; the other 83 grammars are never requested.
 *
 * Extensions add to this same registry through ide.languages.register(), so a
 * language shipped as an extension is indistinguishable from a built-in one.
 */
import * as monaco from 'monaco-editor/editor/editor.api.js';
// NOT `languages/register.all.js` -- in 0.56 that entry also pulls in the
// css/html/json/typescript *language services* and their workers, about 8 MB.
// This entry registers the grammars and nothing else.
import 'monaco-editor/basic-languages/monaco.contribution.js';

export { monaco };

/** extension (no dot) -> language id, built from Monaco's own registry. */
let extMap = null;
/** exact filename -> language id, e.g. "Dockerfile", "Makefile". */
let nameMap = null;

function buildMaps() {
  extMap = new Map();
  nameMap = new Map();
  for (const lang of monaco.languages.getLanguages()) {
    for (const e of lang.extensions || []) {
      extMap.set(e.replace(/^\./, '').toLowerCase(), lang.id);
    }
    for (const f of lang.filenames || []) nameMap.set(f.toLowerCase(), lang.id);
    for (const f of lang.filenamePatterns || []) nameMap.set(f.toLowerCase(), lang.id);
  }
}

/** Invalidated when an extension registers a new language. */
export function invalidateLanguageMaps() { extMap = null; }

/**
 * Resolve a workspace path to a Monaco language id.
 * Falls back to 'plaintext' -- an unknown extension still opens and edits.
 */
export function languageFor(path) {
  if (!extMap) buildMaps();
  const base = path.split('/').pop().toLowerCase();
  if (nameMap.has(base)) return nameMap.get(base);

  // Longest-suffix wins so ".d.ts" beats ".ts" when both are registered.
  let best = null;
  for (const [ext, id] of extMap) {
    if (base.endsWith('.' + ext) && (!best || ext.length > best.ext.length)) best = { ext, id };
  }
  return best ? best.id : 'plaintext';
}

/**
 * Resolve a language's grammar before anything renders in it.
 *
 * Grammars load lazily, and Monaco does not repaint a view whose grammar
 * arrives after its model was attached -- the model retokenises but the
 * rendered lines keep the plaintext colouring they were first painted with,
 * for the rest of the session. Awaiting this before creating a model closes
 * that window.
 *
 * There is no public "load this grammar" call. `tokenize` is the one entry
 * point that reaches Monaco's tokeniser factory with no other effect, so it
 * both starts the load and reports progress. (`colorize` reaches it too, but
 * re-registers document.body as an editor container on the way, which rewrites
 * the theme's colour classes and leaves every token rendering as default
 * foreground.) It does not await, so poll it until the language starts
 * claiming the probe.
 */
const GRAMMAR_TIMEOUT_MS = 1500;
const PROBE = 'x "s" 1';

export function ensureGrammar(languageId) {
  if (!languageId || languageId === 'plaintext') return Promise.resolve();

  const loaded = () => {
    try {
      // The null tokeniser attributes the whole line to one empty-typed token;
      // any real grammar names at least one of the three probe fragments.
      return monaco.editor.tokenize(PROBE, languageId)[0].some((t) => t.type !== '');
    } catch {
      return true; // unknown language: nothing to wait for
    }
  };

  if (loaded()) return Promise.resolve();

  // Falling through on timeout is deliberate: the file opens either way, and
  // waiting longer than this is worse than the colouring arriving late.
  return new Promise((resolve) => {
    const started = Date.now();
    const tick = () => {
      if (loaded() || Date.now() - started > GRAMMAR_TIMEOUT_MS) resolve();
      else setTimeout(tick, 30);
    };
    setTimeout(tick, 30);
  });
}

/** Human label for the status bar. */
export function languageLabel(id) {
  const lang = monaco.languages.getLanguages().find((l) => l.id === id);
  return lang?.aliases?.[0] || id;
}

/** Every registered language id, for the "Select Language Mode" quick pick. */
export function allLanguages() {
  return monaco.languages.getLanguages()
    .map((l) => ({ id: l.id, label: l.aliases?.[0] || l.id }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

/**
 * Files we refuse to open in the editor. Monaco will happily try to tokenise a
 * 40 MB binary and lock the UI thread; the explorer shows a notice instead.
 */
const BINARY = new Set([
  'png', 'jpg', 'jpeg', 'gif', 'webp', 'ico', 'bmp', 'avif', 'tiff',
  'mp3', 'wav', 'ogg', 'flac', 'm4a', 'aac',
  'mp4', 'mov', 'avi', 'mkv', 'webm',
  'zip', 'gz', 'tar', 'bz2', 'xz', '7z', 'rar',
  'pdf', 'woff', 'woff2', 'ttf', 'otf', 'eot',
  'exe', 'dll', 'so', 'dylib', 'bin', 'wasm', 'class', 'o', 'a',
]);

export const isBinary = (path) => BINARY.has((path.split('.').pop() || '').toLowerCase());

/** Max bytes we will load into a model. Beyond this the editor degrades badly. */
export const MAX_FILE_BYTES = 8 * 1024 * 1024;
