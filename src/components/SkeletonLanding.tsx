import Skeleton from './Skeleton';

export default function SkeletonLanding() {
  return (
    <div className="bg-dark-bg min-h-screen p-6 space-y-24 pt-32">
      {/* Hero Skeleton */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <Skeleton className="w-48 h-8" />
          <Skeleton className="w-full h-24" />
          <Skeleton className="w-3/4 h-6" />
          <div className="flex gap-4">
            <Skeleton className="w-40 h-14" />
            <Skeleton className="w-40 h-14" />
          </div>
        </div>
        <Skeleton className="w-full h-[400px]" />
      </div>

      {/* Desire Skeleton */}
      <div className="max-w-7xl mx-auto space-y-8">
        <Skeleton className="w-full h-64" />
      </div>

      {/* Showcase Skeleton */}
      <div className="max-w-7xl mx-auto space-y-12">
        <Skeleton className="w-64 h-12 mx-auto" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Skeleton className="h-80" />
          <Skeleton className="h-80" />
          <Skeleton className="h-80" />
        </div>
      </div>
    </div>
  );
}
