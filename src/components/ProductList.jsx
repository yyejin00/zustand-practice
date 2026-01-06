import { products } from '@/data/products';
import { useCartStore } from '@/Stores/cartStore';
import toast from 'react-hot-toast';

export default function ProductList() {
  const isLoggedIn = true;
  const addItem = useCartStore((store) => store.addItem);

  const handleAddItem = (product) => {
    addItem(product);
    toast.success(`${product.name} 을 장바구니에 담았습니다.`);
  };

  return (
    <div className="card">
      <h2 style={{ marginTop: 0 }}>상품 목록</h2>
      <p className="muted">지금은 “담기”가 동작하지 않는 시작 상태입니다.</p>

      <div className="grid">
        {products.map((product) => (
          <div key={product.id} className="card" style={{ borderRadius: 10 }}>
            <p className="itemTitle">{product.name}</p>
            <p className="muted">{product.price.toLocaleString()}원</p>
            <button
              className="btn btnPrimary"
              disabled={!isLoggedIn}
              onClick={() => handleAddItem(product)}
            >
              장바구니 담기
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
