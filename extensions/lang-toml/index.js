/**
 * A Monarch grammar for TOML.
 *
 * Monaco has no TOML definition at all, which is awkward for an editor whose
 * own desktop shell is configured in Cargo.toml. Close enough to INI to look
 * familiar, but TOML's dotted keys, array-of-table headers and date literals
 * each need a rule of their own.
 */
export function activate(ide) {
  ide.languages.register({
    id: 'toml',
    extensions: ['.toml'],
    filenames: ['Cargo.lock'],
    aliases: ['TOML', 'toml'],

    grammar: {
      tokenizer: {
        root: [
          [/#.*$/, 'comment'],
          // [[array of tables]] before [table], so the doubled bracket wins.
          [/^\s*\[\[[^\]]*\]\]/, 'type.identifier'],
          [/^\s*\[[^\]]*\]/, 'type.identifier'],
          // A key may be bare, quoted, or dotted through both.
          [/^\s*(?:[\w$-]+|"[^"]*")(?:\s*\.\s*(?:[\w$-]+|"[^"]*"))*(?=\s*=)/, 'attribute.name'],
          [/"""/, 'string', '@multiline'],
          [/"(?:[^"\\]|\\.)*"/, 'string'],
          [/'''/, 'string', '@multilineLiteral'],
          [/'[^']*'/, 'string'],
          // Datetimes come before the number rule, or the leading year is
          // eaten as an integer and the rest of the stamp falls apart.
          [/\d{4}-\d{2}-\d{2}(?:[Tt ]\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:[Zz]|[+-]\d{2}:\d{2})?)?/, 'number'],
          [/\d{2}:\d{2}:\d{2}(?:\.\d+)?/, 'number'],
          [/0[xX][0-9a-fA-F_]+|0[oO][0-7_]+|0[bB][01_]+/, 'number.hex'],
          [/[+-]?\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?/, 'number'],
          [/\b(?:true|false|inf|nan)\b/, 'constant'],
          [/=/, 'operator'],
          [/[{}[\]]/, '@brackets'],
          [/,/, 'delimiter'],
        ],
        multiline: [
          [/[^"]+/, 'string'],
          [/"""/, 'string', '@pop'],
          [/"/, 'string'],
        ],
        multilineLiteral: [
          [/[^']+/, 'string'],
          [/'''/, 'string', '@pop'],
          [/'/, 'string'],
        ],
      },
    },

    configuration: {
      comments: { lineComment: '#' },
      brackets: [['[', ']'], ['{', '}']],
      autoClosingPairs: [
        { open: '[', close: ']' },
        { open: '{', close: '}' },
        { open: '"', close: '"' },
        { open: "'", close: "'" },
      ],
    },
  });
}
