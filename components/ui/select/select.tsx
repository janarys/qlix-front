import { forwardRef } from 'react';
import styles from './select.module.scss';

interface ISelect {
  options: { value: string; label: string }[];
  onChange?: (e: any) => void;
  className?: string;
}
// eslint-disable-next-line react/display-name
export const Select = forwardRef(
  ({ options, onChange, className, ...props }: ISelect, ref) => {
    return (
      <select
        className={`${styles.root} ${className}`}
        onChange={onChange}
        ref={ref as any}
        {...props}
      >
        {options.map(({ value, label }, index) => (
          <option value={value} key={`${value}-${index}`}>
            {label}
          </option>
        ))}
      </select>
    );
  },
);
