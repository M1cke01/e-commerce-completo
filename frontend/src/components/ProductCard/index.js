import React from "react";
//import { useDispatch } from "react-redux";
//import { addToCart } from "../../redux/slices/cartSlice";
import { Card, Image, Info, Title, Price, AddButton } from "../AddProduct/styles";

const ProductCard = ({ product, onAddToCart, onRemoveFromCart }) => {
    //const dispatch = useDispatch();

    return (
        <Card>
            <Image src={product.imagen} alt={product.nombre} />
            <Info>
                <Title>{product.nombre}</Title>
                <Price>${product.precio}</Price>
                <AddButton onClick={onAddToCart}>Add to Cart</AddButton>
                <AddButton onClick={onRemoveFromCart}>Remove from cart</AddButton>
            </Info>
        </Card>
    );
};

export default ProductCard;