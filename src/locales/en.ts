// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Commands and messages
  'command.findInCanvas': 'Find in this canvas',
  'command.findInAll': 'Find in all canvases',
  'picker.placeholder': 'Search cards, files, links and groups',
  'picker.empty': 'No match on the canvas.',
  'notice.noCanvases': 'There are no canvases in this vault.',
  'notice.noCards': 'Nothing to search yet: no cards found.',
  'notice.cardNotFound': 'Opened the canvas, but could not find that card on it.',

  // What each result is
  'kind.text': 'Card',
  'kind.file': 'File',
  'kind.link': 'Link',
  'kind.group': 'Group',
  'title.emptyCard': '(empty card)',
  'title.file': '(file)',
  'title.link': '(link)',
  'title.unnamedGroup': '(unnamed group)',
} as const;

export default en;
