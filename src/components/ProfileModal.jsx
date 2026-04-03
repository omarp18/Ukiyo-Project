import { AnimatePresence, motion } from 'framer-motion';
import {
  Cloud,
  LoaderCircle,
  LogIn,
  LogOut,
  Save,
  ShieldCheck,
  UserRound,
  UserRoundPlus,
  X,
} from 'lucide-react';

const syncLabels = {
  idle: 'Sin cambios pendientes',
  loading: 'Cargando tu sesión',
  saving: 'Sincronizando carrito',
  saved: 'Carrito sincronizado',
  error: 'Error al sincronizar',
};

export default function ProfileModal({
  isOpen,
  profile,
  setProfile,
  onClose,
  onSave,
  session,
  isSupabaseConfigured,
  authMode,
  setAuthMode,
  authForm,
  setAuthForm,
  onAuthSubmit,
  onSignOut,
  authPending,
  authError,
  syncState,
}) {
  function updateField(field, value) {
    setProfile((current) => ({ ...current, [field]: value }));
  }

  function updateAuthField(field, value) {
    setAuthForm((current) => ({ ...current, [field]: value }));
  }

  const isAuthenticated = Boolean(session?.user);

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
            className="fixed inset-0 z-50 bg-[rgba(9,27,77,0.3)] backdrop-blur-sm"
            aria-label="Cerrar cuenta"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.98 }}
            className="fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[2rem] border border-white/70 bg-[var(--color-sand)] p-6 shadow-2xl shadow-[var(--color-navy)]/12"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-coral)]">
                  Cuenta Ukiyo
                </p>
                <h2 className="mt-2 font-display text-4xl text-[var(--color-navy)]">
                  Sesión y carrito sincronizado
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--color-navy)]/68">
                  Aquí el cliente puede iniciar sesión de verdad y recuperar su carrito en otros
                  dispositivos usando Supabase.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[var(--color-navy)]/10 p-2 text-[var(--color-navy)] transition hover:border-[var(--color-coral)] hover:text-[var(--color-coral)]"
              >
                <X size={18} />
              </button>
            </div>

            {!isSupabaseConfigured ? (
              <div className="mt-6 rounded-[1.5rem] border border-dashed border-[var(--color-coral)]/35 bg-white/65 p-5">
                <p className="text-sm font-semibold text-[var(--color-navy)]">
                  Modo local activo
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--color-navy)]/72">
                  Aun no hay claves de Supabase configuradas. El perfil y el carrito siguen
                  guardándose localmente, pero no se sincronizan entre dispositivos hasta que
                  agregues `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
                </p>
              </div>
            ) : null}

            <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[1.75rem] border border-white/70 bg-white/70 p-5 shadow-lg shadow-[var(--color-navy)]/5">
                {isAuthenticated ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-full bg-[var(--color-turquoise)]/20 p-3 text-[var(--color-turquoise-strong)]">
                        <ShieldCheck size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[var(--color-navy)]">
                          Sesión iniciada
                        </p>
                        <p className="text-sm text-[var(--color-navy)]/65">{session.user.email}</p>
                      </div>
                    </div>

                    <div className="rounded-[1.25rem] border border-[var(--color-navy)]/8 bg-[var(--color-sand-strong)] p-4">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-navy)]">
                        <Cloud size={16} />
                        {syncLabels[syncState]}
                      </div>
                      <p className="mt-2 text-sm leading-6 text-[var(--color-navy)]/68">
                        Cada cambio en carrito, datos de cliente o checkout se guarda en la nube.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={onSignOut}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--color-navy)]/12 px-5 py-3 text-sm font-semibold text-[var(--color-navy)] transition hover:border-[var(--color-coral)] hover:text-[var(--color-coral)]"
                    >
                      <LogOut size={16} />
                      Cerrar sesión
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="inline-flex rounded-full border border-[var(--color-navy)]/10 bg-[var(--color-sand-strong)] p-1">
                      {[
                        ['signin', 'Entrar'],
                        ['signup', 'Crear cuenta'],
                      ].map(([mode, label]) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setAuthMode(mode)}
                          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                            authMode === mode
                              ? 'bg-[var(--color-navy)] text-white'
                              : 'text-[var(--color-navy)]/72'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-3">
                      <label className="space-y-2">
                        <span className="text-sm font-semibold text-[var(--color-navy)]">Email</span>
                        <input
                          type="email"
                          value={authForm.email}
                          onChange={(event) => updateAuthField('email', event.target.value)}
                          placeholder="cliente@correo.com"
                          className="w-full rounded-[1.2rem] border border-[var(--color-navy)]/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--color-coral)]"
                        />
                      </label>

                      <label className="space-y-2">
                        <span className="text-sm font-semibold text-[var(--color-navy)]">
                          Contraseña
                        </span>
                        <input
                          type="password"
                          value={authForm.password}
                          onChange={(event) => updateAuthField('password', event.target.value)}
                          placeholder="Mínimo 6 caracteres"
                          className="w-full rounded-[1.2rem] border border-[var(--color-navy)]/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--color-coral)]"
                        />
                      </label>
                    </div>

                    {authError ? (
                      <div className="rounded-[1.2rem] border border-[var(--color-coral)]/25 bg-[var(--color-coral)]/8 px-4 py-3 text-sm text-[var(--color-navy)]">
                        {authError}
                      </div>
                    ) : null}

                    <button
                      type="button"
                      onClick={onAuthSubmit}
                      disabled={authPending || !isSupabaseConfigured}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-navy)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-coral)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {authPending ? <LoaderCircle className="animate-spin" size={16} /> : null}
                      {authMode === 'signin' ? <LogIn size={16} /> : <UserRoundPlus size={16} />}
                      {authMode === 'signin' ? 'Iniciar sesión' : 'Crear cuenta'}
                    </button>

                    <p className="text-sm leading-6 text-[var(--color-navy)]/68">
                      Después de entrar, el carrito se guarda en la nube y puede recuperarse desde
                      otro teléfono o laptop.
                    </p>
                  </div>
                )}
              </div>

              <div className="rounded-[1.75rem] border border-white/70 bg-white/70 p-5 shadow-lg shadow-[var(--color-navy)]/5">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-[var(--color-coral)]/14 p-3 text-[var(--color-coral)]">
                    <UserRound size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-navy)]">
                      Datos automáticos del pedido
                    </p>
                    <p className="text-sm text-[var(--color-navy)]/65">
                      Se rellenan en checkout y en el mensaje de WhatsApp.
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <label className="space-y-2">
                    <span className="text-sm font-semibold text-[var(--color-navy)]">Nombre</span>
                    <input
                      value={profile.name}
                      onChange={(event) => updateField('name', event.target.value)}
                      placeholder="Tu nombre"
                      className="w-full rounded-[1.2rem] border border-[var(--color-navy)]/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--color-coral)]"
                    />
                  </label>

                  <label className="space-y-2">
                    <span className="text-sm font-semibold text-[var(--color-navy)]">WhatsApp</span>
                    <input
                      value={profile.whatsapp}
                      onChange={(event) => updateField('whatsapp', event.target.value)}
                      placeholder="6xxx-xxxx"
                      className="w-full rounded-[1.2rem] border border-[var(--color-navy)]/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--color-coral)]"
                    />
                  </label>

                  <label className="space-y-2">
                    <span className="text-sm font-semibold text-[var(--color-navy)]">Email de contacto</span>
                    <input
                      value={profile.email}
                      onChange={(event) => updateField('email', event.target.value)}
                      placeholder="correo@ejemplo.com"
                      className="w-full rounded-[1.2rem] border border-[var(--color-navy)]/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--color-coral)]"
                    />
                  </label>

                  <label className="space-y-2">
                    <span className="text-sm font-semibold text-[var(--color-navy)]">Zona</span>
                    <input
                      value={profile.zone}
                      onChange={(event) => updateField('zone', event.target.value)}
                      placeholder="Costa del Este, Obarrio..."
                      className="w-full rounded-[1.2rem] border border-[var(--color-navy)]/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--color-coral)]"
                    />
                  </label>
                </div>

                <button
                  type="button"
                  onClick={onSave}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-coral)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-coral-strong)]"
                >
                  <Save size={16} />
                  Guardar datos del cliente
                </button>
              </div>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
