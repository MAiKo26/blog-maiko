import Link from "next/link";
import { slug } from "github-slugger";
interface Props {
  text: string;
}

const Tag = ({ text }: Props) => {
  return (
    <Link
      href={`/tags/${slug(text)}`}
      className="text-primary-500 hover:text-primary-600 font-mono text-xs lowercase transition-colors"
    >
      #{text.split(" ").join("-")}
    </Link>
  );
};

export default Tag;
