interface SectionHeadingProps {
  id: string;
  index: string;
  title: string;
}

export default function SectionHeading({ id, index, title }: SectionHeadingProps) {
  return (
    <div className="flex items-baseline gap-3">
      <span
        aria-hidden="true"
        className="font-mono text-[13px] font-medium tracking-[0.12em] text-accent shrink-0"
      >
        {index}
      </span>
      <h2
        id={id}
        className="font-sans text-[26px] md:text-[30px] font-semibold tracking-[-0.025em] leading-[1.2] text-accent shrink-0"
      >
        {title}
      </h2>
      <div aria-hidden="true" className="h-px flex-1 bg-border self-center ml-2" />
    </div>
  );
}
