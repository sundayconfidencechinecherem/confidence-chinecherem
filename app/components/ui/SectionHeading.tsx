interface SectionHeadingProps {
  number: string;
  title: string;
}

export default function SectionHeading({ title }: SectionHeadingProps) {
  return (
    <div className="flex items-center gap-4 text-lightest-slate text-2xl font-semibold font-mono mb-8">
   
      <h2 className="text-lightest-slate text-2xl font-semibold">{title}</h2>
      <span className="hidden md:block h-px w-32 bg-lightest-navy ml-4" />
    </div>
  );
}