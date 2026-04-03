import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { formatCurrency } from '../lib/format';

const accents = {
  coral: 'from-[var(--color-coral)]/15 to-transparent',
  turquoise: 'from-[var(--color-turquoise)]/20 to-transparent',
  navy: 'from-[var(--color-navy)]/12 to-transparent',
};

export default function ProductCard({ product, onAdd }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-[2rem] border border-white/80 bg-white/75 shadow-xl shadow-[var(--color-navy)]/6 backdrop-blur"
    >
      <div className={`relative aspect-[4/5] overflow-hidden bg-gradient-to-b ${accents[product.accent]}`}>
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="rounded-full bg-[rgba(253,251,247,0.9)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-navy)]">
            {product.category}
          </span>
          <span className="rounded-full bg-[var(--color-navy)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
            {product.badge}
          </span>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-3xl leading-none text-[var(--color-navy)]">{product.name}</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--color-navy)]/72">{product.description}</p>
          </div>
          <p className="shrink-0 text-lg font-semibold text-[var(--color-navy)]">
            {formatCurrency(product.price)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onAdd(product)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-navy)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-coral)]"
        >
          <Plus size={16} />
          Agregar al carrito
        </button>
      </div>
    </motion.article>
  );
}
