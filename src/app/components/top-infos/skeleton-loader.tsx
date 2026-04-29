export function SkeletonLoader() {
  return (
    <div className="space-y-6">
      <div className="skeleton h-[380px] rounded-[20px]"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="space-y-3">
            <div className="skeleton h-[180px] rounded-[16px]"></div>
            <div className="skeleton h-4 w-3/4 rounded"></div>
            <div className="skeleton h-4 w-full rounded"></div>
            <div className="skeleton h-3 w-1/2 rounded"></div>
          </div>
        ))}
      </div>

      <style>{`
        .skeleton {
          background: linear-gradient(
            90deg,
            rgba(67, 35, 115, 0.3) 25%,
            rgba(90, 48, 144, 0.5) 50%,
            rgba(67, 35, 115, 0.3) 75%
          );
          background-size: 1200px 100%;
          animation: shimmer 1.5s infinite;
        }

        @keyframes shimmer {
          0% {
            background-position: -600px 0;
          }
          100% {
            background-position: 600px 0;
          }
        }
      `}</style>
    </div>
  );
}
