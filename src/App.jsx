import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useState } from "react";
import Context from "./Context";

import Home from "./pages/home";
import Catalog from "./pages/catalog";
import Product from "./pages/product";
import AddProduct from "./pages/AddProduct";
import Cart from "./pages/Cart";
import About from "./pages/about";

const router = createBrowserRouter([
    { path: "/", element: <Home /> },
    { path: "/catalog", element: <Catalog /> },
    { path: "/product/:id", element: <Product /> },
    { path: "/addProduct", element: <AddProduct /> },
    { path: "/cart", element: <Cart /> },
    { path: "/about", element: <About /> },
]);

function App() {

    const [products, setProducts] = useState(() => {
        return JSON.parse(localStorage.getItem("products")) || [];
    });

    const [cart, setCart] = useState(() => {
        return JSON.parse(localStorage.getItem("cart")) || [];
    });

    function addProduct(product) {
        const newProducts = [...products, product];

        setProducts(newProducts);
        localStorage.setItem("products", JSON.stringify(newProducts));
    }

    function editProduct(product) {
        const newProducts = products.map(item =>
            item.id === product.id ? product : item
        );

        setProducts(newProducts);
        localStorage.setItem("products", JSON.stringify(newProducts));

        const newCart = cart.map(item =>
            item.id === product.id
                ? { ...item, ...product }
                : item
        );

        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
    }

    function clickHandler(product) {
        const newCart = [...cart];

        const index = newCart.findIndex(
            item => item.id === product.id
        );

        if (index !== -1) {
            newCart[index].quantity += 1;
        } else {
            newCart.push({
                ...product,
                price: Number(product.price),
                quantity: 1
            });
        }

        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
    }

    function changeQuantity(id, amount) {
        const newCart = cart.map(item => {
            if (item.id === id) {
                return {
                    ...item,
                    quantity: item.quantity + amount
                };
            }

            return item;
        });

        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
    }

    function deleteHandler(index) {
        const newCart = cart.filter((item, i) => i !== index);

        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
    }

    function clearCart() {
        setCart([]);
        localStorage.setItem("cart", JSON.stringify([]));
    }

    return (
        <Context.Provider value={{
            products,
            cart,
            addProduct,
            editProduct,
            clickHandler,
            changeQuantity,
            deleteHandler,
            clearCart
        }}>
            <RouterProvider router={router} />
        </Context.Provider>
    );
}

export default App;