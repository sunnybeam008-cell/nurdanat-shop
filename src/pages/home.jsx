import { Link } from "react-router-dom";
import Header from "../components/header/header";

function Home() {
    return (
        <>
            <Header />

            <section className="hero">
                <div className="hero-text">
                    <p className="small-title">NURDANAT JEWELRY</p>

                    <h1>
                        Beauty in
                        <br />
                        Every Detail
                    </h1>

                    <p>
                        Нежность в каждом украшении.
                        Найдите то, что подчеркнёт вашу индивидуальность.
                    </p>

                    <Link to="/catalog" className="main-btn">
                        Смотреть коллекцию
                    </Link>
                </div>

                <div className="hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900"
                        alt="Элегантное золотое украшение"
                    />
                </div>
            </section>

            <section className="bestsellers">
                <p className="small-title">OUR COLLECTION</p>

                <h2>Красота в деталях</h2>

                <p className="subtitle">
                    Украшения для особенных моментов
                </p>

                <div className="best-grid">
                    <img
                        src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500"
                        alt="Золотые украшения"
                    />

                    <img
                        src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=500"
                        alt="Изящное кольцо"
                    />

                    <img
                        src="https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=500"
                        alt="Женственное украшение"
                    />

                    <img
                        src="https://images.unsplash.com/photo-1630019852942-f89202989a59?w=500"
                        alt="Коллекция украшений"
                    />
                </div>

                <Link to="/catalog" className="main-btn">
                    Весь каталог
                </Link>
            </section>

            <section className="brand-section">
                <p>TIFFANY & CO.</p>
                <p>CARTIER</p>
                <p>CHANEL</p>
                <p>DIOR</p>
                <p>BVLGARI</p>
            </section>

            <section className="home-message">
                <p className="small-title">MADE WITH LOVE</p>

                <h2>
                    Маленькое украшение.
                    <br />
                    Большая история.
                </h2>

                <p>
                    Мы верим, что красота скрывается в мелочах.
                </p>

                <Link to="/about" className="main-btn">
                    О нашем магазине
                </Link>
            </section>

            <footer className="footer">
                <h2>NURDANAT</h2>

                <p>Jewelry for every special moment</p>

                <div className="footer-links">
                    <Link to="/">Главная</Link>
                    <Link to="/catalog">Каталог</Link>
                    <Link to="/about">О магазине</Link>
                </div>

                <p>© 2026 NURDANAT Jewelry Store</p>
            </footer>
        </>
    );
}

export default Home;