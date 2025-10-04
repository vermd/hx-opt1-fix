
type Schema = Record<string, any>;

export function renderForm(container: HTMLElement, schema: Schema, data: any, onChange: (d:any)=>void) {
  container.innerHTML = '';
  Object.entries(schema.properties || {}).forEach(([key, def]) => {
    const label = document.createElement('label');
    label.textContent = key;
    const input = document.createElement('input');
    input.type = def.type === 'number' ? 'number' : 'text';
    input.value = data?.[key] ?? '';
    input.oninput = () => {
      const v = (def.type === 'number') ? Number(input.value) : input.value;
      onChange({ ...data, [key]: v });
    };
    const row = document.createElement('div');
    row.append(label, input);
    container.appendChild(row);
  });
}

export function validate(schema: Schema, data: any) {
  const required: string[] = schema.required || [];
  const missing = required.filter(k => data?.[k] == null || data?.[k] === '');
  return { valid: missing.length === 0, missing };
}
