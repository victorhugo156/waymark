import styled from "styled-components";


export const InputContainer = styled.div`
width: 100%;
min-width: 0;
position: relative;

display: flex;

input {
    background-color: ${props => props.theme.colors.background};
    padding-left: min(2.75rem, 44px);
    min-width: 0;
  }

`

export const SearchIcon = styled.span`
position: absolute;
left: 12px;
top: 50%;
transform: translateY(-50%);
pointer-events: none;
display: flex;
align-items: center;
width: auto;
`

