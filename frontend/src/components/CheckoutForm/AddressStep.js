import React, { useState } from "react";
import { AppContainer } from "../../styles/styles";
import { BackButton, ButtonContainer, NextButton, Title } from "../Cart/styles";
import { useNavigate } from "react-router-dom";
import { InputContainer, TextInput } from "./styles";

const AddressStep = ({ address, setAddress, nextStep }) => {
    const [localAddress, setLocalAddress] = useState(address);
    const navigate = useNavigate();

    const handleNext = () => {
        setAddress(localAddress);
        nextStep();
    };

    return (
        <AppContainer>
            <Title>Dirección de envío</Title>
            <InputContainer>
                <TextInput 
                    type="text"
                    placeholder="Ingresa tu dirección"
                    value={localAddress}
                    onChange={e => setLocalAddress(e.target.value)}
                />
            </InputContainer>
            <ButtonContainer>
                <BackButton onClick={() => navigate('/cart')}>Volver a carrito</BackButton>
                <NextButton onClick={handleNext}>Siguiente</NextButton>
            </ButtonContainer>
        </AppContainer>
    );
};

export default AddressStep;