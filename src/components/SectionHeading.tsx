interface SectionHeadingProps {
  id: string;
  title: string;
}

export default function SectionHeading({ id, title }: SectionHeadingProps) {
  return (
    <div className="flex items-baseline gap-4">
      <h2
        id={id}
        className="font-serif text-[26px] md:text-[32px] font-normal tracking-[-0.02em] leading-[1.2] text-text shrink-0"
      >
        {title}
      </h2>
      <div aria-hidden="true" className="h-px flex-1 bg-border self-center" />
    </div>
  );
}
