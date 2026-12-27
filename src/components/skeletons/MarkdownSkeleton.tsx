export const MarkdownSkeleton = () => {
  return (
    <div className="animate-pulse space-y-4">
      {[...Array(10)].map((_, index) => (
        <div key={index} className="space-y-2">
          <div className="bg-field h-4 w-full" />
          <div className="bg-field h-4 w-11/12" />
          {index % 3 === 0 && <div className="bg-field h-40 w-full" />}
        </div>
      ))}
    </div>
  );
};
