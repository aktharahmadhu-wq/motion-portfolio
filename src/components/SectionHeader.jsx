import { motion } from 'framer-motion';

export default function SectionHeader({
  number,
  eyebrow,
  title,
  accent,
  subtitle,
  align = 'left',
  rightSlot = null,
}) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 sm:mb-12 ${
        isCentered
          ? 'text-center max-w-3xl mx-auto'
          : 'flex flex-col md:flex-row md:items-end justify-between gap-6'
      }`}
    >
      <div className={isCentered ? 'w-full' : 'max-w-2xl'}>
        <div
          className={`inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/30 bg-[#101010]/85 backdrop-blur-md px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E6C76A] ${
            isCentered ? 'mx-auto' : ''
          }`}
        >
          {number && (
            <span className="font-mono text-[#F5D76E]">{number}</span>
          )}
          {number && <span className="text-[#D4AF37]/50">/</span>}
          <span>{eyebrow}</span>
        </div>

        <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#F5F5F5] leading-tight">
          {title}{' '}
          {accent && <span className="animate-gradient-text">{accent}</span>}
        </h2>

        {subtitle && (
          <p className="mt-3 text-sm sm:text-base text-[#A6A6A6] leading-relaxed">
            {subtitle}
          </p>
        )}

        {/* Thin Metallic Gold Divider / Underline */}
        <div
          className={`mt-5 flex items-center gap-2 ${
            isCentered ? 'justify-center' : 'justify-start'
          }`}
        >
          <span className="h-[2px] w-16 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D76E] to-[#D4AF37]/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#F5D76E] shadow-[0_0_8px_rgba(245,215,110,0.8)]" />
          <span className="h-px flex-1 max-w-[180px] bg-gradient-to-r from-[#D4AF37]/35 to-transparent" />
        </div>
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </motion.div>
  );
}
