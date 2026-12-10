import { useContext, useState } from "react";
import { Input, Button } from "antd";

import Context from "../Context";
import Header from "../components/header/header";

const { TextArea } = Input;

function AddProduct() {
    const { addProduct } = useContext(Context);

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [brand, setBrand] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [img, setImg] = useState("");

    function addHandler() {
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

        const newProduct = {
            id: Date.now(),
            name: name,
            price: Number(price),
            brand: brand,
            category: category,
            description: description,
            img: img
        };

        addProduct(newProduct);

        setName("");
        setPrice("");
        setBrand("");
        setCategory("");
        setDescription("");
        setImg("");
    }

    return (
        <>
            <Header />

            <section className="add-page">

                <p className="small-title">
                    NURDANAT JEWELRY
                </p>

                <h1>Добавить украшение</h1>

                <p className="subtitle">
                    Создайте новую позицию в нашей коллекции
                </p>

                <div className="add-content">

                    <div className="add-decoration">
                        <p className="small-title">EXCLUSIVE COLLECTION</p>

                        <h2>NURDANAT</h2>

                        <div className="gift">
                            ✧
                        </div>

                        <h3>Elegance in Every Detail</h3>

                        <p>
                            Каждое украшение — маленькая история красоты.
                        </p>
                    </div>

                    <div className="add-form">

                        <label>Название украшения</label>
                        <Input
                            placeholder="Например, Diamond Ring"
                            value={name}
                            onChange={e => setName(e.target.value)}
                        />

                        <label>Цена (сом)</label>
                        <Input
                            type="number"
                            placeholder="Введите цену"
                            value={price}
                            onChange={e => setPrice(e.target.value)}
                        />

                        <label>Бренд</label>
                        <Input
                            placeholder="Название бренда"
                            value={brand}
                            onChange={e => setBrand(e.target.value)}
                        />

                        <label>Категория</label>
                        <Input
                            placeholder="Кольца, серьги, браслеты..."
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                        />

                        <label>Описание</label>
                        <TextArea
                            placeholder="Расскажите об украшении..."
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            rows={4}
                        />

                        <label>Ссылка на фотографию</label>
                        <Input
                            placeholder="Вставьте ссылку на изображение"
                            value={img}
                            onChange={e => setImg(e.target.value)}
                        />
              <Button
                            className="buy-btn add-btn"
                            onClick={addHandler}
                        >
                            Добавить товар
                        </Button>

                    </div>
                </div>
            </section>
        </>
    );
}

export default AddProduct;