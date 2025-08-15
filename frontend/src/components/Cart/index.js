import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, removeFromCart } from "../../redux/slices/cartSlice";
import { AppContainer, BackButton, ButtonContainer, CartContainer, CheckoutButton, ClearButton, EmptyTitle, Item, ItemDescription, ItemImage, ItemInfo, ItemName, ItemPrice, ItemsList, RemoveButton, Summary, Title } from "./styles";
import { useNavigate } from "react-router-dom";

const Cart = () => {
    const dispatch = useDispatch();
    const items = useSelector(state => state.cart.items);
    const navigate = useNavigate();

    const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
    const totalPrice = items.reduce((acc, item) => acc + (parseFloat(item.product.precio) * item.quantity), 0);

    const handleClear = () => {
        dispatch(clearCart());
    };

    return (
        <AppContainer>
            <CartContainer>
                <Title>Carrito</Title>

                {items.length === 0 ? (
                    <EmptyTitle>El carrito está vacío</EmptyTitle>
                ) : (
                <ItemsList>
                    {items.map(( {product, quantity} ) => (
                        <Item key={product.id}>
                            <ItemImage src={product.imagen} alt= {product.nombre} />
                                <ItemInfo>          
                                    <ItemName>{product.nombre}</ItemName>        
                                    <ItemDescription>{product.descripcion}</ItemDescription>          
                                    <ItemPrice>${parseFloat(product.precio).toFixed(2)} x {quantity}</ItemPrice>
                                </ItemInfo>
                                <RemoveButton onClick={() => dispatch(removeFromCart(product))}>
                                    Quitar
                                </RemoveButton>
                        </Item>
                    ))}
                </ItemsList>
                )}
                <Summary>
                    <p>Total de productos: {totalItems}</p>
                    <p>Total a pagar: ${totalPrice.toFixed(2)}</p>
                </Summary>
                <ButtonContainer>
                    <BackButton onClick={() => navigate('/productlist')}>Volver a productos</BackButton>
                    <ClearButton onClick={handleClear}>Limpiar carrito</ClearButton>
                    <CheckoutButton onClick={() => navigate('/checkout')}>Contiuar a pago</CheckoutButton>
                </ButtonContainer>
            </CartContainer>
        </AppContainer>
    );
};

export default Cart;