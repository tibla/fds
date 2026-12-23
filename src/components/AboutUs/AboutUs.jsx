
import './AboutUs.css'

export default function AboutUs() {
    return (
        <div className="page about">

            <section className="about_content">
                <div className="about_text">
                    <h1>ПРО НАС</h1>

                    <p>
                        SHOP.CO — інтернет-магазин сучасного
                        одягу, створений для тих, хто любить
                        стиль, комфорт і якість.
                    </p>
                </div>

                <div className="about_image">
                    {}
                </div>
            </section>

            <section className="advantages">

                <div className="advantage">
                    <h2>Швидка доставка</h2>
                    <p>Отримуйте свої замовлення вчасно.</p>
                </div>

                <div className="advantage">
                    <h2>Перевірена якість</h2>
                    <p>Ми дбаємо про якість кожного товару.</p>
                </div>

                <div className="advantage">
                    <h2>Підтримка клієнтів</h2>
                    <p>Завжди готові відповісти на ваші запитання.</p>
                </div>

            </section>

        </div>
    )
}
