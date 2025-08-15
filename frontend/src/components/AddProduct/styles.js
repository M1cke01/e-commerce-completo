import styled from "styled-components";

const FormContainer = styled.article`
    margin-bottom: 25px;
`;

const Input = styled.input`
    flex-grow: 1;
    padding: 10px;
    box-sizing: border-box;
    border: none;
    border-radius: 5px;
`;

const Button = styled.button`
    padding: 10px;
    box-sizing: border-box;
    background-color: purple;
    color: #fff;
    margin: 10px;
    border: none;
    font-size: 15px;
    border-radius: 7px;
    cursor: pointer;
`;

const ButtonReturn = styled(Button)`
    padding: 10px;
    box-sizing: border-box;
    background-color:rgb(59, 96, 197);
    color: #fff;
    border: none;
    border-radius: 7px;
    font-size: 20px;
    cursor: pointer;
`;

const ButtonQuit = styled(Button)`
    padding: 10px;
    box-sizing: border-box;
    background-color: red;
    color: #fff;
    border: none;
    border-radius: 7px;
    font-size: 15px;
    cursor: pointer;
`

const CartButton = styled(Button)`
    background-color:rgb(59, 96, 197);
    font-size: 16px;
    padding: 10px 15px;
    text-align: center;
    margin-top: 20px;
`;

const ButtonContainer = styled.div`
    margin-top: 20px;
    text-align: center;
`;

const ProductList = styled.ul`
    list-style-type: none;
    padding: 0;
    margin: 0;
`;

const ProductItem = styled.li`
    display: flex;
    align-items: center;
    margin-bottom: 15px;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 5px;
`;

const ProductImage = styled.img`
    width: 50px;
    height: 50px;
    margin-right: 15px;
`;

const ProductName = styled.p`
  flex-grow: 1;
`;

const ProductPrice = styled.p`
  font-weight: bold;
  margin-right: 15px;
`;

const QuantityText = styled.span`
  margin-right: 15px;
  font-size: 1.2em;
`;

const CardContainer = styled.div`
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 16px;
  margin: 10px;
  width: 220px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const AddButton = styled.button`
  margin-top: 12px;
  padding: 8px 12px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #0056b3;
  }
`;

const Card = styled.div`
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  overflow: hidden;
  width: 250px;
  margin: 10px;
  display: flex;
  flex-direction: column;
`;

const Image = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const Info = styled.div`
  padding: 12px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`;

const Title = styled.h3`
  font-size: 1.1rem;
  margin: 0 0 8px 0;
  color: #333;
`;

const Price = styled.span`
  font-weight: bold;
  font-size: 1rem;
  color: #666;
  margin-bottom: 12px;
`;

export { FormContainer, Input, 
        Button, CartButton, ButtonContainer, ProductList, 
        ProductImage, ProductItem, ProductName, ProductPrice,
        QuantityText, ButtonReturn, ButtonQuit, CardContainer, AddButton,
        Card, Image, Info, Title, Price};