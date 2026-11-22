
import styled from "styled-components";
import { PathIcon } from "@phosphor-icons/react";


export const Container = styled.div`

width: 100%;
display: flex;
flex: 1;
flex-direction: column;
justify-content: center;
align-items: center;
gap: 1rem;

`

export const ContainerLoading = styled.div`

display: flex;
align-items: center;
justify-content: center;

`

export const ContainerIcon = styled.div`
background-color: ${({ theme }) => theme.colors.muted};

display: flex;
align-items: center;
justify-content: center;

width: 3rem;
height: 3rem;

border-radius: 50%;


@media (min-width: 1024px) {

width: 5rem;
height: 5rem;
    
}


`

export const Icon = styled(PathIcon)`

width: 1rem;
height: 1rem;

@media (min-width: 1024px) {
    width: 4rem;
    height: 4rem;
}
`

export const ContainerContent = styled.div`
width: 100%;

display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
gap: 0.5rem;


`

export const Title = styled.h2`
font-size: ${({ theme }) => theme.fontSizes.lg};
font-weight: ${({ theme }) => theme.fontWeights.bold};

@media (min-width: 1024px) {
 font-size: ${({ theme }) => theme.fontSizes.xl};

}



`

export const Text = styled.p`
font-size: ${({ theme }) => theme.fontSizes.xs};
font-weight: ${({ theme }) => theme.fontWeights.regular};

line-height: 1.3;

text-align: center;

@media (min-width: 1024px) {
font-size: ${({ theme }) => theme.fontSizes.sm};
}

`
