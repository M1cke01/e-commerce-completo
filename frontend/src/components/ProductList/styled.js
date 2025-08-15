import styled from "styled-components";
import { FaShoppingCart } from 'react-icons/fa';

const List = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 16px;
    padding: 20px;
`;

const CartIconWrapper = styled.div`
  position: relative;
  cursor: pointer;
  color: white;
  font-size: 28px;
  display: inline-block;
`;

const CartIcon = styled(FaShoppingCart)`
    display: block; 
`;

const CartBage = styled.span`
    position: absolute;
    top: -8px;
    right: -8px;
    background: red;
    color: white;
    font-weight: bold;
    font-size: 12px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
`;

const CartButton = styled.div`
    padding: 8px 12px;
    background-color: #215455;
    color: #fff;
    border: none;
    border-radius: 4px; 
    cursor: pointer;
    margin: 12px auto 0 auto;
    width: 10%;
    font-size: 16px;
    text-align: center;
`;

export { List, CartBage, CartIcon, CartIconWrapper, CartButton }