import { Link } from "react-router-dom";
import { useContext } from "react";
import { ShoppingOutlined } from "@ant-design/icons";
import Context from "../../Context";

function Header() {
    const { cart } = useContext(Context);

    const count = cart.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);

    return (
        <header className="header">

            <Link to="/" className="logo">
                NURDANAT<span>✧</span>
            </Link>

            <nav>
                <Link to="/">Главная</Link>
                <Link to="/catalog">Каталог</Link>
                <Link to="/about">О нас</Link>
                <Link to="/addProduct">Добавить товар</Link>
            </nav>

            <Link to="/cart" className="cart-link">
                <ShoppingOutlined />
                Корзина ({count})
            </Link>

        </header>
    );
}

export default Header;