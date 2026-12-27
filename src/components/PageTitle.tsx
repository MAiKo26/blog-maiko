import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function PageTitle({ children }: Props) {
  return (
    <h1 className="text-foreground font-sans text-3xl leading-[1.08] font-semibold tracking-[-0.025em] sm:text-4xl md:text-5xl">
      {children}
    </h1>
  );
}
