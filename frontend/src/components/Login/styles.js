import styled from "styled-components";

const LoginContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    max-width: 600px;
    margin: 0 auto;
    padding: 30px;
    border-radius: 12px;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    color: #215455;
    text-align: center;
`;

const LoginForm = styled.form`
    background-color: #fff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.1);
    width: 100;
    max-width: 1500px;
`;

const Input = styled.input`
    width: 100%;
    padding: 12px;
    margin: 10px 0;
    border: 2px solid #0a0a0aff;
    border-radius: 4px;
    font-size: 16px;
    box-sizing: border-box;

    &:focus {
        border-color: #007bff;
        outline: none;
    }
`;

const Button = styled.button`
    width: 100%;
    padding: 12px;
    background-color: #007bff;
    border: 1.2px solid #000000ff;
    color: white;
    font-size: 16px;
    border-radius: 4px;
    cursor: pointer;

    &:hover {
        background-color: #0056b3;
    }
`;

const Title = styled.h2`
    text-align: center;
    color: #333;
`;

const ErrorMessage = styled.p`
    color: red;
    font-size: 25px;
    margin: 0;
    text-align: center;
    padding-bottom: 10px;
`;

const ButtonLogout = styled.button`
    width: 10%;
    padding: 12px;
    background-color:rgb(179, 209, 9);
    border: none;
    color: white;
    color: #000;
    font-size: 16px;
    border-radius: 4px;
    cursor: pointer;

    &:hover {
        background-color: #0056b3;
    }
`;

const RegisterForm = styled.form`
    background-color: #fff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.1);
    width: 100;
    max-width: 1500px;
`;

const RegisterContainer = styled.div`
    justify-content: center;
    align-items: center;
    max-width: 600px;
    margin: 0 auto;
    padding: 30px;
    border-radius: 12px;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    color: #215455;
    text-align: center;
`;

const ButtonRegister = styled.button`
    width: 80%;
    padding: 12px;
    background-color: #007bff;
    border: 1.2px solid #000000ff;
    color: white;
    font-size: 16px;
    border-radius: 10px;
    margin-top: 20px;
    cursor: pointer;

    &:hover {
        background-color: #0056b3;
    }
`;

const InputRegister = styled.input`
    width: 100%;
    padding: 12px;
    margin: 10px 0;
    border: 2px solid #0a0a0aff;
    border-radius: 10px;
    font-size: 16px;
    box-sizing: border-box;

    &:focus {
        border-color: #007bff;
        outline: none;
    }
`;


export { LoginContainer, LoginForm, Input, Button, Title, ErrorMessage, ButtonLogout, 
    RegisterForm, RegisterContainer, ButtonRegister, InputRegister};