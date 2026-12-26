import styled from "styled-components";
import { RadioGroup } from "@/components/ui/radio-group";

export const PopoverContainer = styled.div`
  width: 100%;
  min-width: 0;
  overflow-wrap: anywhere;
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
    container-type: inline-size;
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
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: .5rem;

  @container (min-width: 20rem) {
    grid-template-columns: 1fr 2fr 1fr;
  }
`;

export const PopoverControlContrast = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

export const PopoverControlContrastAction = styled(RadioGroup)`
  grid-template-columns: minmax(0, 1fr);

  @container (min-width: 20rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const ControlContrastActionContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: .5rem;
  text-align: center;
  padding: min(1rem, 16px);
  border: 2px solid ${props => props.theme.colors.foreground};
  border-radius: .5rem;

  & > button {
    margin-top: auto;
  }
`;

export const ContainerSymbol = styled.div`
background-color: ${props => props.theme.colors.muted};

width: 100%;
height: 3rem;

display: flex;
align-items: center;
justify-content: center;


`

export const PopoverSwitchControls = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const PopoverSwitchContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;


export const SwitchTitleContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

export const SwitchTitle = styled.label`
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.foreground};
`;

export const Description = styled.p`
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: ${props => props.theme.fontWeights.regular};
  color: ${props => props.theme.colors.foreground};
`;

export const ToggleControl = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;