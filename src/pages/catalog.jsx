import { useContext, useState } from "react";
import { Input } from "antd";
import Context from "../Context";
import Header from "../components/header/header";
import List from "./list";

function Catalog() {
    const { products } = useContext(Context);

    const [search, setSearch] = useState("");

    const filteredProducts = products.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <Header />

            <section className="catalog-page">

                <p className="small-title">
                    NURDANAT COLLECTION
                </p>

                <h1>Наш каталог</h1>

                <p className="subtitle">
                    Найдите украшение для особенного момента
                </p>

                <Input
                    className="search-input"
                    placeholder="Поиск украшений..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                {products.length === 0 ? (
                    <div className="empty">
                        <h2>Коллекция скоро появится</h2>
                        <p>
                            Пока здесь нет украшений.
                            Добавьте первый товар в магазин!
                        </p>
                    </div>
                ) : filteredProducts.length === 0 ? (
                    <div className="empty">
                        <p>Украшения не найдены.</p>
                    </div>
                ) : (
                    <List products={filteredProducts} />
                )}

            </section>
        </>
    );
}

export default Catalog;