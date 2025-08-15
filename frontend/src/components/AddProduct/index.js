import React, { useEffect } from "react";
import { Button, ButtonContainer, CartButton, FormContainer, ProductImage, ProductItem, ProductList, ProductName, ProductPrice} from "./styles";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../redux/slices/productsSlice";


const AddProduct = ({ setViewCart, addToCart, cart, cartCount }) => {
    const dispatch = useDispatch();

    const products = useSelector((state) => state.products.items);
    const status = useSelector((state) => state.products.status);
    const error = useSelector((state) => state.products.error);

    useEffect(() => {
        if (status === "idle") {
            dispatch(fetchProducts());
        }
    }, [status, dispatch]);

    if (status === "loading") return <p>Cargando productos...</p>;
    if (status === "failed") return <p>Error: {error}</p>;

    return(
        <FormContainer>
            <ProductList>
                {products.map((product) => (
                    <ProductItem key={product.id}>
                        <ProductImage src={product.imagen} alt= {""} />
                        <ProductName>{product.nombre}</ProductName>
                        <ProductPrice> ${product.precio}</ProductPrice>
                        <Button onClick={() => addToCart(product.id)}>Agregar al carrito</Button>  
                        <span>Cantidad: {cart[product.id] || 0}</span>
                    </ProductItem>
                ))}
            </ProductList>
            <ButtonContainer>
                <CartButton onClick={() => setViewCart(true)}>
                    Ver carrito ({cartCount})
                </CartButton>
            </ButtonContainer>
        </FormContainer>
    )

}


export default AddProduct;