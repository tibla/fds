
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Swal from 'sweetalert2'
import clothes, { promoCodes } from '../../data.js'
import './Checkout.css'

export default function Checkout({ cart, promo, clearCart }) {
  const [surname, setSurname] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')

  const [delivery, setDelivery] = useState('Нова пошта')
  const [payment, setPayment] = useState('При отриманні')

  const [city, setCity] = useState('')
  const [cities, setCities] = useState([])
  const [selectedCity, setSelectedCity] = useState(null)

  // Отримуємо товари з кошика
  const cartProducts = cart.map(item => {
    const product = clothes.find(
      product => product.id === item.id
    )

    return {
      ...product,
      quantity: item.quantity,
      size: item.size,
      color: item.color
    }
  }).filter(product => product.id)

  // Рахуємо вартість товарів
  const productsTotal = cartProducts.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  )

  const deliveryPrice = 0
  const discount = Math.round(productsTotal * (promoCodes[promo] || 0)) / 100
  const total = productsTotal - discount + deliveryPrice

  // Пошук міст Новою поштою
  async function searchCities(value) {
    try {
      const response = await fetch(
        'https://api.novaposhta.ua/v2.0/json/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            apiKey: '5543d3f63a80cde63ab5f229ba09dbda',
            modelName: 'Address',
            calledMethod: 'searchSettlements',
            methodProperties: {
              CityName: value,
              Limit: 10,
              Page: 1
            }
          })
        }
      )

      const result = await response.json()

      if (result.success) {
        setCities(result.data[0]?.Addresses || [])
      } else {
        setCities([])
      }

    } catch (error) {
      console.log('Помилка:', error)
      setCities([])
    }
  }

  // Автоматичний пошук міста
  useEffect(() => {
    if (city.trim().length < 2 || selectedCity) {
      setCities([])
      return
    }

    const timer = setTimeout(() => {
      searchCities(city)
    }, 500)

    return () => clearTimeout(timer)
  }, [city, selectedCity])

  // Вибір міста
  function handleSelectCity(item) {
    setSelectedCity(item)
    setCity(item.Present)
    setCities([])
  }

  // Оформлення замовлення
  function handleOrder(event) {
    event.preventDefault()

    if (cartProducts.length === 0) {
      Swal.fire('Помилка', 'Ваш кошик порожній!', 'error')
      return
    }

    if (!selectedCity) {
      Swal.fire(
        'Помилка',
        'Будь ласка, оберіть місто зі списку!',
        'error'
      )
      return
    }

    Swal.fire({
      title: 'Замовлення оформлено!',
      text: `Дякуємо, ${name}! Ваше замовлення прийнято.`,
      icon: 'success',
      confirmButtonText: 'Добре'
    })

    console.log('Прізвище:', surname)
    console.log('Ім’я:', name)
    console.log('Телефон:', phone)
    console.log('Email:', email)
    console.log('Місто:', selectedCity.Present)
    console.log('Товари:', cartProducts)
    console.log('Доставка:', delivery)
    console.log('Оплата:', payment)
    console.log('До сплати:', total)

    clearCart()
  }

  return (
    <div className="checkout">

      <h1>Оформлення замовлення</h1>

      <form onSubmit={handleOrder}>

        {/* Товари */}

        <div className="checkout-block">
          <h2>1. Товари в замовленні</h2>

          {cartProducts.map(product => (
            <div className="checkout-item" key={product.id + '-' + product.size}>

              <img src={product.img} onError={e => { if (!e.currentTarget.dataset.fallback) { e.currentTarget.dataset.fallback = "1"; e.currentTarget.src = product.localImg; } }} alt={product.title} />

              <div>
                <h3>{product.title}</h3>

                {product.size && <p>Розмір: {product.size}</p>}

                {product.color && <p>Колір: {product.color}</p>}

                <p>Кількість: {product.quantity}</p>

                <p>
                  Ціна: {product.price * product.quantity} грн
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* Дані отримувача */}

        <div className="checkout-block">
          <h2>2. Дані отримувача</h2>

          <input
            type="text"
            placeholder="Прізвище"
            value={surname}
            onChange={e => setSurname(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Ім'я"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

          <input
            type="tel"
            placeholder="Номер телефону"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Доставка та оплата */}

        <div className="checkout-block">
          <h2>3. Доставка та оплата</h2>

          <label>Спосіб доставки:</label>

          <select
            value={delivery}
            onChange={e => setDelivery(e.target.value)}
          >
            <option>Нова пошта</option>
          </select>

          <label>Місто доставки:</label>

          <div className="city-search">

            <input
              type="text"
              placeholder="Введіть назву міста..."
              value={city}
              onChange={e => {
                setCity(e.target.value)
                setSelectedCity(null)
              }}
              autoComplete="off"
              required
            />

            {cities.length > 0 && (
              <div className="city-list">
                {cities.map(item => (
                  <div
                    key={item.Ref}
                    className="city-option"
                    onClick={() => handleSelectCity(item)}
                  >
                    {item.Present}
                  </div>
                ))}
              </div>
            )}

          </div>

          {selectedCity && (
            <p className="selected-city">
              Обране місто: {selectedCity.Present}
            </p>
          )}

          <label>Спосіб оплати:</label>

          <select
            value={payment}
            onChange={e => setPayment(e.target.value)}
          >
            <option>При отриманні</option>
            <option>Карткою онлайн</option>
          </select>
        </div>

        {/* Підсумок замовлення */}

        <div className="checkout-block">
          <h2>4. Підсумок замовлення</h2>

          <p>Вартість товарів: {productsTotal} грн</p>

          <p>Знижка: {discount} грн</p>
          <p>Вартість доставки: {deliveryPrice} грн</p>

          <h2>До сплати: {total} грн</h2>

          <button type="submit">
            Підтвердити замовлення
          </button>
        </div>

      </form>

      <Link to="/Cart">
        Повернутися до кошика
      </Link>

    </div>
  )
}
