export default function LoadingSpinner({ fullScreen = false, size = 'md' }) {
  const sizes = { sm: 'loading-sm', md: 'loading-md', lg: 'loading-lg' };
  const spinner = <span className={`loading loading-spinner ${sizes[size]} text-primary`} />;
  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-base-100 z-50">
        <div className="flex flex-col items-center gap-3">
          {spinner}
          <p className="text-base-content/50 text-sm">Loading…</p>
        </div>
      </div>
    );
  }
  return <div className="flex justify-center py-8">{spinner}</div>;
}
