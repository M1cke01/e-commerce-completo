import styled from "styled-components";

export const AppContainer = styled.div`
    background-color: #aca387ff;
    padding-top: 20px;
`;

export const CartContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
  margin-top: 20px;
  box-sizing: border-box;
  padding: 20px;
  background: #fafafa;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
`;

export const Title = styled.h2`
  font-size: 2rem;
  color: #215455;
  margin-bottom: 20px;
  text-align: center;
`;

export const ItemsList = styled.ul`
  list-style: none;
  padding: 0;
  margin-bottom: 30px;
`;

export const Item = styled.li`
  display: flex;
  align-items: center;
  border-bottom: 1px solid #ddd;
  padding: 15px 0;
`;

export const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  margin-right: 20px;
`;

export const ItemInfo = styled.div`
  flex-grow: 1;
`;

export const ItemName = styled.h3`
  margin: 0 0 8px;
  font-size: 1.2rem;
  color: #333;
`;

export const ItemDescription = styled.p`
  margin: 0 0 8px;
  color: #666;
  font-size: 0.9rem;
`;

export const ItemPrice = styled.span`
  font-weight: bold;
  color: #215455;
  font-size: 1rem;
`;

export const Quantity = styled.span`
  margin-left: 12px;
  font-size: 1rem;
  color: #444;
`;

export const RemoveButton = styled.button`
  background-color: #dc3545;
  border: none;
  padding: 8px 12px;
  color: white;
  border-radius: 6px;
  cursor: pointer;
  margin-left: 20px;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #b02a37;
  }
`;

export const Summary = styled.div`
  text-align: right;
  font-size: 1.1rem;
  color: #215455;
  margin-bottom: 30px;
`;

export const BackButton = styled.button`
  background-color: #215455;
  color: #fff;
  border: none;
  padding: 10px 18px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1.1rem;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #1a3d40;
  }
`;

export const NextButton = styled.button`
  background-color: #215455;
  color: #fff;
  border: none;
  padding: 10px 18px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1.1rem;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #1a3d40;
  }
`;


export const EmptyTitle = styled.h2`
  font-size: 1.2rem;
  color: #215455;
  margin-bottom: 20px;
  text-align: center;
`;

export const CheckoutButton = styled.div`
  font-size: 1.2rem;
  color: #ffffffff;
  display: flex;
  align-items: center;
  background-color: #28971eff;
  padding: 10px 18px;
  border: 1px solid #215455;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #1a3d40;
  }
`;

export const ClearButton = styled.div`
  font-size: 1.2rem;
  color: #fff;
  display: flex;
  align-items: center;
  background-color: #552155ff;
  padding: 10px 18px;
  border: 1px solid #215455;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #1a3d40;
  }
`;

export const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
`;