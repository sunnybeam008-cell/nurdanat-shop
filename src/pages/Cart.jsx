import { useState } from "react";
import { Button, Card } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { changeQuantity, removeItem } from "../features/counter/CounterSlice";
import Header from "../components/header/header";

function Cart() {
    const cart = useSelector(state => state.counter.cart);
    const total = useSelector(state => state.counter.value);
    const dispatch = useDispatch();

    const [checkout, setCheckout] = useState(false);

    function confirmHandler() {
        const message =
            "Здравствуйте! Хочу оформить заказ:\n\n" +
            cart.map(item =>
                item.name + " — " +
                item.quantity + " шт. — " +
                Number(item.price) * item.quantity + " сом"
            ).join("\n") +
            "\n\nИтого: " + total + " сом";

        window.open(
            "https://wa.me/996502016010?text=" + encodeURIComponent(message),
            "_blank"
        );

        setCheckout(false);
    }

    return (
        <>
            <Header />

            <section className="cart-page">
                <h1>Моя корзина</h1>

                {cart.length === 0 ? (
                    <h2>Корзина пока пуста</h2>
                ) : (
                    <>
                        <div className="cart-list">
                            {cart.map((item, index) => (
                                <Card className="cart-card" key={index}>
                                    <img
                                        src={item.img}
                                        alt={item.name}
                                        className="cart-image"
                                    />

                                    <div className="cart-info">
                                        <h2>{item.name}</h2>
                                        <p>{item.price} сом</p>

                                        <div className="quantity">
                                            <Button
                                                onClick={() =>
                                                    dispatch(changeQuantity({
                                                        index,
                                                        amount: -1
                                                    }))
                                                }
                                                disabled={item.quantity <= 1}
                                            >
                                                -
                                            </Button>

                                            <span>{item.quantity}</span>

                                            <Button
                                                onClick={() =>
                                                    dispatch(changeQuantity({
                                                        index,
                                                        amount: 1
                                                    }))
                                                }
                                            >
                                                +
                                            </Button>
                                        </div>

                                        <p>
                                            Сумма: {Number(item.price) * item.quantity} сом
                                        </p>

                                        <Button
                                            danger
                                            onClick={() =>
                                                dispatch(removeItem(index))
                                            }
                                        >
                                            Удалить
                                        </Button>
                                    </div>
                                </Card>
                            ))}
                        </div>

                        <div className="cart-total">
                            <h2>Итого: {total} сом</h2>

                            <Button
                                type="primary"
                                onClick={() => setCheckout(true)}
                            >
                                Оформить заказ
                            </Button>
                        </div>
                    </>
                )}

                {checkout && (
                    <div className="checkout">
                        <Card className="receipt">
                            <h1>NURDANAT</h1>
                            <h2>Ваш заказ</h2>

                            {cart.map((item, index) => (
                                <p key={index}>
                                    {item.name} — {item.quantity} шт. —{" "}
                                    {Number(item.price) * item.quantity} сом
                                </p>
                            ))}

                            <h2>Итого: {total} сом</h2>

                            <Button
                                type="primary"
                                onClick={confirmHandler}
                            >
                                Заказать через WhatsApp
                            </Button>

                            <Button onClick={() => setCheckout(false)}>
                                Назад
                            </Button>
                        </Card>
                    </div>
                )}
            </section>
        </>
    );
}

export default Cart;