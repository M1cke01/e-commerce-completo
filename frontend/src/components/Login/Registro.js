import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createUser } from "../../redux/slices/userSlice";
import { ASYNC_STATUS } from "../../constants/asyncStatus";
import { ButtonRegister, InputRegister, RegisterContainer, RegisterForm, Title } from "./styles";

const Register = () => {
    const [ email, setEmail ] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { status } = useSelector((state) => state.user);

    const handleRegister = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Las contraseñas no coinciden");
            return;
        }

        const payload = {
            username, email, password, password2: confirmPassword
        };

        console.log("Payload enviado:", payload);

        try {
            await dispatch(createUser({username, email, password, password2: confirmPassword})).unwrap();
            navigate('/productlist');
        } catch (err) {
            if (err.response && err.response.data) {
                alert(JSON.stringify(err.response.data));
            } else {
                alert("La contraseña es muy corta, debe de tener al menos 8 caracteres")
            }
            console.error("Error de registro",  err);
        }
    };

    return (
        <RegisterContainer>
            <RegisterForm onSubmit={handleRegister}>
                <div>
                    <Title>User</Title>
                    <InputRegister 
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <Title>Email</Title>
                    <InputRegister 
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <Title>Password</Title>
                    <InputRegister 
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <Title>Confirm password</Title>
                    <InputRegister 
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />
                </div>
                <ButtonRegister type="submit">Registrarme</ButtonRegister>
                {status === ASYNC_STATUS.REJECTED && <p>Error</p>}
            </RegisterForm>
        </RegisterContainer>
    )
};

export default Register