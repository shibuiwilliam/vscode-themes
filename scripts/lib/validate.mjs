// Minimal JSON-Schema validator covering the subset used by src/palette.schema.json
// (type, required, properties, additionalProperties, pattern, enum, $ref to #/definitions/*).

export function validate(data, schema, root = schema, path = '$') {
  const errors = [];
  if (schema.$ref) {
    const name = schema.$ref.replace('#/definitions/', '');
    return validate(data, root.definitions[name], root, path);
  }
  if (schema.enum && !schema.enum.includes(data)) {
    errors.push(`${path}: must be one of ${JSON.stringify(schema.enum)} (got ${JSON.stringify(data)})`);
    return errors;
  }
  if (schema.type === 'string') {
    if (typeof data !== 'string') return [`${path}: must be a string`];
    if (schema.pattern && !new RegExp(schema.pattern).test(data)) {
      errors.push(`${path}: "${data}" does not match ${schema.pattern}`);
    }
  } else if (schema.type === 'object') {
    if (data === null || typeof data !== 'object' || Array.isArray(data)) return [`${path}: must be an object`];
    for (const key of schema.required ?? []) {
      if (!(key in data)) errors.push(`${path}: missing required "${key}"`);
    }
    const props = schema.properties ?? {};
    for (const [key, value] of Object.entries(data)) {
      if (props[key]) errors.push(...validate(value, props[key], root, `${path}.${key}`));
      else if (schema.additionalProperties === false) errors.push(`${path}: unknown property "${key}"`);
      else if (schema.additionalProperties && typeof schema.additionalProperties === 'object') {
        errors.push(...validate(value, schema.additionalProperties, root, `${path}.${key}`));
      }
    }
  }
  return errors;
}
