import styled from "styled-components";


export const ConfirmationContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 30px;
  background: #fefefe;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
`;

export const Title = styled.h3`
  font-size: 2rem;
  margin-bottom: 20px;
  color: #215455;
  text-align: center;
`;

export const InfoText = styled.p`
  font-size: 1.1rem;
  margin-bottom: 15px;
  strong {
    color: #215455;
  }
`;

export const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 20px 0;
`;

export const ProductItem = styled.li`
  display: flex;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #ddd;
`;

export const ItemImage = styled.img`
  width: 70px;
  height: 70px;
  object-fit: cover;
  border-radius: 8px;
  margin-right: 20px;
`;

export const ItemInfo = styled.div`
  flex-grow: 1;
  h4 {
    margin: 0 0 6px 0;
    font-weight: 600;
    color: #2a5d5d;
  }
  p {
    margin: 0;
    color: #555;
  }
`;

export const Total = styled.p`
  font-size: 1.3rem;
  font-weight: 700;
  color: #215455;
  text-align: right;
  margin-top: 25px;
`;

export const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-top: 30px;
`;

export const Button = styled.button`
  background-color: #215455;
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: 600;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #183b3b;
  }
`;

export const ButtonConfirmation = styled.button`
  background-color: #12d400ff;
  color: #000;
  border: none;
  padding: 12px 30px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: 600;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #183b3b;
  }
`;

// export const containerStyle = styled.div`
//   width: 100%;
//   background-color: #023cfaff;
//   border-radius: 8px;
//   margin-bottom: 20px;
// `;

export const FillerStyle = styled.div`
  width: ${({ percentage }) => percentage}%;
  height: 50px;
  background-color: #023cfaff;
  border-radius: inherit;
  transition: widht 0.3s ease-in-out;
`;

export const Container = styled.div`
  position: relative;
  width: 100%;
  height: 50px;
  background-color: #ffffffff;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 25px;
`;

export const StepText = styled.span`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 20px;
  font-weight: bold;
  color: #000000ff;
`;

export const InputContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 20px 0;
`;

export const TextInput = styled.input`
  width: 100%;
  padding: 12px 15px;
  font-size: 1rem;
  border: 2px solid #215466;
  border-radius: 8px;
  outline:none;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
  margin-bottom: 20px;

  &::placeholder {
    color: #888;
    font-style: italic;
  }

  &:focus {
    border-color: #023cfa;
    box-shadow: 0 0 5px rgba(2, 60, 250, 0.5);
  }
`;

export const CheckoutCointainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 80vh;
`;

export const PaymentOption = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  font-size: 1.1rem;
  cursor: pointer;

  input[type="radio"] {
    width: 18px;
    height: 18px;
    accent-color: #215455; /* color del radio */
    cursor: pointer;
  }

  label {
    cursor: pointer;
    color: #333;
  }
`;

export const PaymentOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 30px;
  background-color: #ffffffff;
  border-radius: 8px;
  text-align: center;
`;

export const FinishContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 30px;
  background: #fefefe;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #215455;
  text-align: center;
`;