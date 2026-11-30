import { useState, useEffect, useCallback } from 'react';
import { CheckCircle2, ShoppingBag } from 'lucide-react';
import { BRAND_CONFIG, applyBrandCssVariables } from './config/brand';
import {
  CategoryId,
  MagazineArticle,
  Product,
  ProductGallerySlide,
  getProductById,
} from './data/storeData';
import { Header, NavFilterPreset } from './components/Header';
import { Footer, FooterInfoPayload } from './components/Footer';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { ModalState, PreviewModal } from './components/PreviewModal';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';

const CART_STORAGE_KEY = 'avan_demo_cart_v1';

function parseProductIdFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/product\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(
          item &&
            typeof item.key === 'string' &&
            typeof item.productId === 'string' &&
            typeof item.colorId === 'string' &&
            typeof item.optionId === 'string' &&
            typeof item.quantity === 'number' &&
            item.quantity > 0
        )
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [currentProductId, setCurrentProductId] = useState<string | null>(() =>
    parseProductIdFromPath(window.location.pathname)
  );
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all');
  const [activeGroup, setActiveGroup] = useState<'none' | 'baby-toddler' | 'teen-accessories'>('none');
  const [activeBrand, setActiveBrand] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [modal, setModal] = useState<ModalState>({ type: 'none' });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    applyBrandCssVariables(BRAND_CONFIG);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [cart]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentProductId(parseProductIdFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigateToHome = useCallback((resetFilters = false) => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setCurrentProductId(null);
    if (resetFilters) {
      setActiveCategory('all');
      setActiveGroup('none');
      setActiveBrand(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToProduct = useCallback((productId: string) => {
    const targetPath = `/product/${encodeURIComponent(productId)}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ productId }, '', targetPath);
    }
    setCurrentProductId(productId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToHomeSection = useCallback((sectionId: string) => {
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }, []);

  const handleSelectCategory = useCallback(
    (category: CategoryId | 'all') => {
      setActiveGroup('none');
      setActiveBrand(null);
      setActiveCategory(category);
      if (currentProductId) {
        if (window.location.pathname !== '/') {
          window.history.pushState({}, '', '/');
        }
        setCurrentProductId(null);
      }
      if (category !== 'all') {
        scrollToHomeSection('filtered-catalog');
      }
    },
    [currentProductId, scrollToHomeSection]
  );

  const handleSelectBrand = useCallback(
    (brand: string | null) => {
      setActiveCategory('all');
      setActiveGroup('none');
      setActiveBrand(brand);
      if (brand) {
        scrollToHomeSection('filtered-catalog');
      }
    },
    [scrollToHomeSection]
  );

  const handleApplyNavAction = useCallback(
    (action: NavFilterPreset) => {
      if (currentProductId) {
        if (window.location.pathname !== '/') {
          window.history.pushState({}, '', '/');
        }
        setCurrentProductId(null);
      }

      if (action.type === 'category') {
        setActiveGroup('none');
        setActiveBrand(null);
        setActiveCategory(action.category);
        scrollToHomeSection('filtered-catalog');
      } else if (action.type === 'group') {
        setActiveCategory('all');
        setActiveBrand(null);
        setActiveGroup(action.group);
        scrollToHomeSection('filtered-catalog');
      } else if (action.type === 'section') {
        scrollToHomeSection(action.sectionId);
      }
    },
    [currentProductId, scrollToHomeSection]
  );

  const addToCart = useCallback(
    (productId: string, colorId: string, optionId: string, qtyToAdd: number) => {
      const product = getProductById(productId);
      if (!product) return;
      const variant = product.variants.find(
        (v) => v.colorId === colorId && v.optionId === optionId
      );
      if (!variant || variant.stock <= 0) return;

      const key = `${productId}::${colorId}::${optionId}`;
      let clamped = false;

      setCart((prev) => {
        const existing = prev.find((row) => row.key === key);
        if (existing) {
          const nextQty = Math.min(variant.stock, existing.quantity + qtyToAdd);
          if (existing.quantity + qtyToAdd > variant.stock) clamped = true;
          return prev.map((row) =>
            row.key === key ? { ...row, quantity: nextQty } : row
          );
        }
        const initialQty = Math.min(variant.stock, Math.max(1, qtyToAdd));
        if (qtyToAdd > variant.stock) clamped = true;
        return [...prev, { key, productId, colorId, optionId, quantity: initialQty }];
      });

      setToastMessage(
        clamped
          ? `حداکثر موجودی (${variant.stock} عدد) برای این ترکیب رنگ و سایز در سبد قرار گرفت.`
          : `«${product.nameFa}» به سبد خرید اضافه شد.`
      );
    },
    []
  );

  const handleQuickAdd = useCallback(
    (product: Product) => {
      const availableVariant =
        product.variants.find((v) => v.stock > 0) ?? product.variants[0];
      if (!availableVariant || availableVariant.stock <= 0) return;
      addToCart(product.id, availableVariant.colorId, availableVariant.optionId, 1);
    },
    [addToCart]
  );

  const handleUpdateCartQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev.map((row) => {
        if (row.key !== key) return row;
        const product = getProductById(row.productId);
        const variant = product?.variants.find(
          (v) => v.colorId === row.colorId && v.optionId === row.optionId
        );
        const maxStock = variant?.stock ?? row.quantity;
        const nextQty = Math.max(1, Math.min(maxStock, row.quantity + delta));
        return { ...row, quantity: nextQty };
      })
    );
  }, []);

  const handleRemoveCartItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((row) => row.key !== key));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const activeProduct = currentProductId ? getProductById(currentProductId) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--brand-background)] text-[var(--brand-text)]">
      <Header
        totalCartItems={totalCartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAccount={() => setModal({ type: 'account' })}
        onGoHome={() => navigateToHome(true)}
        onNavigateProduct={navigateToProduct}
        onApplyNavAction={handleApplyNavAction}
        activeCategory={activeCategory}
      />

      <div className="flex-1 pt-3 sm:pt-4">
        {currentProductId ? (
          activeProduct ? (
            <ProductDetailPage
              product={activeProduct}
              onGoHome={() => navigateToHome(false)}
              onSelectCategory={(cat) => handleSelectCategory(cat)}
              onNavigateProduct={navigateToProduct}
              onAddToCart={addToCart}
              onQuickAdd={handleQuickAdd}
              onOpenZoom={(
                slide: ProductGallerySlide,
                title: string,
                imageFilter?: string,
                accentColor?: string
              ) =>
                setModal({ type: 'zoom', slide, title, imageFilter, accentColor })
              }
            />
          ) : (
            <main className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
              <h1 className="text-xl font-extrabold text-[var(--brand-text)]">
                مدل مورد نظر پیدا نشد
              </h1>
              <p className="text-sm text-[var(--brand-muted)]">
                لینک واردشده در کاتالوگ نمونه {BRAND_CONFIG.nameFa} وجود ندارد. می‌توانید به صفحه اصلی بازگردید یا پیراهن شاخص {BRAND_CONFIG.nameFa} را مشاهده کنید.
              </p>
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigateToHome(true)}
                  className="px-5 py-2.5 rounded-xl border border-[var(--brand-border)] bg-white text-xs font-bold text-[var(--brand-text)] cursor-pointer"
                >
                  بازگشت به خانه
                </button>
                <button
                  type="button"
                  onClick={() => navigateToProduct('demo-dress-a1')}
                  className="px-5 py-2.5 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold cursor-pointer"
                >
                  مشاهده پیراهن شاخص {BRAND_CONFIG.nameFa}
                </button>
              </div>
            </main>
          )
        ) : (
          <HomePage
            activeCategory={activeCategory}
            activeGroup={activeGroup}
            activeBrand={activeBrand}
            onSelectCategory={handleSelectCategory}
            onSelectBrand={handleSelectBrand}
            onResetFilters={() => {
              setActiveCategory('all');
              setActiveGroup('none');
              setActiveBrand(null);
            }}
            onNavigateProduct={navigateToProduct}
            onQuickAdd={handleQuickAdd}
            onOpenArticle={(article: MagazineArticle) =>
              setModal({ type: 'article', article })
            }
          />
        )}
      </div>

      <Footer
        onGoHome={() => navigateToHome(true)}
        onOpenInfoModal={(info: FooterInfoPayload) =>
          setModal({ type: 'info', title: info.title, body: info.body })
        }
        extraBottomPadding={Boolean(activeProduct)}
      />

      {/* Slide-over Shared Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onNavigateProduct={navigateToProduct}
      />

      {/* Preview Modals (Account, Magazine, Info, Gallery Zoom) */}
      <PreviewModal
        modal={modal}
        onClose={() => setModal({ type: 'none' })}
        onSelectCategory={(cat) => handleSelectCategory(cat)}
      />

      {/* Add-to-Cart Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed left-4 right-4 sm:left-6 sm:right-auto z-40 sm:w-auto max-w-md bg-[var(--brand-dark)] text-white px-4 py-3 rounded-2xl shadow-xl border border-white/10 flex items-center justify-between gap-3 ${
            activeProduct ? 'bottom-20 lg:bottom-6' : 'bottom-6'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span className="text-xs sm:text-sm font-medium truncate">{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold hover:brightness-110 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>سبد خرید</span>
          </button>
        </div>
      )}
    </div>
  );
}
