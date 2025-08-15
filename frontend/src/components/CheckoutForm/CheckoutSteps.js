import React, { useState } from "react";
//import { AppContainer } from "../../styles/styles";
import AddressStep from "./AddressStep";
import ProgressBar from "./ProgressBar";
import ConfirmationStep from "./ConfirmationStep";
import PaymentStep from "./PaymentStep";
import FinishOrder from "./FinishOrder";
import { CheckoutCointainer } from "./styles";

const CheckoutSteps = () => {
    const [step, setStep] = useState(1);
    const [address, setAddress] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("");
    const totalSteps = 4;

    return (
        
        <CheckoutCointainer>
            <ProgressBar step={step} totalSteps={totalSteps}/>

            {step === 1 && <AddressStep address={address} setAddress={setAddress} nextStep={() => setStep(2)} />}
            {step === 2 && <PaymentStep paymentMethot={paymentMethod} setPaymentMethod={setPaymentMethod} prevStep={() => setStep(1)} nextStep={() => setStep(3)} />}
            {step === 3 && <ConfirmationStep address={address} paymentMethod={paymentMethod} prevStep={() => setStep(2)} nextStep={() => setStep(4)}/>}
            {step === 4 && <FinishOrder />}
        </CheckoutCointainer>
    );
};

export default CheckoutSteps;