
import './Contacts.css'

export default function Contacts() {
    return (
        <div className="page contacts">

            <section className="contacts_content">

                <div className="contacts_info">
                    <h1>КОНТАКТИ</h1>

                    <p className="contacts_description">
                        Маєш запитання? Напиши нам —
                        ми завжди на зв'язку!
                    </p>

                    <div className="contact_list">

                        <div className="contact_item">
                            <p>+38 (099) 123-45-67</p>
                        </div>

                        <div className="contact_item">
                            
                            <p>shop.co@gmail.com</p>
                        </div>

                        <div className="contact_item">
                            
                            <p>м. Київ, вул. Хрещатик, 10</p>
                        </div>

                    </div>
                </div>

                <div className="contacts_image">
                    {}
                </div>

            </section>

        </div>
    )
}
