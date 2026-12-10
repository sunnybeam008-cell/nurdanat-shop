import Header from "../components/header/header";

function About() {
    return (
        <>
            <Header />

            <section className="about-page">

                <p className="small-title">
                    OUR STORY
                </p>

                <h1>О нашем магазине</h1>

                <p className="subtitle">
                    Красота в каждой детали
                </p>

                <div className="about-content">

                    <div className="about-image">
                        <img
                            src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800"
                            alt="Elegant jewelry"
                        />
                    </div>

                    <div className="about-text">

                        <h2>NURDANAT</h2>

                        <p>
                            Добро пожаловать в NURDANAT —
                            пространство элегантности, нежности и красоты.
                        </p>

                        <p>
                            Мы верим, что украшения — это не просто
                            аксессуары. Они помогают сохранить воспоминания,
                            подчеркнуть индивидуальность и сделать
                            каждый момент особенным.
                        </p>

                        <p>
                            В нашей коллекции представлены изящные
                            кольца, серьги, браслеты и ожерелья.
                            Мы стремимся, чтобы каждая покупка
                            приносила радость и вдохновение.
                        </p>

                        <p>
                            NURDANAT — место, где каждая деталь
                            наполнена красотой и особенным смыслом.
                        </p>

                        <span>Elegance in Every Detail</span>

                    </div>
                </div>

                <div className="contact-section">

                    <p className="small-title">
                        CONTACT US
                    </p>

                    <h2>Свяжитесь с нами</h2>

                    <p>
                        Будем рады ответить на ваши вопросы
                        и помочь с выбором украшения.
                    </p>

                    <div className="contact-links">

                        <a href="mailto:nurdanat.jewelry@gmail.com">
                            <span>✉</span>
                            nurdanat.jewelry@gmail.com
                        </a>

                        <a
                            href="https://wa.me/996502016010"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <span>♡</span>
                            +996 502 016 010
                        </a>

                    </div>

                </div>

            </section>
        </>
    );
}

export default About;