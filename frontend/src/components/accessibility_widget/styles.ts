import styled from "styled-components";


export const PopoverContainer = styled.div`
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;

`;

export const PopoverHeader = styled.div`
    display: flex;
    flex-direction: column;
`;

export const ContainerHeaderTitle = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
`;

export const PopoverTitle = styled.h3`
    font-size: ${props => props.theme.fontSizes.base};
    font-weight: ${props => props.theme.fontWeights.bold};
    color: ${props => props.theme.colors.foreground};
`;

export const PopoverDescription = styled.p`
    font-size: ${props => props.theme.fontSizes.sm};
    font-weight: ${props => props.theme.fontWeights.regular};
    color: ${props => props.theme.colors.foreground};
`;

export const PopoverControls = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2rem;
`;

export const PopoverControlFontSize = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;



export const PopoverControlTitle = styled.h4`
    font-size: ${props => props.theme.fontSizes.sm};
    font-weight: ${props => props.theme.fontWeights.bold};
    color: ${props => props.theme.colors.foreground};
`;

export const PopoverControlFontSizeAction = styled.div`
  min-width: 0;
  max-width: 100%;
  
  display: flex;
  gap: .5rem;
`;

export const ButtonLeft = styled.div`
margin-right: 0;
flex: 1;
`;

export const ButtonMiddle = styled.div`
margin: 0;
background-color: ${props => props.theme.colors.muted};
flex: 2;
`;

export const ButtonRight = styled.div`
width: fit-content;
flex: 1;
`;

export const PopoverControlContrast = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

export const PopoverControlContrastAction = styled.div`

display: flex;

`

export const ControlContrastActionContainer = styled.div`
min-width: 9rem;
max-width: 10rem;

display: flex;
flex-direction: column;
align-items: center;
gap: .5rem;

padding: 1rem;

border: 2px solid ${props => props.theme.colors.foreground};

border-radius: .5rem;
`
export const ContainerSymbol = styled.div`
background-color: ${props => props.theme.colors.muted};

width: 100%;
height: 3rem;

display: flex;
align-items: center;
justify-content: center;


`