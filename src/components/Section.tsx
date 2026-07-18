/** 通用区块标题组件 */

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-10">
      <h2 className="text-2xl md:text-3xl font-bold text-ink tracking-widest">{title}</h2>
      {subtitle && <p className="mt-3 text-ink/50 text-sm tracking-wide">{subtitle}</p>}
      <div className="mt-4 mx-auto w-12 h-px bg-gold" />
    </div>
  );
}
