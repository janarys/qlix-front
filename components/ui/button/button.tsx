import styles from './button.module.scss';
export function Button({ children, classNames, onClick, ...props }: any) {
  return (
    <button
      className={`${classNames} btn ${styles.button}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
