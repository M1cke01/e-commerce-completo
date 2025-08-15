import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "../../components/ProductCard/index";
import { List, CartBage, CartIcon, CartIconWrapper, CartButton } from "./styled";
import { fetchProducts } from "../../redux/slices/productsSlice";
import { ASYNC_STATUS } from "../../constants/asyncStatus";
import { addToCart, removeFromCart, setCartItems } from "../../redux/slices/cartSlice";
import { AppHeader, HeaderTitle, ProductContainer } from "../../styles/styles";
// import { ButtonQuit, ButtonReturn } from "../AddProduct/styles";
import { ButtonLogout } from "../Login/styles";
import { useNavigate } from "react-router-dom";
import { clearUser } from "../../redux/slices/userSlice";
//import { FaShoppingCart } from "react-icons/fa";

const ProductList = () => {
    const dispatch = useDispatch();
    const { items, status } = useSelector(state => state.products);
    const cartItems = useSelector(state => state.cart.items);
    const cartCount = cartItems.reduce((total, item) => total + (item.quantity || 1), 0);
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    useEffect(() => {
        const savedCart = localStorage.getItem("cart");
        if (savedCart) {
            dispatch(setCartItems(JSON.parse(savedCart)));
        }
    }, [dispatch]);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const handleAddToCart = (product) => {
        dispatch(addToCart(product));
    }
    const handleRemoveFromCart = (product) => {
        dispatch(removeFromCart(product));
    }

    const handleLogout = () => {
        dispatch(clearUser());
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <ProductContainer>
            <AppHeader>
                <ButtonLogout onClick={handleLogout}>Cerrar sesión</ButtonLogout>

                <HeaderTitle>Lista de productos</HeaderTitle>
                
                <CartIconWrapper>
                        <CartIcon />
                        {cartCount > 0 && (
                            <CartBage>
                                {cartCount}
                            </CartBage>
                        )}
                </CartIconWrapper>
            </AppHeader>

            {status === ASYNC_STATUS.PENDING && <div>Loading...</div>}
            {status === ASYNC_STATUS.REJECTED && <div>Error al cargar los productos</div>}
            {status === ASYNC_STATUS.FULFILLED && (
                <List>
                {items.map((product) => (
                    <ProductCard 
                        key={product.id} 
                        product={product} 
                        onAddToCart={() => handleAddToCart(product)}
                        onRemoveFromCart={() => handleRemoveFromCart(product)}
                    />
                ))}
            </List>
            )}
            
            <CartButton onClick={() => navigate('/cart')}>Ver Carrito</CartButton>

        </ProductContainer>
    );
};

export default ProductList;