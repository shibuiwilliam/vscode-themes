// Palette roles -> TextMate `tokenColors`. Shared by every theme.
// Specificity: VS Code picks the most specific matching scope; ties go to the later rule.

export function tokens(p) {
  const x = p.syntax;
  const n = p.neutral;
  const fs = { comment: 'italic', ...(p.fontStyles ?? {}) };
  const st = (role) => fs[role] || undefined;

  // fontStyle is ALWAYS explicit: TextMate inherits fontStyle from less specific scopes, so a rule without one
  // (e.g. `keyword.operator` under a bold `keyword`, `support.type.property-name` under an italic `support.type`)
  // would silently pick up the parent's bold/italic. '' resets it to normal.
  const rule = (name, scope, foreground, fontStyle) => ({
    name,
    scope,
    settings: { foreground, fontStyle: fontStyle || '' },
  });

  return [
    rule('Default text', ['source', 'text'], n.fg0),
    rule('Embedded', ['meta.embedded', 'source.groovy.embedded', 'meta.template.expression'], n.fg0),
    rule('Comment', ['comment', 'punctuation.definition.comment'], n.comment, st('comment')),
    rule('Punctuation', ['punctuation', 'meta.brace', 'meta.delimiter', 'punctuation.separator', 'punctuation.terminator', 'punctuation.accessor'], x.punctuation),
    rule('Operator', ['keyword.operator', 'keyword.operator.assignment', 'keyword.operator.arithmetic', 'keyword.operator.comparison', 'keyword.operator.logical.js', 'keyword.operator.relational', 'storage.type.function.arrow', 'punctuation.separator.key-value'], x.operator),
    rule('Keyword', ['keyword', 'keyword.control', 'keyword.other', 'storage', 'storage.type', 'storage.modifier', 'keyword.operator.new', 'keyword.operator.expression', 'keyword.operator.logical.python', 'keyword.operator.word', 'variable.language'], x.keyword, st('keyword')),
    rule('Variable', ['variable', 'variable.other', 'variable.other.readwrite', 'meta.definition.variable.name', 'support.variable', 'variable.parameter', 'variable.other.normal.shell'], x.variable),
    rule('Variable punctuation', ['punctuation.definition.variable'], x.variable),
    rule('Property', ['variable.other.property', 'variable.other.object.property', 'support.variable.property', 'meta.object-literal.key', 'meta.object-literal.key string', 'support.type.property-name', 'meta.property-name', 'entity.name.tag.yaml', 'support.type.property-name.json', 'variable.object.property'], x.property, st('property')),
    rule('Function', ['entity.name.function', 'support.function', 'meta.function-call entity.name.function', 'variable.function', 'meta.function-call.generic', 'support.function.builtin', 'entity.name.function.member', 'meta.method.declaration entity.name.function'], x.function, st('function')),
    rule('Type', ['entity.name.type', 'entity.name.class', 'entity.name.namespace', 'entity.name.package', 'entity.name.module', 'entity.other.inherited-class', 'support.type', 'support.class', 'support.type.primitive', 'entity.name.type.primitive', 'storage.type.primitive', 'storage.type.built-in', 'storage.type.cs', 'storage.type.java', 'support.class.component', 'meta.type.annotation entity.name.type'], x.type, st('type')),
    rule('Constant', ['constant', 'constant.language', 'constant.other', 'support.constant', 'variable.other.constant', 'variable.other.enummember', 'constant.character'], x.constant, st('constant')),
    rule('Number', ['constant.numeric', 'constant.numeric.decimal', 'constant.numeric.integer', 'constant.numeric.float', 'constant.numeric.hex', 'keyword.other.unit', 'support.constant.color'], x.number),
    rule('String', ['string', 'string.quoted', 'string.template', 'punctuation.definition.string', 'string.unquoted', 'meta.string'], x.string),
    rule('Escape', ['constant.character.escape', 'constant.other.placeholder', 'string.template meta.embedded punctuation.definition', 'punctuation.definition.template-expression', 'punctuation.section.embedded', 'storage.type.format'], x.escape),
    rule('Regex', ['string.regexp', 'string.regexp punctuation.definition', 'constant.other.character-class.regexp', 'keyword.operator.quantifier.regexp', 'punctuation.definition.group.regexp'], x.regex),
    rule('Tag', ['entity.name.tag', 'entity.name.tag.html', 'entity.name.tag.css', 'meta.tag.sgml'], x.tag, st('tag')),
    rule('Tag punctuation', ['punctuation.definition.tag', 'punctuation.definition.tag.begin', 'punctuation.definition.tag.end'], x.punctuation),
    rule('Attribute', ['entity.other.attribute-name', 'entity.other.attribute-name.html', 'entity.other.attribute-name.jsx', 'entity.other.attribute-name.tsx'], x.attribute),
    rule('CSS class', ['entity.other.attribute-name.class.css', 'entity.other.attribute-name.class', 'entity.other.attribute-name.parent-selector'], x.type),
    rule('CSS id', ['entity.other.attribute-name.id.css', 'entity.other.attribute-name.id'], x.constant),
    rule('CSS pseudo', ['entity.other.attribute-name.pseudo-class.css', 'entity.other.attribute-name.pseudo-element.css'], x.keyword),
    rule('CSS value keyword', ['support.constant.property-value', 'support.constant.font-name', 'support.constant.media'], x.constant),
    rule('Decorator', ['meta.decorator', 'entity.name.function.decorator', 'punctuation.decorator', 'storage.type.annotation', 'meta.annotation', 'entity.name.function.macro', 'support.function.macro', 'meta.function.decorator support.type.python', 'entity.name.type.lifetime', 'storage.modifier.lifetime', 'punctuation.definition.lifetime', 'punctuation.definition.anchor.yaml', 'keyword.control.directive', 'meta.preprocessor'], x.decorator, st('decorator')),
    rule('Magic names', ['support.variable.magic', 'support.function.magic'], x.constant),
    rule('Invalid', ['invalid', 'invalid.illegal', 'invalid.deprecated'], x.invalid),

    // Markdown / markup
    rule('Markup heading', ['markup.heading', 'markup.heading entity.name', 'entity.name.section.markdown', 'punctuation.definition.heading'], x.function, 'bold'),
    rule('Markup bold', ['markup.bold', 'punctuation.definition.bold'], n.fg0, 'bold'),
    rule('Markup italic', ['markup.italic', 'punctuation.definition.italic'], n.fg0, 'italic'),
    rule('Markup link', ['markup.underline.link', 'string.other.link', 'meta.link.inline.markdown'], p.accent.text ?? p.accent.primary),
    rule('Markup link text', ['string.other.link.title.markdown', 'string.other.link.description.markdown', 'meta.link.reference.def.markdown'], x.string),
    rule('Markup code', ['markup.inline.raw', 'markup.fenced_code.block', 'markup.raw'], x.string),
    rule('Markup quote', ['markup.quote', 'punctuation.definition.quote.begin'], n.fg1, 'italic'),
    rule('Markup list', ['punctuation.definition.list.begin', 'markup.list punctuation.definition.list_item'], x.keyword),
    rule('Markup rule', ['meta.separator', 'markup.heading.setext'], x.punctuation, 'bold'),

    // Diff
    rule('Diff inserted', ['markup.inserted', 'meta.diff.header.to-file', 'punctuation.definition.inserted', 'punctuation.definition.to-file'], p.diff.added),
    rule('Diff deleted', ['markup.deleted', 'meta.diff.header.from-file', 'punctuation.definition.deleted', 'punctuation.definition.from-file'], p.diff.removed),
    rule('Diff changed', ['markup.changed', 'punctuation.definition.changed'], p.diff.modified),
    rule('Diff range', ['meta.diff.range', 'meta.diff.index', 'meta.separator.diff'], x.constant),
    rule('Diff header', ['meta.diff.header', 'meta.diff'], x.property),
  ];
}
