import { motion } from 'framer-motion';
import { LogIn, ShoppingBag, UserRound } from 'lucide-react';

const navItems = ['Mujeres', 'Hombres', 'Niños'];

export default function Header({
  onCartOpen,
  onProfileOpen,
  cartCount,
  customerName,
  customerEmail,
  isAuthenticated,
}) {
  const accountLabel = customerName || customerEmail?.split('@')[0] || 'Ingresar';

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-40 border-b border-white/60 bg-[rgba(253,251,247,0.78)] backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <nav className="hidden min-w-0 items-center gap-5 text-sm font-medium text-[var(--color-navy)] lg:flex">
          {navItems.map((item) => (
            <a key={item} href="#catalogo" className="transition hover:text-[var(--color-coral)]">
              {item}
            </a>
          ))}
        </nav>

        <a href="#inicio" className="mx-auto shrink-0 lg:mx-0">
          <img
            src="/images/logo-blue.jpg"
            alt="Ukiyo Joyería"
            className="h-[4.75rem] w-auto max-w-[220px] object-contain md:h-20 md:max-w-[260px]"
          />
        </a>

        <div className="flex items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={onProfileOpen}
            className="hidden items-center gap-2 rounded-full border border-[var(--color-navy)]/15 px-4 py-2 text-sm font-semibold text-[var(--color-navy)] transition hover:border-[var(--color-coral)] hover:text-[var(--color-coral)] md:flex"
          >
            {isAuthenticated || customerName ? <UserRound size={16} /> : <LogIn size={16} />}
            {accountLabel}
          </button>

          <button
            type="button"
            onClick={onCartOpen}
            className="relative inline-flex items-center gap-2 rounded-full bg-[var(--color-navy)] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[var(--color-navy)]/10 transition hover:-translate-y-0.5 hover:bg-[var(--color-coral)]"
          >
            <ShoppingBag size={16} />
            Carrito
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-[var(--color-navy)]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
