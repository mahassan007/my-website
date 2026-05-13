import clsx from 'clsx';

function GlassCard({ children, className }) {
  return <div className={clsx('glass-panel rounded-3xl p-5', className)}>{children}</div>;
}

export default GlassCard;
