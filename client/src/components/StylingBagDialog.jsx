import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatMoney, getItemKey } from '../utils/stylingBag';

export default function StylingBagDialog() {
  const dialogRef = useRef(null);
  const navigate = useNavigate();
  const {
    items,
    subtotal,
    bundleDiscount,
    total,
    updateQuantity,
    removeFromCart,
  } = useCart();

  useEffect(() => {
    const onOpen = () => {
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    };
    window.addEventListener('runway:open-bag', onOpen);
    return () => window.removeEventListener('runway:open-bag', onOpen);
  }, []);

  const handleBackdropClick = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;
    if (!inside) dialog.close();
  };

  const goTo = (path) => {
    dialogRef.current?.close();
    navigate(path);
  };

  return (
    <>
      <dialog id="bag-dialog" ref={dialogRef} onClick={handleBackdropClick}>
        <div className="bag-heading">
          <h2>Your styling bag</h2>
          <button
            id="close-bag"
            type="button"
            aria-label="Close styling bag"
            onClick={() => dialogRef.current?.close()}
          >
            &times;
          </button>
        </div>
        <p className="bag-note">
          {items.length > 0
            ? 'Review your items and proceed to checkout to enter shipping & payment details.'
            : 'Choose a size beside a piece or add from the catalog to get started.'}
        </p>

        <div id="bag-items">
          {items.length === 0 ? (
            <p className="bag-note">Your bag is currently empty.</p>
          ) : (
            items.map((entry) => {
              const key = getItemKey(entry);
              const { product, quantity, size } = entry;
              return (
                <div className="bag-row" key={key}>
                  <img src={product.image} alt={product.name} />
                  <div>
                    <h3>{product.name}</h3>
                    <p>
                      {size ? `Size ${size} · ` : ''}
                      {formatMoney(product.price)}
                    </p>
                    <div className="mt-2 inline-flex items-center border border-[#c8c8c8]">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${product.name}`}
                        onClick={() => updateQuantity(key, quantity - 1)}
                        className="px-2.5 py-1 text-xs text-[#151413] hover:bg-[#f4f3f1]"
                      >
                        &minus;
                      </button>
                      <span className="min-w-7 text-center text-xs tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${product.name}`}
                        onClick={() => updateQuantity(key, quantity + 1)}
                        className="px-2.5 py-1 text-xs text-[#151413] hover:bg-[#f4f3f1]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="bag-remove"
                    aria-label={`Remove ${product.name}`}
                    onClick={() => removeFromCart(key)}
                  >
                    &times;
                  </button>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="py-3 text-right text-[13px] tabular-nums">
            <p className="m-0 text-[#66625c]">
              Subtotal {formatMoney(subtotal)}
            </p>
            {bundleDiscount > 0 && (
              <p className="m-0 mt-1 text-[#151413]">
                Bundle discount (10%) &minus;{formatMoney(bundleDiscount)}
              </p>
            )}
            <p id="bag-total" className="font-medium text-[#151413]">
              Total {formatMoney(total)}
            </p>
          </div>
        )}

        <div className="flex flex-col gap-2.5">
          <button
            id="export-bag"
            type="button"
            disabled={items.length === 0}
            onClick={() => goTo('/checkout')}
          >
            Proceed to checkout
          </button>
          {items.length > 0 && (
            <button
              type="button"
              onClick={() => goTo('/cart')}
              className="w-full border border-[#151413] bg-white px-5 py-3 text-[12px] font-medium text-[#151413] transition hover:bg-[#f4f3f1]"
            >
              View full cart
            </button>
          )}
        </div>
      </dialog>

      <div id="bag-status" role="status" aria-live="polite" />
    </>
  );
}
