import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Address, CartItem, Order, Product, ToastMessage, UserProfile } from '../types';
import { PRODUCTS, PROMO_CODES, SEED_ORDERS } from '../data/storeData';

interface StoreContextValue {
  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartMrpTotal: number;
  promoCode: string | null;
  promoDiscount: number;
  shippingFee: number;
  cartTotal: number;
  addToCart: (product: Product, opts?: { variantName?: string; size?: string; engravingText?: string; quantity?: number; priceOverride?: number }) => void;
  updateQuantity: (index: number, quantity: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  applyPromo: (code: string) => { ok: boolean; message: string };
  removePromo: () => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  // Auth / Profile
  isAuthenticated: boolean;
  user: UserProfile | null;
  login: (email: string, password: string) => { ok: boolean; message?: string };
  signup: (name: string, email: string, phone: string, password: string) => { ok: boolean; message?: string };
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;

  // Addresses
  addresses: Address[];
  addAddress: (addr: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, addr: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;

  // Orders
  orders: Order[];
  placeOrder: (address: Address, paymentMethod: string) => Order;
  cancelOrder: (orderId: string) => void;
  getOrderById: (id: string) => Order | undefined;

  // Newsletter
  newsletterEmails: string[];
  subscribeNewsletter: (email: string) => { ok: boolean; message: string };

  // UI Overlays
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  showToast: (message: string, type?: ToastMessage['type'], action?: { label: string; to: string }) => void;
  dismissToast: (id: string) => void;
}

const STORAGE_KEY = 'noid_storefront_state_v1';

const DEFAULT_USER: UserProfile = {
  name: 'Sahil Kumar',
  email: 'sahil@noid.store',
  phone: '+91 98765 43210',
  handle: '@sahil.creates',
  memberSince: 'Oct 2026',
  orbitTier: 'Orbit Pro',
  orbitUrl: 'noid.bio/sahil',
};

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    label: 'Home',
    fullName: 'Sahil Kumar',
    phone: '+91 98765 43210',
    line1: '402, Nebula Heights, Indiranagar 100ft Rd',
    line2: 'Near Metro Station',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Studio',
    fullName: 'Sahil Kumar',
    phone: '+91 98765 43210',
    line1: 'Level 3, Orbit Collective, Koramangala 4th Block',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560034',
    isDefault: false,
  },
];

// Seed a crisp cart matching the badge feel (3 items) if fresh load
const DEFAULT_CART: CartItem[] = [
  {
    productId: PRODUCTS[0].id,
    slug: PRODUCTS[0].slug,
    name: PRODUCTS[0].name,
    image: PRODUCTS[0].image,
    price: PRODUCTS[0].price,
    mrp: PRODUCTS[0].mrp,
    quantity: 1,
    variantName: 'Obsidian Red Edge',
    engravingText: 'SAHIL',
  },
  {
    productId: PRODUCTS[6].id,
    slug: PRODUCTS[6].slug,
    name: PRODUCTS[6].name,
    image: PRODUCTS[6].image,
    price: PRODUCTS[6].price,
    mrp: PRODUCTS[6].mrp,
    quantity: 1,
    variantName: 'Black / Crimson',
  },
  {
    productId: PRODUCTS[8].id,
    slug: PRODUCTS[8].slug,
    name: PRODUCTS[8].name,
    image: PRODUCTS[8].image,
    price: PRODUCTS[8].price,
    mrp: PRODUCTS[8].mrp,
    quantity: 1,
    variantName: 'Edition 01 (12 pcs)',
  },
];

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const saved = useMemo(() => loadSavedState(), []);

  const [cart, setCart] = useState<CartItem[]>(saved?.cart ?? DEFAULT_CART);
  const [promoCode, setPromoCode] = useState<string | null>(saved?.promoCode ?? null);
  const [wishlist, setWishlist] = useState<string[]>(saved?.wishlist ?? [PRODUCTS[0].id, PRODUCTS[2].id, PRODUCTS[5].id]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(saved?.isAuthenticated ?? true);
  const [user, setUser] = useState<UserProfile | null>(saved?.user ?? DEFAULT_USER);
  const [addresses, setAddresses] = useState<Address[]>(saved?.addresses ?? DEFAULT_ADDRESSES);
  const [orders, setOrders] = useState<Order[]>(saved?.orders ?? SEED_ORDERS);
  const [newsletterEmails, setNewsletterEmails] = useState<string[]>(saved?.newsletterEmails ?? []);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ cart, promoCode, wishlist, isAuthenticated, user, addresses, orders, newsletterEmails }),
      );
    } catch {
      // ignore quota errors
    }
  }, [cart, promoCode, wishlist, isAuthenticated, user, addresses, orders, newsletterEmails]);

  const showToast = (
    message: string,
    type: ToastMessage['type'] = 'success',
    action?: { label: string; to: string },
  ) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, type, actionLabel: action?.label, actionTo: action?.to }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const dismissToast = (id: string) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((acc, item) => acc + item.price * item.quantity, 0), [cart]);
  const cartMrpTotal = useMemo(() => cart.reduce((acc, item) => acc + item.mrp * item.quantity, 0), [cart]);

  const promoDiscount = useMemo(() => {
    if (!promoCode) return 0;
    const rule = PROMO_CODES[promoCode.toUpperCase()];
    if (!rule) return 0;
    if (rule.minOrder && cartSubtotal < rule.minOrder) return 0;
    if (rule.discountPercent) return Math.round((cartSubtotal * rule.discountPercent) / 100);
    if (rule.flatOff) return Math.min(rule.flatOff, cartSubtotal);
    return 0;
  }, [promoCode, cartSubtotal]);

  const shippingFee = cartSubtotal === 0 || cartSubtotal >= 999 ? 0 : 49;
  const cartTotal = Math.max(0, cartSubtotal - promoDiscount + shippingFee);

  const addToCart: StoreContextValue['addToCart'] = (product, opts) => {
    const qty = opts?.quantity ?? 1;
    const variantName = opts?.variantName ?? product.variants[0]?.name;
    const size = opts?.size ?? (product.sizes ? product.sizes[1] || product.sizes[0] : undefined);
    const engravingText = opts?.engravingText?.trim() || undefined;
    const price = opts?.priceOverride ?? product.price;

    setCart((prev) => {
      const idx = prev.findIndex(
        (i) =>
          i.productId === product.id &&
          i.variantName === variantName &&
          i.size === size &&
          (i.engravingText || '') === (engravingText || ''),
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.image,
          price,
          mrp: product.mrp + Math.max(0, price - product.price),
          quantity: qty,
          variantName,
          size,
          engravingText,
        },
      ];
    });
    showToast(`Added ${product.shortName} to bag`, 'success', { label: 'View Cart', to: '/cart' });
  };

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(index);
      return;
    }
    setCart((prev) => prev.map((item, i) => (i === index ? { ...item, quantity } : item)));
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
    showToast('Removed item from bag', 'info');
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode(null);
  };

  const applyPromo = (raw: string) => {
    const code = raw.trim().toUpperCase();
    const rule = PROMO_CODES[code];
    if (!rule) return { ok: false, message: 'Invalid code. Try NOID10 or LAUNCH200.' };
    if (rule.minOrder && cartSubtotal < rule.minOrder) {
      return { ok: false, message: `Add ₹${rule.minOrder - cartSubtotal} more to unlock ${code}.` };
    }
    setPromoCode(code);
    showToast(`Code ${code} applied: ${rule.label}`, 'success');
    return { ok: true, message: `Applied ${code} — ${rule.label}` };
  };

  const removePromo = () => {
    setPromoCode(null);
    showToast('Promo code removed', 'info');
  };

  const toggleWishlist = (productId: string) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        showToast(`Removed ${prod?.shortName ?? 'item'} from wishlist`, 'info');
        return prev.filter((id) => id !== productId);
      }
      showToast(`Saved ${prod?.shortName ?? 'item'} to wishlist`, 'success', { label: 'Wishlist', to: '/wishlist' });
      return [...prev, productId];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const login = (email: string, _password: string) => {
    if (!email.includes('@')) return { ok: false, message: 'Enter a valid email address.' };
    setIsAuthenticated(true);
    setUser((prev) => ({
      name: prev?.name || email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
      phone: prev?.phone || '+91 98765 43210',
      handle: prev?.handle || `@${email.split('@')[0]}`,
      memberSince: prev?.memberSince || 'Dec 2026',
      orbitTier: prev?.orbitTier || 'Orbit Free',
      orbitUrl: prev?.orbitUrl || `noid.bio/${email.split('@')[0]}`,
    }));
    showToast('Welcome back to NOID.', 'success');
    return { ok: true };
  };

  const signup = (name: string, email: string, phone: string, _password: string) => {
    if (!name.trim() || !email.includes('@')) return { ok: false, message: 'Please complete all required fields.' };
    const handle = name.trim().toLowerCase().replace(/\s+/g, '');
    setIsAuthenticated(true);
    setUser({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || '+91 ',
      handle: `@${handle}`,
      memberSince: 'Dec 2026',
      orbitTier: 'Orbit Free',
      orbitUrl: `noid.bio/${handle}`,
    });
    showToast('Account created. Welcome to NOID.', 'success');
    return { ok: true };
  };

  const logout = () => {
    setIsAuthenticated(false);
    showToast('Signed out successfully', 'info');
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : prev));
    showToast('Profile updated', 'success');
  };

  const addAddress = (addr: Omit<Address, 'id'>) => {
    const newAddr: Address = { ...addr, id: `addr-${Date.now()}` };
    setAddresses((prev) => {
      const cleaned = addr.isDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev;
      return [newAddr, ...cleaned];
    });
    showToast('Address saved', 'success');
  };

  const updateAddress = (id: string, addr: Partial<Address>) => {
    setAddresses((prev) =>
      prev.map((a) => {
        if (a.id === id) return { ...a, ...addr };
        if (addr.isDefault) return { ...a, isDefault: false };
        return a;
      }),
    );
    showToast('Address updated', 'success');
  };

  const deleteAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    showToast('Address removed', 'info');
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
    showToast('Default delivery address updated', 'success');
  };

  const placeOrder = (address: Address, paymentMethod: string): Order => {
    const id = `NOID-${Math.floor(100000 + Math.random() * 900000)}`;
    const today = new Date();
    const fmt = (d: Date) =>
      d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    const estDate = new Date(today.getTime() + 4 * 86400000);

    const newOrder: Order = {
      id,
      date: fmt(today),
      status: 'Placed',
      items: [...cart],
      subtotal: cartSubtotal,
      discount: promoDiscount,
      shipping: shippingFee,
      total: cartTotal,
      paymentMethod,
      address,
      trackingId: `IND${Math.floor(10000000 + Math.random() * 90000000)}IN`,
      estimatedDelivery: fmt(estDate),
      timeline: [
        { status: 'Order Placed', date: 'Just now', location: 'Online Store', completed: true },
        { status: 'Laser Engraving & QC', date: 'Within 24 hrs', location: 'NOID Studio, Bengaluru', completed: false },
        { status: 'Shipped via Air Express', date: 'Pending', location: 'Bengaluru Hub', completed: false },
        { status: 'Out for Delivery', date: 'Pending', location: address.city, completed: false },
        { status: 'Delivered', date: `Est. ${fmt(estDate)}`, location: `${address.city}, ${address.pincode}`, completed: false },
      ],
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const cancelOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'Cancelled',
              timeline: [
                ...o.timeline.slice(0, 1),
                { status: 'Cancelled by Customer', date: 'Just now', location: 'Refund initiated', completed: true },
              ],
            }
          : o,
      ),
    );
    showToast(`Order ${orderId} cancelled. Refund initiated.`, 'info');
  };

  const getOrderById = (id: string) =>
    orders.find((o) => o.id.toLowerCase() === id.trim().toLowerCase() || o.trackingId.toLowerCase() === id.trim().toLowerCase());

  const subscribeNewsletter = (email: string) => {
    const clean = email.trim().toLowerCase();
    if (!clean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      return { ok: false, message: 'Enter a valid email address.' };
    }
    if (newsletterEmails.includes(clean)) {
      return { ok: true, message: "You're already in the loop." };
    }
    setNewsletterEmails((prev) => [...prev, clean]);
    showToast('Subscribed! Welcome to NOID drops.', 'success');
    return { ok: true, message: "You're in! Watch your inbox for drops." };
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        cartMrpTotal,
        promoCode,
        promoDiscount,
        shippingFee,
        cartTotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyPromo,
        removePromo,
        wishlist,
        toggleWishlist,
        isWishlisted,
        isAuthenticated,
        user,
        login,
        signup,
        logout,
        updateProfile,
        addresses,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        orders,
        placeOrder,
        cancelOrder,
        getOrderById,
        newsletterEmails,
        subscribeNewsletter,
        isDrawerOpen,
        setDrawerOpen,
        toasts,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
