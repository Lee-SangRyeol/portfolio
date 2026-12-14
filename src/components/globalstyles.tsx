import { createGlobalStyle } from "styled-components";
import { colors } from "../constants/index";

const GlobalStyle = createGlobalStyle`
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  padding: 0;
  color: ${colors.theme.ink};
  background: ${colors.theme.surface};
  font-family: "Pretendard-Regular", Pretendard, "Noto Sans KR", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  word-break: keep-all;
  overflow-wrap: break-word;
}

::selection {
  background: rgba(62, 134, 217, 0.22);
  color: ${colors.theme.ink};
}

a {
  color: ${colors.theme.accent};
  text-decoration: none;
}

button {
  font-family: inherit;
}
`;

export default GlobalStyle;
