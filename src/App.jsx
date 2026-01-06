import { useState } from 'react';
import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import Cart from './components/Cart.jsx';
import { ToastBar, Toaster } from 'react-hot-toast';

export default function App() {
  const [page, setPage] = useState('shop');

  return (
    <div className="container">
      <Toaster position="top-center" />
      <Header page={page} setPage={setPage} />
      {page === 'shop' ? <ProductList /> : <Cart />}
    </div>
  );
}
