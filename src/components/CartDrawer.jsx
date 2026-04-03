import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import CheckoutForm from './CheckoutForm';
import { formatCurrency } from '../lib/format';

export default function CartDrawer({
  isOpen,
  items,
  subtotal,
  shippingCost,
  total,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  paymentMethod,
  setPaymentMethod,
  deliveryMethod,
  setDeliveryMethod,
  customerProfile,
  setCustomerProfile,
  note,
  setNote,
  onCheckout,
}) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[rgba(9,27,77,0.32)] backdrop-blur-sm"
            aria-label="Cerrar carrito"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 230, damping: 26 }}
            className="fixed right-0 top-0 z-50 flex h-screen w-full max-w-xl flex-col overflow-hidden border-l border-white/50 bg-[var(--color-sand)] shadow-2xl shadow-[var(--color-navy)]/15"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-navy)]/8 px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-coral)]">
                  Tu selección
                </p>
                <h2 className="mt-2 font-display text-3xl text-[var(--color-navy)]">Carrito</h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[var(--color-navy)]/10 p-2 text-[var(--color-navy)] transition hover:border-[var(--color-coral)] hover:text-[var(--color-coral)]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center rounded-[2rem] border border-dashed border-[var(--color-navy)]/12 bg-white/60 p-8 text-center">
                  <ShoppingBag className="text-[var(--color-turquoise-strong)]" size={28} />
                  <h3 className="mt-4 font-display text-3xl text-[var(--color-navy)]">
                    Tu carrito está vacío
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-[var(--color-navy)]/65">
                    Agrega alguna pieza para armar el pedido y generar el mensaje automático por
                    WhatsApp.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-[1.75rem] border border-white bg-white/80 p-4 shadow-lg shadow-[var(--color-navy)]/5"
                    >
                      <div className="flex gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-24 w-20 rounded-[1.25rem] object-cover"
                        />

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="font-display text-2xl leading-none text-[var(--color-navy)]">
                                {item.name}
                              </h3>
                              <p className="mt-2 text-sm text-[var(--color-navy)]/65">
                                {item.category}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemove(item.id)}
                              className="rounded-full p-2 text-[var(--color-navy)]/55 transition hover:bg-[var(--color-coral)]/10 hover:text-[var(--color-coral)]"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-3">
                            <div className="inline-flex items-center gap-3 rounded-full border border-[var(--color-navy)]/10 bg-[var(--color-sand-strong)] px-3 py-2">
                              <button
                                type="button"
                                onClick={() => onDecrease(item.id)}
                                className="text-[var(--color-navy)]"
                              >
                                <Minus size={15} />
                              </button>
                              <span className="min-w-5 text-center text-sm font-semibold text-[var(--color-navy)]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onIncrease(item.id)}
                                className="text-[var(--color-navy)]"
                              >
                                <Plus size={15} />
                              </button>
                            </div>
                            <p className="text-sm font-semibold text-[var(--color-navy)]">
                              {formatCurrency(item.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="rounded-[1.75rem] bg-[var(--color-navy)] px-5 py-4 text-white">
                    <div className="flex items-center justify-between text-sm text-white/70">
                      <span>Subtotal</span>
                      <span>{formatCurrency(subtotal)}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-sm text-white/70">
                      <span>Entrega</span>
                      <span>{shippingCost === 0 ? 'Gratis' : formatCurrency(shippingCost)}</span>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-4">
                      <span className="font-display text-2xl">Total</span>
                      <span className="text-lg font-semibold">{formatCurrency(total)}</span>
                    </div>
                  </div>

                  <CheckoutForm
                    paymentMethod={paymentMethod}
                    setPaymentMethod={setPaymentMethod}
                    deliveryMethod={deliveryMethod}
                    setDeliveryMethod={setDeliveryMethod}
                    customerProfile={customerProfile}
                    setCustomerProfile={setCustomerProfile}
                    note={note}
                    setNote={setNote}
                    shippingCost={shippingCost}
                    disabled={items.length === 0}
                    onSubmit={onCheckout}
                  />
                </div>
              )}
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
