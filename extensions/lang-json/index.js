/**
 * A Monarch grammar for JSON.
 *
 * Monaco ships JSON highlighting only as part of its JSON *language service*
 * -- schema validation, completion, a dedicated worker -- which is far more
 * than a colour pass is worth here, and none of it is in the basic-languages
 * set this build uses. The grammar itself is small, so it lives here instead
 * and the base build stays a grammar-only editor.
 *
 * Comments and trailing commas tokenise rather than error, because the same
 * grammar serves .jsonc and tsconfig-style files.
 */
export function activate(ide) {
  ide.languages.register({
    id: 'json',
    extensions: ['.json', '.jsonc', '.json5', '.webmanifest'],
    filenames: ['.eslintrc', '.babelrc', '.prettierrc'],
    aliases: ['JSON', 'json'],

    grammar: {
      tokenizer: {
        root: [
          // A string in key position is the property name; the lookahead is
          // the only thing separating it from a string used as a value.
          [/"(?:[^"\\]|\\.)*"(?=\s*:)/, 'attribute.name'],
          [/"(?:[^"\\]|\\.)*"/, 'string'],
          [/\/\/.*$/, 'comment'],
          [/\/\*/, 'comment', '@comment'],
          [/-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/, 'number'],
          [/\b(?:true|false|null)\b/, 'constant'],
          [/[{}[\]]/, '@brackets'],
          [/[,:]/, 'delimiter'],
        ],
        comment: [
          [/[^/*]+/, 'comment'],
          [/\*\//, 'comment', '@pop'],
          [/[/*]/, 'comment'],
        ],
      },
    },

    configuration: {
      comments: { lineComment: '//', blockComment: ['/*', '*/'] },
      brackets: [['{', '}'], ['[', ']']],
      autoClosingPairs: [
        { open: '{', close: '}' },
        { open: '[', close: ']' },
        { open: '"', close: '"' },
      ],
    },
  });
}
