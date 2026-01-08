import React from 'react';

export interface SelectOption<T = string | number> {
  id: T;
  label: string;
}

export interface SelectProps<T = string | number> {
  value: T;
  onChange: (value: T) => void;
  options: SelectOption<T>[];
  placeholder?: string;
}

const Select = <T extends string | number>({
  value,
  options,
  onChange,
  placeholder = 'Selecione uma opção'
}: SelectProps<T>) => {
  return (
    <select
      value={value === 0 ? '' : value} // placeholder quando 0
      onChange={e => {
        // Converte no componente pai, não aqui
        const val = e.target.value as unknown as T;
        onChange(val);
      }}
      style={{ padding: 10, borderRadius: 6, width: '100%' }}
    >
      <option value="">{placeholder}</option>
      {options.map(opt => (
        <option key={opt.id} value={opt.id}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};

export default Select;
