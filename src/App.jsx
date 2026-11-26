import React, { useState } from 'react'

function App() {
  const [input, setInput] = useState("")

  const products = [
    { id: 1, title: "iPhone 15 Pro", category: "Smartfonlar", price: 1199, inStock: true },
    { id: 2, title: "MacBook Air M3", category: "Noutbuklar", price: 1299, inStock: true },
    { id: 3, title: "AirPods Pro 2", category: "Aksessuarlar", price: 249, inStock: true },
    { id: 4, title: "Samsung Galaxy S24", category: "Smartfonlar", price: 899, inStock: false },
    { id: 5, title: "ASUS ROG Zephyrus", category: "Noutbuklar", price: 1599, inStock: true },
    { id: 6, title: "Logitech MX Master 3S", category: "Aksessuarlar", price: 99, inStock: true },
    { id: 7, title: "Google Pixel 8 Pro", category: "Smartfonlar", price: 999, inStock: true },
    { id: 8, title: "Redmi Note 13 Pro", category: "Smartfonlar", price: 329, inStock: true },
    { id: 9, title: "Lenovo ThinkPad X1 Carbon", category: "Noutbuklar", price: 1449, inStock: false },
    { id: 10, title: "HP Victus 16", category: "Noutbuklar", price: 1099, inStock: true },
    { id: 11, title: "iPad Pro M4", category: "Planshetlar", price: 1049, inStock: true },
    { id: 12, title: "Samsung Galaxy Tab S9", category: "Planshetlar", price: 749, inStock: true },
    { id: 13, title: "Xiaomi Pad 6", category: "Planshetlar", price: 379, inStock: false },
    { id: 14, title: "Apple Watch Series 9", category: "Aqlli soatlar", price: 429, inStock: true },
    { id: 15, title: "Samsung Galaxy Watch 6", category: "Aqlli soatlar", price: 319, inStock: true },
    { id: 16, title: "LG UltraGear 27\"", category: "Monitorlar", price: 479, inStock: true },
    { id: 17, title: "Dell UltraSharp 27\" 4K", category: "Monitorlar", price: 629, inStock: false },
    { id: 18, title: "Keychron K2 Mechanical Keyboard", category: "Aksessuarlar", price: 119, inStock: true },
    { id: 19, title: "OnePlus 12", category: "Smartfonlar", price: 799, inStock: true },
    { id: 20, title: "Nothing Phone (2)", category: "Smartfonlar", price: 599, inStock: false },
    { id: 21, title: "MacBook Pro 14 M3 Pro", category: "Noutbuklar", price: 1999, inStock: true },
    { id: 22, title: "Acer Nitro 5", category: "Noutbuklar", price: 899, inStock: true },
    { id: 23, title: "iPad Air M2", category: "Planshetlar", price: 599, inStock: true },
    { id: 24, title: "Huawei MatePad 11.5", category: "Planshetlar", price: 349, inStock: true },
    { id: 25, title: "Garmin Forerunner 265", category: "Aqlli soatlar", price: 449, inStock: true },
    { id: 26, title: "Xiaomi Watch 2 Pro", category: "Aqlli soatlar", price: 229, inStock: false },
    { id: 27, title: "Samsung Odyssey G5 32\"", category: "Monitorlar", price: 399, inStock: true },
    { id: 28, title: "ASUS ProArt Display 27\"", category: "Monitorlar", price: 549, inStock: true },
    { id: 29, title: "Sony WH-1000XM5", category: "Aksessuarlar", price: 349, inStock: true },
    { id: 30, title: "Anker 100W GaN Charger", category: "Aksessuarlar", price: 69, inStock: true },
  ]

  const searchinput = input.trim().toLowerCase()

  function handleChange(event) {
    setInput(event.target.value)
  }

  const filtred = products.filter((product) => {
    if (searchinput === "") return true
    return (
      String(product.id) === searchinput ||
      product.title.toLowerCase().includes(searchinput)
    )
  })

return (
    <div className="box">
      <input
        type="text"
        className="input"
        onChange={handleChange}
        placeholder="ID yoki nomini yozing..."
      />

      <div className="list">
        {filtred.map((product) => (
          <div key={product.id} className="card">
            <h4>{product.id}. {product.title}</h4>
            <p>Kategoriya: {product.category} </p>
              <h3>Narxi: ${product.price}</h3> 
          </div>
        ))}
      </div>
    </div>
  )
}

export default App