// Palette roles -> `semanticTokenColors`. Shared by every theme.

export function semantic(p) {
  const x = p.syntax;
  const fs = { comment: 'italic', ...(p.fontStyles ?? {}) };
  const t = (fg, role) => (fs[role] ? { foreground: fg, fontStyle: fs[role] } : fg);

  return {
    namespace: x.type,
    class: t(x.type, 'type'),
    enum: t(x.type, 'type'),
    interface: t(x.type, 'type'),
    struct: t(x.type, 'type'),
    typeParameter: t(x.type, 'type'),
    type: t(x.type, 'type'),
    parameter: x.variable,
    variable: x.variable,
    'variable.readonly': t(x.constant, 'constant'),
    'variable.defaultLibrary': t(x.constant, 'constant'),
    property: t(x.property, 'property'),
    'property.readonly': t(x.property, 'property'),
    enumMember: t(x.constant, 'constant'),
    function: t(x.function, 'function'),
    method: t(x.function, 'function'),
    'function.defaultLibrary': t(x.function, 'function'),
    'method.defaultLibrary': t(x.function, 'function'),
    macro: t(x.decorator, 'decorator'),
    decorator: t(x.decorator, 'decorator'),
    keyword: t(x.keyword, 'keyword'),
    comment: t(p.neutral.comment, 'comment'),
    string: x.string,
    number: x.number,
    regexp: x.regex,
    operator: x.operator,
    event: x.property,
    '*.deprecated': { fontStyle: 'strikethrough' },
  };
}
