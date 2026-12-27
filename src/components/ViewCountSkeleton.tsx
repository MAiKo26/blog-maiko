function ViewCountSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <div className="bg-field h-2 w-full animate-pulse rounded-full"></div>
      <div>
        <div className="bg-field h-2 w-full max-w-10 animate-pulse rounded-full"></div>
        <div className="bg-field h-2 w-full max-w-10 animate-pulse rounded-full"></div>
      </div>
    </div>
  );
}
export default ViewCountSkeleton;
