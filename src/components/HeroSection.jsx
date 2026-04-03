import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HeroSection({ onExplore, onCartOpen }) {
  return (
    <section id="inicio" className="relative overflow-hidden px-5 pb-12 pt-8 md:px-8 md:pb-20 md:pt-12">
      <div className="hero-shell mx-auto grid max-w-7xl gap-8 rounded-[2rem] p-5 md:grid-cols-[1.1fr_0.9fr] md:p-8 lg:items-center lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="relative z-10"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-navy)]/10 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-navy)]">
            <Sparkles size={14} />
            Summer vibes desde Panamá
          </span>

          <h1 className="max-w-xl font-display text-5xl leading-none text-[var(--color-navy)] md:text-7xl">
            Joyas con alma de mar
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-[var(--color-navy)]/72 md:text-lg">
            Bisutería artesanal con cuarzos, perlas, ojos turcos y detalles que capturan la
            calma del verano. Diseñada para sentirse ligera, bohemia y especial.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-coral)] px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-[var(--color-coral)]/30 transition hover:-translate-y-0.5 hover:bg-[var(--color-coral-strong)]"
            >
              Ver colección
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              onClick={onCartOpen}
              className="inline-flex items-center justify-center rounded-full border border-[var(--color-navy)]/15 bg-white/70 px-6 py-3 text-sm font-semibold text-[var(--color-navy)] transition hover:border-[var(--color-turquoise)] hover:text-[var(--color-turquoise-strong)]"
            >
              Revisar carrito
            </button>
          </div>

          <div className="mt-10 grid max-w-lg gap-4 sm:grid-cols-3">
            {[
              ['Hecho a mano', 'Piezas armadas una a una'],
              ['Pagos locales', 'Yappy o ACH al instante'],
              ['Entrega flexible', 'Envío por zonas o recogido'],
            ].map(([title, copy]) => (
              <div key={title} className="rounded-[1.5rem] border border-white/70 bg-white/65 p-4 shadow-lg shadow-[var(--color-navy)]/5 backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-coral)]">
                  {title}
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--color-navy)]/75">{copy}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute -right-6 top-8 hidden h-28 w-28 rounded-full bg-[var(--color-coral)]/20 blur-3xl md:block" />
          <div className="absolute -left-2 bottom-4 hidden h-32 w-32 rounded-full bg-[var(--color-turquoise)]/30 blur-3xl md:block" />

          <div className="relative overflow-hidden rounded-[2rem] bg-[var(--color-navy)] p-3 shadow-2xl shadow-[var(--color-navy)]/15">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_45%)]" />
            <img
              src="/images/product-langosta.png"
              alt="Collar Langosta de Ukiyo"
              className="h-[440px] w-full rounded-[1.5rem] object-cover object-center md:h-[580px]"
            />

            <div className="absolute inset-x-8 bottom-8 rounded-[1.75rem] border border-white/15 bg-[rgba(9,27,77,0.72)] p-5 text-white backdrop-blur-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-sand)]/80">
                cápsula destacada
              </p>
              <p className="mt-2 font-display text-3xl">Colección Costa Serena</p>
              <p className="mt-2 max-w-sm text-sm leading-6 text-white/75">
                Perlas, coral, turquesa y amuletos costeros para looks de playa, ciudad o sunset.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
