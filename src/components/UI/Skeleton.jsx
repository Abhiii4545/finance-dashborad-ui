export default function Skeleton({ className = '', width, height }) {
  return (
    <div
      className={`skeleton ${className}`}
      style={{ width: width || '100%', height: height || '20px' }}
    />
  );
}

export function ChartSkeleton({ height = 300 }) {
  return (
    <div className="card p-5">
      <Skeleton width="35%" height="14px" className="mb-1.5" />
      <Skeleton width="20%" height="11px" className="mb-5" />
      <Skeleton width="100%" height={`${height}px`} />
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="card p-5">
      <Skeleton width="50%" height="10px" className="mb-3" />
      <Skeleton width="70%" height="28px" className="mb-2" />
      <Skeleton width="35%" height="10px" className="mb-3" />
      <Skeleton width="100%" height="32px" />
    </div>
  );
}

export function TableRowSkeleton() {
  return (
    <div className="flex items-center gap-4 py-3 px-4 border-b border-white/[0.03]">
      <Skeleton width="70px" height="13px" />
      <Skeleton width="110px" height="13px" />
      <Skeleton width="60px" height="13px" />
      <Skeleton width="50px" height="20px" />
      <Skeleton width="70px" height="13px" />
    </div>
  );
}
