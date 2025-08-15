import React from "react";
import { ButtonContainer } from "../Cart/styles";
import { Button, PaymentOption, PaymentOptions,  Title } from "./styles";
import { AppContainer } from "../../styles/styles";


const PaymentStep = ({ paymentMethod, setPaymentMethod, nextStep, prevStep}) => {
    const handleSelect = (method) => {
        setPaymentMethod(method);
    };

    // const handleNext = () => {
    //     if(paymentMethod) nextStep();
    //     else alert("Selecciona un método de pago");
    // };

    return (
        <AppContainer>
            <Title>Método de pago</Title>
            <PaymentOptions>
                <PaymentOption>
                    <input
                        type="radio"
                        name="payment"
                        value="Tarjeta"
                        onChange={() => handleSelect("Tarjeta")}
                    />
                    <label htmlFor="tarjeta">Tarjeta</label>
                </PaymentOption>
                <PaymentOption>
                    <input
                        type="radio"
                        name="payment"
                        value="Paypal"
                        onChange={() => handleSelect("Paypal")}
                    />
                    <label htmlFor="paypal">Paypal</label>
                </PaymentOption>
                <PaymentOption>
                    <input
                        type="radio"
                        name="payment"
                        value="Efectivo"
                        onChange={() => handleSelect("Efectivo")}
                    />
                    <label htmlFor="efectivo">Efectivo</label>
                </PaymentOption>       
            </PaymentOptions>
            <ButtonContainer>
                <Button onClick={prevStep}>Regresar</Button>
                <Button onClick={nextStep}>Siguiente</Button>
            </ButtonContainer>
        </AppContainer>
    );
};

export default PaymentStep;