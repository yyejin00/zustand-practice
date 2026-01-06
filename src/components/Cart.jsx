import { useCartStore } from '@/Stores/cartStore';

export default function Cart() {
  
  const items = useCartStore((store) => store.items);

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
