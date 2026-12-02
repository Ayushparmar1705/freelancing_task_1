/**
 * Reusable max-width page container.
 */
export default function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-[16px] sm:px-[40px] ${className}`.trim()}>
      {children}
    </div>
  );
}
