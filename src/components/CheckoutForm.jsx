import { paymentMethods, deliveryOptions } from '../data/products';
import { formatCurrency } from '../lib/format';

export default function CheckoutForm({
  paymentMethod,
  setPaymentMethod,
  deliveryMethod,
  setDeliveryMethod,
  customerProfile,
  setCustomerProfile,
  note,
  setNote,
  shippingCost,
  disabled,
  onSubmit,
}) {
  function updateProfile(field, value) {
    setCustomerProfile((current) => ({ ...current, [field]: value }));
  }

  return (
    <div className="mt-6 space-y-6 rounded-[1.75rem] border border-[var(--color-navy)]/8 bg-[var(--color-sand-strong)] p-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-coral)]">
          Checkout Panamá
        </p>
        <h3 className="mt-2 font-display text-3xl text-[var(--color-navy)]">Confirma tu pedido</h3>
      </div>

      <div className="space-y-3">
        <p className="text-sm font-semibold text-[var(--color-navy)]">Método de pago</p>
        <div className="grid gap-3">
          {paymentMethods.map((method) => {
            const isActive = paymentMethod === method.id;
            return (
              <button
                key={method.id}
                type="button"
                onClick={() => setPaymentMethod(method.id)}
                className={`rounded-[1.25rem] border px-4 py-3 text-left transition ${
                  isActive
                    ? 'border-[var(--color-coral)] bg-white shadow-md'
                    : 'border-[var(--color-navy)]/10 bg-white/65 hover:border-[var(--color-turquoise)]'
                }`}
              >
                <p className="font-semibold text-[var(--color-navy)]">{method.label}</p>
                <p className="mt-1 text-sm text-[var(--color-navy)]/65">{method.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-sm font-semibold text-[var(--color-navy)]">Método de entrega</p>
        <div className="grid gap-3">
          {deliveryOptions.map((option) => {
            const isActive = deliveryMethod === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setDeliveryMethod(option.id)}
                className={`rounded-[1.25rem] border px-4 py-3 text-left transition ${
                  isActive
                    ? 'border-[var(--color-turquoise-strong)] bg-white shadow-md'
                    : 'border-[var(--color-navy)]/10 bg-white/65 hover:border-[var(--color-coral)]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-[var(--color-navy)]">{option.label}</p>
                  <span className="text-sm font-semibold text-[var(--color-navy)]">
                    {option.price === 0 ? 'Gratis' : formatCurrency(option.price)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[var(--color-navy)]/65">{option.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-sm font-semibold text-[var(--color-navy)]">Datos del cliente</p>
        <div className="grid gap-3 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm text-[var(--color-navy)]/72">Nombre</span>
            <input
              value={customerProfile.name}
              onChange={(event) => updateProfile('name', event.target.value)}
              placeholder="Tu nombre"
              className="w-full rounded-[1.25rem] border border-[var(--color-navy)]/10 bg-white px-4 py-3 text-sm text-[var(--color-navy)] outline-none transition placeholder:text-[var(--color-navy)]/35 focus:border-[var(--color-coral)]"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm text-[var(--color-navy)]/72">WhatsApp</span>
            <input
              value={customerProfile.whatsapp}
              onChange={(event) => updateProfile('whatsapp', event.target.value)}
              placeholder="6xxx-xxxx"
              className="w-full rounded-[1.25rem] border border-[var(--color-navy)]/10 bg-white px-4 py-3 text-sm text-[var(--color-navy)] outline-none transition placeholder:text-[var(--color-navy)]/35 focus:border-[var(--color-coral)]"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm text-[var(--color-navy)]/72">Email</span>
            <input
              value={customerProfile.email}
              onChange={(event) => updateProfile('email', event.target.value)}
              placeholder="correo@ejemplo.com"
              className="w-full rounded-[1.25rem] border border-[var(--color-navy)]/10 bg-white px-4 py-3 text-sm text-[var(--color-navy)] outline-none transition placeholder:text-[var(--color-navy)]/35 focus:border-[var(--color-coral)]"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm text-[var(--color-navy)]/72">Zona</span>
            <input
              value={customerProfile.zone}
              onChange={(event) => updateProfile('zone', event.target.value)}
              placeholder="Paitilla, Obarrio, Arraiján..."
              className="w-full rounded-[1.25rem] border border-[var(--color-navy)]/10 bg-white px-4 py-3 text-sm text-[var(--color-navy)] outline-none transition placeholder:text-[var(--color-navy)]/35 focus:border-[var(--color-coral)]"
            />
          </label>
        </div>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-semibold text-[var(--color-navy)]">Notas del pedido</span>
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Ejemplo: deseo coordinar entrega mañana o pagar por Yappy al confirmar."
          rows={4}
          className="w-full rounded-[1.25rem] border border-[var(--color-navy)]/10 bg-white px-4 py-3 text-sm text-[var(--color-navy)] outline-none transition placeholder:text-[var(--color-navy)]/35 focus:border-[var(--color-coral)]"
        />
      </label>

      <div className="rounded-[1.25rem] border border-dashed border-[var(--color-navy)]/12 bg-white/60 p-4 text-sm text-[var(--color-navy)]/75">
        El costo actual de entrega es <strong>{shippingCost === 0 ? 'Gratis' : formatCurrency(shippingCost)}</strong>.
        Puedes cambiarlo antes de abrir WhatsApp.
      </div>

      <button
        type="button"
        onClick={onSubmit}
        disabled={disabled}
        className="inline-flex w-full items-center justify-center rounded-full bg-[var(--color-coral)] px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-[var(--color-coral)]/25 transition hover:bg-[var(--color-coral-strong)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        Pedir por WhatsApp
      </button>
    </div>
  );
}
