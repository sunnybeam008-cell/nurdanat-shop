import { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { Button, Input } from "antd";

import Context from "../Context";
import Header from "../components/header/header";

const { TextArea } = Input;

function Product() {
    const { id } = useParams();

    const { products, clickHandler, editProduct } = useContext(Context);

    const product = products.find(
        item => item.id === Number(id)
    );

    const [edit, setEdit] = useState(false);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [brand, setBrand] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [img, setImg] = useState("");

    function editHandler() {
        setName(product.name);
        setPrice(product.price);
        setBrand(product.brand);
        setCategory(product.category);
        setDescription(product.description);
        setImg(product.img);
        setEdit(true);
    }

    function saveHandler() {
        if (
            name === "" ||
            price === "" ||
            brand === "" ||
            category === "" ||
            description === "" ||
            img === ""
        ) {
            return;
        }

        editProduct({
            id: product.id,
            name: name,
            price: Number(price),
            brand: brand,
            category: category,
            description: description,
            img: img
        });

        setEdit(false);
    }

    if (!product) {
        return (
            <>
                <Header />
                <div className="empty">
                    <h2>Товар не найден</h2>
                </div>
            </>
        );
    }

    return (
        <>
            <Header />

            <section className="product-page">

                {edit ? (
                    <div className="product-edit">

                        <h2>Изменить украшение</h2>

                        <label>Название</label>
                        <Input value={name} onChange={e => setName(e.target.value)} />

                        <label>Цена</label>
                        <Input type="number" value={price} onChange={e => setPrice(e.target.value)} />

                        <label>Бренд</label>
                        <Input value={brand} onChange={e => setBrand(e.target.value)} />

                        <label>Категория</label>
                        <Input value={category} onChange={e => setCategory(e.target.value)} />

                        <label>Описание</label>
                        <TextArea rows={4} value={description} onChange={e => setDescription(e.target.value)} />

                        <label>Фотография</label>
                        <Input value={img} onChange={e => setImg(e.target.value)} />

                        <Button className="buy-btn" onClick={saveHandler}>
                            Сохранить
                        </Button>

                        <Button onClick={() => setEdit(false)}>
                            Отмена
                        </Button>

                    </div>
                ) : (
                    <>
                        <img src={product.img} alt={product.name} />

                        <div className="product-info">

                            <p className="small-title">
                                {product.brand}
                            </p>

                            <h1>{product.name}</h1>

                            <p className="product-category">
                                {product.category}
                            </p>

                            <p className="product-description">
                                {product.description}
                            </p>

                            <h2 className="price">
                                {product.price} сом
                            </h2>
                            <Button
                                className="buy-btn"
                                onClick={() => clickHandler(product)}
                            >
                                Добавить в корзину
                            </Button>

                            <Button
                                className="edit-btn"
                                onClick={editHandler}
                            >
                                Изменить товар
                            </Button>

                        </div>
                    </>
                )}

            </section>
        </>
    );
}

export default Product;