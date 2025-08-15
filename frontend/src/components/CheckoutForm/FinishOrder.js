import React from "react";
import { Button, FinishContainer, Title } from "./styles";
import { useNavigate } from "react-router-dom";

const FinishOrder = () => {
    const navigate = useNavigate();

    return (
        <>
            <FinishContainer>
                <Title>¡Gracias pos su compra!</Title>
                <p>Su pedido ha sido procesado correctamente</p>
                <Button onClick={() => navigate('/productlist')}>Volver al inicio</Button>
            </FinishContainer>
        </>
    );
};

export default FinishOrder;