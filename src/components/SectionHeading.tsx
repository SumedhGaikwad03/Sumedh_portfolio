interface SectionHeadingProps {
  id: string;
  title: string;
}

export default function SectionHeading({ id, title }: SectionHeadingProps) {
  return (
    <div className="flex items-baseline gap-4">
      <h2
        id={id}
        className="font-sans text-[22px] md:text-[26px] font-semibold tracking-[-0.025em] leading-[1.2] text-text shrink-0"
      >
        {title}
      </h2>
      <div aria-hidden="true" className="h-px flex-1 bg-border self-center" />
    </div>
  );
}
