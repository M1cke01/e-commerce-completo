import styled from 'styled-components';

const ProductContainer = styled.main`
    width: 100%;
    max-width: 1500px;
    margin: 0 auto;
    padding: 25px;
    box-sizing: border-box;
    font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;
`;

const AppHeader = styled.header`
    padding: 25px;
    box-sizing: border-box;
    background-color: #414141ff;
    color: white;
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const HeaderTitle = styled.h1`
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    font-weight: 600;
    font-size: 24px;
    margin: 0;
`;

const AppContainer = styled.div`
    min-height: 100vh;
    background-color: #aca387ff;
    margin: 0;
`;

const ItemDetails = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
`;


export { ProductContainer, AppHeader, HeaderTitle, AppContainer, ItemDetails, ItemInfo}