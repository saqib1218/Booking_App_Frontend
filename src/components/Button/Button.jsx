export default function Button({ children, variant = 'primary', ...props }) {
  const base = 'inline-flex items-center justify-center rounded px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
  const styles = {
    primary: 'bg-sky-600 text-white hover:bg-sky-500 focus:ring-sky-600',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-400',
    ghost: 'bg-transparent text-sky-600 hover:bg-sky-50 focus:ring-sky-600'
  };
  const cls = `${base} ${styles[variant] ?? styles.primary}`;
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
