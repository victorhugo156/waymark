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
`;

export const PopoverControlFontSize = styled.div`
    display: flex;
    flex-direction: column;
`;

export const PopoverControlContrast = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
`;

export const PopoverControlFontSizeTitle = styled.h4`
    font-size: ${props => props.theme.fontSizes.sm};
    font-weight: ${props => props.theme.fontWeights.bold};
    color: ${props => props.theme.colors.foreground};
`;

export const PopoverControlFontSizeAction = styled.div`
  min-width: 0;
  max-width: 100%;

    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
`;