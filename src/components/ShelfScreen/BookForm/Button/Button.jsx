import './Button.css';

export default function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false,
}) {
  const cls = `btn${variant === 'ghost' ? ' ghost' : ''}${className ? ' ' + className : ''}`;
  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled}>
      {children}
    </button>
  );
}