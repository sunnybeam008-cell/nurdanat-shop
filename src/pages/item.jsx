import { Button, Card, Input } from "antd";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import Context from "../Context";
import { useDispatch} from "react-redux";

import {
  increment,
} from "../features/counter/CounterSlice"


function Item({ item }) {
    const { editProduct } = useContext(Context);
    const dispatch = useDispatch()
    // const cart = useSelector(state => state.counter.cart)

    const [edit, setEdit] = useState(false);
    const [name, setName] = useState(item.name);
    const [price, setPrice] = useState(item.price);
    const [brand, setBrand] = useState(item.brand);
    const [category, setCategory] = useState(item.category);
    const [description, setDescription] = useState(item.description);
    const [img, setImg] = useState(item.img);

    function saveHandler() {
        editProduct({
            ...item,
            name,
            price: Number(price),
            brand,
            category,
            description,
            img
        });

        setEdit(false);
    }

    function cancelHandler() {
        setName(item.name);
        setPrice(item.price);
        setBrand(item.brand);
        setCategory(item.category);
        setDescription(item.description);
        setImg(item.img);
        setEdit(false);
    }

    return (
        <Card className="jewel-card">
            {edit ? (
                <div className="edit-form">
                    <Input
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Название"
                    />

                    <Input
                        value={price}
                        onChange={e => setPrice(e.target.value)}
                        placeholder="Цена"
                    />

                    <Input
                        value={brand}
                        onChange={e => setBrand(e.target.value)}
                        placeholder="Бренд"
                    />

                    <Input
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                        placeholder="Категория"
                    />

                    <Input.TextArea
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        placeholder="Описание"
                    />

                    <Input
                        value={img}
                        onChange={e => setImg(e.target.value)}
                        placeholder="Фото"
                    />

                    <div className="edit-actions">
                        <Button type="primary" onClick={saveHandler}>
                            Сохранить
                        </Button>

                        <Button onClick={cancelHandler}>
                            Отмена
                        </Button>
                    </div>
                </div>
            ) : (
                <div>
                    <Link to={"/product/" + item.id}>
                        <img
                            className="jewel-img"
                            src={item.img}
                            alt={item.name}
                        />
                    </Link>

                    <p className="jewel-brand">{item.brand}</p>

                    <Link to={"/product/" + item.id}>
                        <h3>{item.name}</h3>
                    </Link>

                    <p className="jewel-category">{item.category}</p>

                    <p className="description">{item.description}</p>

                    <p className="price">{item.price} сом</p>

                    <div className="edit-actions">
                        <Button onClick={() => dispatch(increment(item))}>
                            В корзину
                        </Button>

                        {/* <Button onClick={() => setEdit(true)}>
                            Изменить
                        </Button> */}
                    </div>
                </div>
            )}
        </Card>
    );
}

export default Item;