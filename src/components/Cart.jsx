import { useCartStore } from '@/Stores/cartStore';
export default function Cart() {
  const items = useCartStore((store) => store.items);
  // const increase = useCartStore((store) => store.increaseQuantity);
  // const decrease = useCartStore((store) => store.decreaseQuantity);
  // const remove = useCartStore((store) => store.removeItem);
  // const clear = useCartStore((store) => store.clear);
  // const totalPrice = useCartStore((store) => store.getTotalPrice());

  return (
    <div className="card">
      <h2 style={{ marginTop: 0 }}>장바구니</h2>
      {items.length === 0 ? (
        <p className="muted">아직 담긴 상품이 없습니다.</p>
      ) : (
        <p>여기에 장바구니 UI가 렌더됩니다.</p>
      )}
    </div>
  );
}
