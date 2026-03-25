'use client';
import { useEffect, useState } from 'react';
import styles from './snackbar.module.scss';

// TODO add animation change styles
interface ISnackbar {
  open: boolean;
  message: string;
  type: 'warning' | 'error';
  setOpen: (e: boolean) => void;
}

export function Snackbar({ open = false, setOpen, message, type }: ISnackbar) {
  useEffect(() => {
    let timeout: any;
    if (open) {
      timeout = setTimeout(() => {
        setOpen(false);
      }, 3000);
    }
    () => {
      clearTimeout(timeout);
      setOpen(false);
    };
  }, [open]);

  if (open) {
    return (
      <div
        className={`${styles.container} ${type === 'error' ? styles.error : styles.warning}`}
      >
        {message}
      </div>
    );
  }
}
