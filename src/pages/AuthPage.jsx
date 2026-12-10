import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest, saveAuth, getUser, logout } from '../api/client';

function AuthPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(getUser());
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [rating, setRating] = useState('5');
  const [imageUrl, setImageUrl] = useState('');
  const [adminMsg, setAdminMsg] = useState('');

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const data = await apiRequest(endpoint, {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      saveAuth(data.token, data.user);
      setUser(data.user);
      window.dispatchEvent(new Event('cart-updated'));
      if (data.user.role !== 'admin') {
        navigate('/');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    setAdminMsg('');
    try {
      await apiRequest('/products', {
        method: 'POST',
        body: JSON.stringify({
          title,
          description,
          price: Number(price),
          rating: Number(rating),
          stock_quantity: 10,
          images: [imageUrl, imageUrl, imageUrl],
        }),
      });
      setAdminMsg('Товар успешно добавлен в каталог!');
      setTitle('');
      setDescription('');
      setPrice('');
      setImageUrl('');
    } catch (err) {
      setAdminMsg(`Ошибка: ${err.message}`);
    }
  };

  if (user) {
    return (
      <div className="page-bg">
        <div className="page-wrapper" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h1 className="page-title">Личный кабинет</h1>
          <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', marginTop: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <p><strong>Email:</strong> {user.email}</p>
            <p style={{ marginTop: '8px' }}><strong>Роль:</strong> {user.role}</p>
            <button
              onClick={() => { logout(); setUser(null); }}
              style={{ marginTop: '16px', padding: '10px 20px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
            >
              Выйти из аккаунта
            </button>
          </div>

          {user.role === 'admin' && (
            <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', marginTop: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>Админ-панель: Добавить товар</h2>
              <form onSubmit={handleCreateProduct} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <input type="text" placeholder="Название товара" value={title} onChange={e => setTitle(e.target.value)} required style={{ padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db' }} />
                <textarea placeholder="Описание товара" value={description} onChange={e => setDescription(e.target.value)} required rows={3} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db' }} />
                <input type="number" step="0.01" placeholder="Цена ($)" value={price} onChange={e => setPrice(e.target.value)} required style={{ padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db' }} />
                <input type="number" step="0.1" min="1" max="5" placeholder="Рейтинг (1-5)" value={rating} onChange={e => setRating(e.target.value)} required style={{ padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db' }} />
                <input type="url" placeholder="URL изображения (Cloudinary)" value={imageUrl} onChange={e => setImageUrl(e.target.value)} required style={{ padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db' }} />
                <button type="submit" style={{ padding: '12px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>
                  Добавить товар
                </button>
              </form>
              {adminMsg && <p style={{ marginTop: '12px', color: '#059669', fontWeight: '500' }}>{adminMsg}</p>}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="page-bg">
        <br></br>
        <br></br>
      <div className="page-wrapper" style={{ maxWidth: '440px', margin: '0 auto' }}>
        <div style={{ background: '#fff', padding: '32px', borderRadius: '16px', boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <h1 className="page-title" style={{ textAlign: 'center', marginBottom: '24px' }}>
            {isLogin ? 'Sign In' : 'Create Account'}
          </h1>

          <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '15px' }}
            />
            <input
              type="password"
              placeholder="Password (min 6 chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '15px' }}
            />
            {error && <p style={{ color: '#ef4444', fontSize: '14px' }}>{error}</p>}
            <button
              type="submit"
              disabled={loading}
              style={{ padding: '12px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: '600', cursor: 'pointer' }}
            >
              {loading ? 'Loading...' : isLogin ? 'Sign In' : 'Register'}
            </button>
          </form>

          <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px', color: '#6b7280' }}>
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
              style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: '600', cursor: 'pointer' }}
            >
              {isLogin ? 'Register' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
