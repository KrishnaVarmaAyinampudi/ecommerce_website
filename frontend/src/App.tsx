import React, { useEffect, useMemo, useState } from 'react'

type Product = { id: number; name: string; description?: string; price: number; stock: number; imageUrl?: string }
type CartItem = { product: Product; quantity: number }

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080' // gateway

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [customerName, setCustomerName] = useState('')

  useEffect(() => {
    fetch(`${API_URL}/api/products`)
      .then(r => r.json())
      .then(setProducts)
  }, [])

  const total = useMemo(() => cart.reduce((s, c) => s + c.product.price * c.quantity, 0), [cart])

  function addToCart(p: Product) {
    setCart(prev => {
      const found = prev.find(ci => ci.product.id === p.id)
      if (found) return prev.map(ci => ci.product.id === p.id ? { ...ci, quantity: ci.quantity + 1 } : ci)
      return [...prev, { product: p, quantity: 1 }]
    })
  }

  function removeFromCart(id: number) {
    setCart(prev => prev.filter(ci => ci.product.id != id))
  }

  async function checkout() {
    const body = {
      customerName: customerName || 'Guest',
      items: cart.map(ci => ({
        productId: ci.product.id,
        name: ci.product.name,
        price: ci.product.price,
        quantity: ci.quantity
      }))
    }
    const res = await fetch(`${API_URL}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
    if (res.ok) {
      const order = await res.json()
      alert('Order placed! ID: ' + order.id)
      setCart([])
    } else {
      alert('Failed to place order')
    }
  }

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: 16, fontFamily: 'system-ui, Arial' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>E‑Commerce Store</h1>
        <div>
          <input placeholder="Your name" value={customerName} onChange={e => setCustomerName(e.target.value)} />
          <button onClick={checkout} style={{ marginLeft: 8 }}>Checkout (${total.toFixed(2)})</button>
        </div>
      </header>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16, marginTop: 16 }}>
        {products.map(p => (
          <div key={p.id} style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
            {p.imageUrl ? <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: 150, objectFit: 'cover' }} /> : <div style={{height:150,background:'#f4f4f4'}} />}
            <h3>{p.name}</h3>
            <p style={{ minHeight: 40 }}>{p.description}</p>
            <p><strong>${p.price.toFixed(2)}</strong></p>
            <button onClick={() => addToCart(p)} disabled={p.stock <= 0}>Add to Cart</button>
          </div>
        ))}
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Cart</h2>
        {cart.length === 0 ? <p>No items yet.</p> : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc' }}>Product</th>
                <th style={{ textAlign: 'right', borderBottom: '1px solid #ccc' }}>Price</th>
                <th style={{ textAlign: 'right', borderBottom: '1px solid #ccc' }}>Qty</th>
                <th style={{ textAlign: 'right', borderBottom: '1px solid #ccc' }}>Subtotal</th>
                <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map(ci => (
                <tr key={ci.product.id}>
                  <td>{ci.product.name}</td>
                  <td style={{ textAlign: 'right' }}>${ci.product.price.toFixed(2)}</td>
                  <td style={{ textAlign: 'right' }}>{ci.quantity}</td>
                  <td style={{ textAlign: 'right' }}>${(ci.product.price * ci.quantity).toFixed(2)}</td>
                  <td><button onClick={() => removeFromCart(ci.product.id)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  )
}

export default App
