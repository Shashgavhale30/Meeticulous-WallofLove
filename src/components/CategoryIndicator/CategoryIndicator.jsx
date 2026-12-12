export default function CategoryIndicator({
  categories,
  activeIndex,
  onSelectCategory,
  countsByCategory,
}) {
  return (
    <>
      {/* Desktop Vertical Rail Indicator */}
      <nav
        aria-label="Testimonial categories"
        className="hidden lg:flex lg:flex-col lg:justify-center lg:gap-1.5"
      >
        <p className="mb-1 px-2 text-[10px] font-bold uppercase tracking-wider text-[#6B524F]">
          Categories
        </p>
        {categories.map((cat, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(index)}
              aria-current={isActive ? 'step' : undefined}
              className={`group flex min-h-[40px] items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] ${
                isActive
                  ? 'bg-[#FBE3E8] text-[#960D32] shadow-2xs'
                  : 'text-[#6B524F] hover:bg-white hover:text-[#2B0A14]'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'scale-110 bg-[#960D32] ring-4 ring-[#960D32]/15'
                      : 'border-2 border-[#D9C4C0] bg-transparent group-hover:border-[#960D32]/60'
                  }`}
                />
                <span
                  className={`text-xs leading-snug ${
                    isActive ? 'font-bold text-[#960D32]' : 'font-medium'
                  }`}
                >
                  {cat.label}
                </span>
              </span>

              <span
                className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                  isActive
                    ? 'bg-[#960D32] text-white'
                    : 'bg-[#F5ECEA] text-[#6B524F]'
                }`}
              >
                {countsByCategory?.[cat.id] ?? 0}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Mobile / Tablet Compact Indicator Strip */}
      <nav
        aria-label="Testimonial categories"
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 lg:hidden"
      >
        {categories.map((cat, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(index)}
              aria-current={isActive ? 'step' : undefined}
              className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full px-3 text-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#960D32] ${
                isActive
                  ? 'bg-[#960D32] font-semibold text-white shadow-xs'
                  : 'border border-[#E8CED4] bg-white font-medium text-[#432A2E] hover:border-[#960D32]/40'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${
                  isActive ? 'bg-[#FF9FB0]' : 'border border-[#B39A96]'
                }`}
              />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
