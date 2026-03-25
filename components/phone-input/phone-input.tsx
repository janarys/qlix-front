'use client';
import { useMask } from '@react-input/mask';

// TODO extends html input interface
export function PhoneInput(props: any) {
  const { className } = props
  const telInputRef = useMask({
    mask: '+_ (___) ___-__-__',
    replacement: { _: /\d/ },
  });
  return (
    <input
      {...props}
      ref={telInputRef}
      type="text"
      className={`input ${className}`}
      title={'Номер телефона'}
      placeholder="+7 (777) 777-77-77"
    />
  );
}
