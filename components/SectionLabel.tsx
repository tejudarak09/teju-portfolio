interface SectionLabelProps {
  children: React.ReactNode;
}

export default function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-tealdeep">
      <span className="h-px w-8 bg-teal" aria-hidden="true" />
      {children}
    </p>
  );
}
