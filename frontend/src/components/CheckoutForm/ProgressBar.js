import React from "react";
import { Container, FillerStyle, StepText } from "./styles";

const ProgressBar = ({ step, totalSteps }) => {
    const percentage = (step / totalSteps) * 100;

    return (
        <Container>
            <FillerStyle percentage={percentage}/>
            <StepText>
                Paso {step} de {totalSteps}
            </StepText>
        </Container>
    );
};

export default ProgressBar;