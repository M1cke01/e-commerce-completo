import React from "react";
import { useDispatch, useSelector } from "react-redux";
//import { useNavigate } from "react-router-dom";
import { clearCart } from "../../redux/slices/cartSlice";
import { List } from "../ProductList/styled";
import { ProductItem } from "../AddProduct/styles";
import { ItemDetails } from "../../styles/styles";
import { Button, ButtonConfirmation, ButtonGroup, ConfirmationContainer, InfoText, ItemImage, ItemInfo, Title, Total } from "./styles";
import { AppContainer } from "../Cart/styles";
import { createOrder } from "../../redux/slices/orderSlice";

const ConfirmationStep = ({ address, paymentMethod, prevStep, nextStep}) => {
    const dispatch = useDispatch();
    //const navigate = useNavigate();
    const cartItems = useSelector((state) => state.cart.items);
    const totalPrice = cartItems.reduce((total, item) => total + parseFloat(item.product.precio)*item.quantity,0);

    const handleConfirm = () => {
        const paymentMap = {
            'tarjeta':'card',
            'paypal':'paypal',
            'efectivo': 'cash'
        }

        const orderData = {
            direccion: address,
            payment_method: paymentMap[paymentMethod.toLowerCase()],
            items: cartItems.map(item => ({
                product: item.product.id,
                quantity: item.quantity
            }))
        };

        console.log("Enviando orden:", orderData);

        dispatch(createOrder(orderData));

        dispatch(clearCart());
        nextStep();
    };

    return (
        <AppContainer>
            <ConfirmationContainer>
                <Title>Confirmar orden</Title>
                <InfoText><strong>Dirección de envio:</strong>{address}</InfoText>
                <InfoText><strong>Metodo de pago:</strong>{paymentMethod}</InfoText>
                <List>
                    {cartItems.map(({ product, quantity }) => (
                        <ProductItem key ={product.id}>
                            <ItemDetails>
                                <ItemImage src={product.imagen} alt={product.nombre} />
                                <ItemInfo>
                                    <h4>{product.nombre}</h4>
                                    <p>${parseFloat(product.precio).toFixed(2)} x {quantity}</p>
                                </ItemInfo>
                            </ItemDetails>
                        </ProductItem>
                    ))}
                </List>
                <Total>Total a pagar: ${totalPrice.toFixed(2)}</Total>
                <ButtonGroup>
                    <Button onClick={prevStep}>Regresar</Button>
                    <ButtonConfirmation onClick={handleConfirm}>Confirmar compra</ButtonConfirmation>
                </ButtonGroup>
            </ConfirmationContainer>
        </AppContainer>
    );
};

export default ConfirmationStep;