const SectionHeader = ({ index, label, title, subtitle }) => {
  return (
    <div className="mb-14 md:mb-16">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs text-[#94A3B8] tracking-wider">
          {index}
        </span>
        <span className="h-px w-8 bg-[rgba(148,163,184,0.25)]" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#94A3B8]">
          {label}
        </span>
      </div>

      <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#F5F5F5] leading-[1.15]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-[#94A3B8] max-w-xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
