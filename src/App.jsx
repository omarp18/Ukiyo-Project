import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Instagram, MessageCircle } from 'lucide-react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import ProfileModal from './components/ProfileModal';
import { categories, deliveryOptions, products } from './data/products';
import { buildOrderId, formatCurrency } from './lib/format';
import { isSupabaseConfigured, supabase } from './lib/supabase';

const WHATSAPP_NUMBER = '50765016249';
const CART_STORAGE_KEY = 'ukiyo-cart';
const CHECKOUT_STORAGE_KEY = 'ukiyo-checkout';
const PROFILE_STORAGE_KEY = 'ukiyo-profile';

const emptyProfile = {
  name: '',
  whatsapp: '',
  email: '',
  zone: '',
};

const defaultCheckout = {
  paymentMethod: 'Yappy',
  deliveryMethod: 'pickup',
  note: '',
};

function getShippingCost(deliveryMethod) {
  return deliveryOptions.find((option) => option.id === deliveryMethod)?.price ?? 0;
}

function safeParse(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function mergeProfile(localProfile, remoteProfile, preferLocal, authEmail) {
  const merged = { ...emptyProfile };

  Object.keys(merged).forEach((key) => {
    const localValue = localProfile?.[key]?.trim?.() ?? localProfile?.[key] ?? '';
    const remoteValue = remoteProfile?.[key]?.trim?.() ?? remoteProfile?.[key] ?? '';
    merged[key] = preferLocal ? localValue || remoteValue || '' : remoteValue || localValue || '';
  });

  if (!merged.email && authEmail) {
    merged.email = authEmail;
  }

  return merged;
}

function mergeCheckout(localCheckout, remoteCheckout, preferLocal) {
  return {
    paymentMethod: preferLocal
      ? localCheckout.paymentMethod || remoteCheckout.paymentMethod || defaultCheckout.paymentMethod
      : remoteCheckout.paymentMethod || localCheckout.paymentMethod || defaultCheckout.paymentMethod,
    deliveryMethod: preferLocal
      ? localCheckout.deliveryMethod || remoteCheckout.deliveryMethod || defaultCheckout.deliveryMethod
      : remoteCheckout.deliveryMethod ||
        localCheckout.deliveryMethod ||
        defaultCheckout.deliveryMethod,
    note: preferLocal
      ? localCheckout.note || remoteCheckout.note || ''
      : remoteCheckout.note || localCheckout.note || '',
  };
}

function mergeCartItems(localItems, remoteItems) {
  const merged = new Map();

  [...remoteItems, ...localItems].forEach((item) => {
    if (!item?.id) {
      return;
    }

    const existing = merged.get(item.id);

    if (existing) {
      merged.set(item.id, {
        ...existing,
        ...item,
        quantity: Math.max(existing.quantity, item.quantity),
      });
      return;
    }

    merged.set(item.id, { ...item });
  });

  return Array.from(merged.values());
}

async function fetchCustomerState(userId) {
  if (!supabase) {
    return { data: null, error: null };
  }

  const response = await supabase
    .from('customer_state')
    .select('profile, cart_items, checkout, updated_at')
    .eq('user_id', userId)
    .maybeSingle();

  return response;
}

async function upsertCustomerState(userId, payload) {
  if (!supabase) {
    return { error: null };
  }

  const response = await supabase.from('customer_state').upsert(
    {
      user_id: userId,
      profile: payload.profile,
      cart_items: payload.cartItems,
      checkout: payload.checkout,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id' },
  );

  return response;
}

export default function App() {
  const catalogRef = useRef(null);
  const localPresenceRef = useRef({
    cart: false,
    checkout: false,
    profile: false,
  });
  const syncPayloadRef = useRef({
    cartItems: [],
    profile: emptyProfile,
    checkout: defaultCheckout,
  });

  const [activeCategory, setActiveCategory] = useState('Todos');
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState(defaultCheckout.paymentMethod);
  const [deliveryMethod, setDeliveryMethod] = useState(defaultCheckout.deliveryMethod);
  const [note, setNote] = useState(defaultCheckout.note);
  const [toastMessage, setToastMessage] = useState('');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [customerProfile, setCustomerProfile] = useState(emptyProfile);
  const [session, setSession] = useState(null);
  const [hasHydratedLocal, setHasHydratedLocal] = useState(false);
  const [hasLoadedCloudState, setHasLoadedCloudState] = useState(false);
  const [syncState, setSyncState] = useState('idle');
  const [authMode, setAuthMode] = useState('signin');
  const [authForm, setAuthForm] = useState({ email: '', password: '' });
  const [authPending, setAuthPending] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    const savedCheckout = window.localStorage.getItem(CHECKOUT_STORAGE_KEY);
    const savedProfile = window.localStorage.getItem(PROFILE_STORAGE_KEY);

    localPresenceRef.current = {
      cart: Boolean(savedCart),
      checkout: Boolean(savedCheckout),
      profile: Boolean(savedProfile),
    };

    setCartItems(safeParse(savedCart, []));

    const parsedCheckout = safeParse(savedCheckout, defaultCheckout);
    setPaymentMethod(parsedCheckout.paymentMethod ?? defaultCheckout.paymentMethod);
    setDeliveryMethod(parsedCheckout.deliveryMethod ?? defaultCheckout.deliveryMethod);
    setNote(parsedCheckout.note ?? defaultCheckout.note);

    setCustomerProfile({ ...emptyProfile, ...safeParse(savedProfile, emptyProfile) });
    setHasHydratedLocal(true);
  }, []);

  useEffect(() => {
    syncPayloadRef.current = {
      cartItems,
      profile: customerProfile,
      checkout: {
        paymentMethod,
        deliveryMethod,
        note,
      },
    };
  }, [cartItems, customerProfile, paymentMethod, deliveryMethod, note]);

  useEffect(() => {
    if (!toastMessage) {
      return undefined;
    }

    const timeout = window.setTimeout(() => setToastMessage(''), 2600);
    return () => window.clearTimeout(timeout);
  }, [toastMessage]);

  useEffect(() => {
    if (!hasHydratedLocal) {
      return;
    }

    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems, hasHydratedLocal]);

  useEffect(() => {
    if (!hasHydratedLocal) {
      return;
    }

    window.localStorage.setItem(
      CHECKOUT_STORAGE_KEY,
      JSON.stringify({ paymentMethod, deliveryMethod, note }),
    );
  }, [paymentMethod, deliveryMethod, note, hasHydratedLocal]);

  useEffect(() => {
    if (!hasHydratedLocal) {
      return;
    }

    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(customerProfile));
  }, [customerProfile, hasHydratedLocal]);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return undefined;
    }

    let isMounted = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!isMounted || error) {
        return;
      }

      setSession(data.session ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession ?? null);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!hasHydratedLocal || !isSupabaseConfigured) {
      return undefined;
    }

    let isActive = true;

    async function loadCloudState() {
      if (!session?.user) {
        setHasLoadedCloudState(false);
        setSyncState('idle');
        return;
      }

      setSyncState('loading');
      setAuthError('');

      const { data, error } = await fetchCustomerState(session.user.id);

      if (!isActive) {
        return;
      }

      if (error) {
        setSyncState('error');
        setToastMessage('No pude cargar el carrito sincronizado.');
        setHasLoadedCloudState(true);
        return;
      }

      const preferLocalProfile = localPresenceRef.current.profile;
      const preferLocalCheckout = localPresenceRef.current.checkout;
      const localState = syncPayloadRef.current;
      const remoteProfile = data?.profile ?? emptyProfile;
      const remoteCheckout = data?.checkout ?? defaultCheckout;
      const remoteCart = data?.cart_items ?? [];

      const mergedProfile = mergeProfile(
        localState.profile,
        remoteProfile,
        preferLocalProfile,
        session.user.email,
      );
      const mergedCheckout = mergeCheckout(
        localState.checkout,
        remoteCheckout,
        preferLocalCheckout,
      );
      const mergedCart = localPresenceRef.current.cart
        ? mergeCartItems(localState.cartItems, remoteCart)
        : remoteCart;

      setCustomerProfile(mergedProfile);
      setPaymentMethod(mergedCheckout.paymentMethod);
      setDeliveryMethod(mergedCheckout.deliveryMethod);
      setNote(mergedCheckout.note);
      setCartItems(mergedCart);
      setHasLoadedCloudState(true);

      const { error: saveError } = await upsertCustomerState(session.user.id, {
        profile: mergedProfile,
        cartItems: mergedCart,
        checkout: mergedCheckout,
      });

      if (!isActive) {
        return;
      }

      if (saveError) {
        setSyncState('error');
        setToastMessage('La cuenta inició, pero no pude guardar el estado en la nube.');
        return;
      }

      setSyncState('saved');
      setToastMessage('Cuenta conectada y carrito sincronizado.');
    }

    loadCloudState();

    return () => {
      isActive = false;
    };
  }, [session, hasHydratedLocal]);

  useEffect(() => {
    if (!isSupabaseConfigured || !session?.user || !hasLoadedCloudState) {
      return undefined;
    }

    setSyncState('saving');

    const timeout = window.setTimeout(async () => {
      const { error } = await upsertCustomerState(session.user.id, syncPayloadRef.current);

      setSyncState(error ? 'error' : 'saved');
    }, 500);

    return () => window.clearTimeout(timeout);
  }, [
    cartItems,
    customerProfile,
    paymentMethod,
    deliveryMethod,
    note,
    session,
    hasLoadedCloudState,
  ]);

  const filteredProducts =
    activeCategory === 'Todos'
      ? products
      : products.filter((product) => product.category === activeCategory);

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = getShippingCost(deliveryMethod);
  const total = subtotal + shippingCost;

  function addToCart(product) {
    setCartItems((currentItems) => {
      const existing = currentItems.find((item) => item.id === product.id);

      if (existing) {
        return currentItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...currentItems, { ...product, quantity: 1 }];
    });

    setToastMessage(
      session?.user
        ? `${product.name} se agregó y se sincronizará con tu cuenta.`
        : `${product.name} se agregó al carrito.`,
    );
  }

  function updateQuantity(productId, delta) {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeItem(productId) {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== productId));
  }

  function scrollToCatalog() {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function handleAuthSubmit() {
    if (!isSupabaseConfigured) {
      setAuthError('Configura primero Supabase para habilitar cuentas reales.');
      return;
    }

    if (!authForm.email || !authForm.password) {
      setAuthError('Completa email y contraseña.');
      return;
    }

    setAuthPending(true);
    setAuthError('');

    const action =
      authMode === 'signin'
        ? supabase.auth.signInWithPassword({
            email: authForm.email,
            password: authForm.password,
          })
        : supabase.auth.signUp({
            email: authForm.email,
            password: authForm.password,
          });

    const { data, error } = await action;

    setAuthPending(false);

    if (error) {
      setAuthError(error.message);
      return;
    }

    if (authMode === 'signup' && !data.session) {
      setToastMessage('Cuenta creada. Revisa tu correo si activaste confirmación por email.');
    } else {
      setToastMessage(authMode === 'signin' ? 'Sesión iniciada.' : 'Cuenta creada e iniciada.');
    }

    setIsProfileOpen(false);
    setAuthForm((current) => ({ ...current, password: '' }));
  }

  async function handleSignOut() {
    if (!supabase) {
      return;
    }

    await supabase.auth.signOut();
    setHasLoadedCloudState(false);
    setSyncState('idle');
    setIsProfileOpen(false);
    setToastMessage('Sesión cerrada.');
  }

  function handleCheckout() {
    if (cartItems.length === 0) {
      return;
    }

    if (!customerProfile.name || !customerProfile.whatsapp) {
      setToastMessage('Completa nombre y WhatsApp antes de enviar el pedido.');
      setIsCartOpen(true);
      return;
    }

    const orderId = buildOrderId();
    const deliveryLabel =
      deliveryOptions.find((option) => option.id === deliveryMethod)?.label ?? 'Recogido';
    const productList = cartItems
      .map((item) => `- ${item.name} x${item.quantity} (${formatCurrency(item.price * item.quantity)})`)
      .join('\n');
    const noteLine = note ? `\nNotas: ${note}` : '';

    const customerBlock = `Cliente: ${customerProfile.name}\nWhatsApp: ${customerProfile.whatsapp}${
      customerProfile.email ? `\nEmail: ${customerProfile.email}` : ''
    }${customerProfile.zone ? `\nZona: ${customerProfile.zone}` : ''}`;
    const message = `¡Hola! Quiero completar mi pedido #${orderId}. Total: ${formatCurrency(total)}. Pago: ${paymentMethod}. Entrega: ${deliveryLabel}.\n${customerBlock}\nAquí están mis productos:\n${productList}${noteLine}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function handleProfileSave() {
    setToastMessage(
      session?.user
        ? 'Datos de cliente actualizados y listos para sincronizar.'
        : customerProfile.name
          ? `Perfil guardado para ${customerProfile.name}.`
          : 'Perfil guardado en este dispositivo.',
    );
    setIsProfileOpen(false);
  }

  return (
    <div className="min-h-screen bg-[var(--color-sand)] text-[var(--color-navy)]">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(82,204,199,0.18),transparent_30%),radial-gradient(circle_at_top_right,rgba(255,127,111,0.12),transparent_28%),linear-gradient(180deg,#fdfbf7_0%,#f6efe7_48%,#fdfbf7_100%)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-40 [background-image:linear-gradient(rgba(9,27,77,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(9,27,77,0.03)_1px,transparent_1px)] [background-size:64px_64px]" />

      <Header
        onCartOpen={() => setIsCartOpen(true)}
        onProfileOpen={() => setIsProfileOpen(true)}
        cartCount={cartCount}
        customerName={customerProfile.name}
        customerEmail={session?.user?.email}
        isAuthenticated={Boolean(session?.user)}
      />

      <main>
        <HeroSection onExplore={scrollToCatalog} onCartOpen={() => setIsCartOpen(true)} />

        <section className="px-5 pb-12 md:px-8 md:pb-20">
          <div className="mx-auto grid max-w-7xl gap-5 rounded-[2rem] border border-white/70 bg-white/55 p-6 shadow-xl shadow-[var(--color-navy)]/6 backdrop-blur lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-coral)]">
                esencia ukiyo
              </p>
              <h2 className="mt-3 font-display text-4xl leading-none text-[var(--color-navy)] md:text-5xl">
                Piezas hechas para sentir verano todo el año
              </h2>
            </div>
            <p className="text-sm leading-7 text-[var(--color-navy)]/72 md:text-base">
              La propuesta mezcla mar, color y elegancia relajada: dijes orgánicos, perlas suaves,
              cuarzos, cuentas de temporada y una vibra artesanal cuidada en cada detalle.
            </p>
          </div>
        </section>

        <section ref={catalogRef} id="catalogo" className="px-5 pb-24 md:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-coral)]">
                  Catálogo
                </p>
                <h2 className="mt-3 font-display text-5xl text-[var(--color-navy)]">
                  Colección principal
                </h2>
              </div>

              <div className="flex flex-wrap gap-3">
                {categories.map((category) => {
                  const isActive = category === activeCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                        isActive
                          ? 'bg-[var(--color-navy)] text-white shadow-lg shadow-[var(--color-navy)]/12'
                          : 'border border-[var(--color-navy)]/10 bg-white/75 text-[var(--color-navy)] hover:border-[var(--color-turquoise)] hover:text-[var(--color-turquoise-strong)]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={addToCart} />
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-24 md:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-[2rem] bg-[var(--color-navy)] p-6 text-white md:grid-cols-[0.85fr_1.15fr] md:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-sand)]/70">
                Experiencia de compra
              </p>
              <h2 className="mt-3 font-display text-4xl leading-none md:text-5xl">
                Checkout simple, cálido y local
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                ['1', 'Agrega tus favoritos', 'Mira el resumen en el drawer lateral y ajusta cantidades.'],
                ['2', 'Elige pago y entrega', 'Selecciona Yappy o ACH, luego envío por zona o recogido.'],
                ['3', 'Envía por WhatsApp', 'Se abre el mensaje listo para confirmar.'],
              ].map(([step, title, copy]) => (
                <div
                  key={step}
                  className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-coral)] text-lg font-semibold text-white">
                    {step}
                  </span>
                  <h3 className="mt-4 font-display text-3xl">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/75">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/60 px-5 py-8 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-3xl text-[var(--color-navy)]">Ukiyo Joyería</p>
            <p className="mt-2 text-sm text-[var(--color-navy)]/65">
              Bisutería artesanal panameña con acento de mar y verano.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.instagram.com/ukiyo.joyeria_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-navy)]/10 bg-white px-4 py-2 text-sm font-semibold text-[var(--color-navy)] transition hover:border-[var(--color-coral)] hover:text-[var(--color-coral)]"
            >
              <Instagram size={16} />
              Instagram
            </a>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-turquoise-strong)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--color-navy)]"
            >
              <MessageCircle size={16} />
              Comprar ahora
            </button>
          </div>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        subtotal={subtotal}
        shippingCost={shippingCost}
        total={total}
        onClose={() => setIsCartOpen(false)}
        onIncrease={(productId) => updateQuantity(productId, 1)}
        onDecrease={(productId) => updateQuantity(productId, -1)}
        onRemove={removeItem}
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
        deliveryMethod={deliveryMethod}
        setDeliveryMethod={setDeliveryMethod}
        customerProfile={customerProfile}
        setCustomerProfile={setCustomerProfile}
        note={note}
        setNote={setNote}
        onCheckout={handleCheckout}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        profile={customerProfile}
        setProfile={setCustomerProfile}
        onClose={() => setIsProfileOpen(false)}
        onSave={handleProfileSave}
        session={session}
        isSupabaseConfigured={isSupabaseConfigured}
        authMode={authMode}
        setAuthMode={setAuthMode}
        authForm={authForm}
        setAuthForm={setAuthForm}
        onAuthSubmit={handleAuthSubmit}
        onSignOut={handleSignOut}
        authPending={authPending}
        authError={authError}
        syncState={syncState}
      />

      <AnimatePresence>
        {toastMessage ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full bg-[var(--color-navy)] px-5 py-3 text-sm font-semibold text-white shadow-2xl shadow-[var(--color-navy)]/20"
          >
            <CheckCircle2 size={16} />
            {toastMessage}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
