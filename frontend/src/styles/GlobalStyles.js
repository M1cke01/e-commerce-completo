import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    padding: 0;
    background-color: beige;
    font-family: Arial, sans-serif;
    min-height: 100vh;
  }
`;

export default GlobalStyles;
