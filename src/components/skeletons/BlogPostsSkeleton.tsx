export const BlogPostsSkeleton = ({ count = 20 }) => {
  return (
    <div className="divide-border divide-y">
      <div className="border-border flex items-baseline justify-between border-b pt-10 pb-3">
        <div className="bg-field h-3 w-24 animate-pulse" />
        <div className="bg-field h-3 w-16 animate-pulse" />
      </div>
      <ul className="divide-border divide-y">
        {[...Array(count)].map((_, index) => (
          <li key={index} className="py-10">
            <article className="grid gap-3 xl:grid-cols-[10rem_minmax(0,1fr)] xl:gap-10">
              <div className="bg-field h-4 w-28 animate-pulse" />
              <div className="space-y-4">
                <div className="bg-field h-7 w-3/4 animate-pulse" />
                <div className="flex gap-3">
                  {[...Array(3)].map((_, tagIndex) => (
                    <div
                      key={tagIndex}
                      className="bg-field h-4 w-14 animate-pulse"
                    />
                  ))}
                </div>
                <div className="space-y-2">
                  <div className="bg-field h-4 w-full animate-pulse" />
                  <div className="bg-field h-4 w-2/3 animate-pulse" />
                </div>
                <div className="bg-field h-4 w-24 animate-pulse" />
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
};
