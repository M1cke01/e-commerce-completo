import React, {useState} from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Input, LoginContainer, LoginForm, Title} from "./styles";
import { Link, useNavigate } from 'react-router-dom'
import { ASYNC_STATUS } from "../../constants/asyncStatus";
import { loginUser } from "../../redux/slices/userSlice"


const Login = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { status } = useSelector(state => state.user);

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const enter = await dispatch(loginUser({ email, password }));
            if (loginUser.fulfilled.match(enter)) {
                navigate('/productlist');
            } else {
                console.log("Error al iniciar sesión");
            }
        } catch (error) {
            console.log("Error al iniciar sesión", error);
        }
    };

    return (
        <LoginContainer>
            <LoginForm onSubmit={handleLogin}>
                <Title>Login</Title>
                <Input 
                    type="text"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <Input 
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <Button type="submit">Login</Button>
                {status === ASYNC_STATUS.REJECTED && <p>Si</p>}
                <p>¿No tienes cuenta? <Link to="/register">Registrate</Link></p>
            </LoginForm>
        </LoginContainer>
    );
};

export default Login;