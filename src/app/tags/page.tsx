import Tag from "@/components/Tag";
import { genPageMetadata } from "@/app/seo";
import { countingTags } from "@/lib/utils";
import { getAllFrontMatters } from "@/lib/actions";

export const metadata = genPageMetadata({
  title: "Tags",
  description: "Things I blog about",
});

export default async function Page() {
  const tagData = countingTags(await getAllFrontMatters());
  const tagCounts = tagData as Record<string, number>;
  const tagKeys = Object.keys(tagCounts);
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a]);
  return (
    <div className="pt-10">
      <header className="border-border border-b pb-6">
        <p className="text-primary-500 font-mono text-[11px] tracking-[0.08em] uppercase">
          // index
        </p>
        <h1 className="text-foreground mt-3 font-sans text-3xl leading-tight font-semibold tracking-[-0.025em] sm:text-4xl">
          Topics
        </h1>
        <p className="text-muted-foreground mt-3 max-w-xl text-[15px] leading-relaxed">
          Everything I have written about, grouped by tag.
        </p>
      </header>
      <div className="max-w-2xl py-8">
        {tagKeys.length === 0 && (
          <p className="text-muted-foreground font-mono text-sm">
            No tags found.
          </p>
        )}
        <ul>
          {sortedTags.map((t) => (
            <li
              key={t}
              className="border-border flex items-baseline justify-between border-b py-3"
            >
              <Tag text={t} />
              <span className="text-muted-foreground font-mono text-[11px]">
                {tagCounts[t]} {tagCounts[t] === 1 ? "post" : "posts"}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
