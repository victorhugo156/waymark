import styled from "styled-components";

export const Container = styled.div`
width: 100%;
max-width: 90rem;
min-height: 100vh;
min-height: 100dvh;

margin: 0 auto;

display: flex;
flex-direction: column;

`

export const PageContent = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
`

export const Header = styled.header`	
width: 100%;
min-width: 0;
position: relative;

display: flex;
justify-content: space-between;
align-items: center;  
flex-wrap: wrap;
gap: min(1rem, 16px);

padding: min(1.5rem, 24px);
`

export const Logo = styled.img`
width: min(9.25rem, 148px);
height: auto;
max-height: 36px;
object-fit: contain;
`

export const NavMobile = styled.nav`
display: flex;
gap: min(0.5rem, 8px);
align-items: center;
flex-shrink: 0;
margin-inline-start: auto;
`

export const ContainerLogout = styled.div`
display: flex;

border-top: 1px solid ${({ theme }) => theme.colors.border};


@media (min-width: 1024px) {
  display: block;
}

`

export const ContainerProfileMenu = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;
export const UserProfile = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  min-width: min(3rem, 48px);
  min-height: min(3rem, 48px);
  aspect-ratio: 1;
  padding: 0 0.25em;

  background-color: #111;
  color: #fbc400;
  border: none;
  border-radius: 50%;

  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1;

  cursor: pointer;
  flex-shrink: 0;

  &:hover {
    background-color: #333;
  }

  &:focus-visible {
    outline: 2px solid #111;
    outline-offset: 3px;
  }
`;

export const ProfileMenu = styled.div`
  position: absolute;
  top: calc(100% + 0.75rem);
  right: 0;

  display: flex;
  flex-direction: column;

  min-width: min(12.5rem, calc(100vw - 2rem));
  max-width: calc(100vw - 2rem);
  padding: 1rem;

  background-color: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 0.75rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);

  z-index: 100;
`;

export const ProfileMenuLogout = styled.button`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.75rem;

  width: 100%;
  margin-top: 1.5rem;
  padding: 1rem 0.5rem 0.25rem;

  background: transparent;
  border: none;
  border-top: 1px solid #d4d4d4;
  border-radius: 0;

  color: #111;
  font-size: 1rem;
  font-weight: 600;
  text-align: left;

  cursor: pointer;

  svg {
    flex-shrink: 0;
  }

  &:hover {
    color: #666;
  }

  &:focus-visible {
    outline: 2px solid #111;
    outline-offset: 2px;
  }
`;

export const NavDesktop = styled.nav`
display: none;

@media (min-width: 768px) {
  /* tablet — show Explore, Map, Journeys, Community in a row */
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  min-width: 0;
}


`
export const AddPlaceButton = styled.div`
display: none;

@media (min-width: 1024px) {
  display: block;

}

`

export const Footer = styled.footer`
background-color: ${({ theme }) => theme.colors.foreground};
width: 100%;
min-width: 0;

display: flex;
flex-direction: column;
flex-wrap: wrap;
gap: 1.5rem;

padding: min(1.75rem, 28px);

a:focus-visible {
  outline-color: ${({ theme }) => theme.colors.background};
}


@media (min-width: 1024px) {
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
}

`

export const FooterLogo = styled(Logo)`
width: min(8.25rem, 132px);
height: auto;
max-height: none;

`

export const FooterContainer = styled.div`
max-width: 22.5rem;
min-width: 0;
display: flex;
flex: 1 1 min(16rem, 256px);
flex-direction: column;
gap: 1rem;

p {
font-size: ${({ theme }) => theme.fontSizes.sm};
font-weight: ${({ theme }) => theme.fontWeights.regular};
color: ${({ theme }) => theme.colors.background};

white-space: pre-wrap;

line-height: 1.5;
}

@media (min-width: 1024px) {
  flex-basis: 16rem;
}

`

export const FooterLinksContainer = styled.nav`
display: flex;
flex-wrap: wrap;
justify-content: flex-start;
align-items: flex-start;
gap: 2rem;
min-width: 0;
width: 100%;

@media (min-width: 1024px) {
  width: auto;
  flex: 1 1 20rem;
}
`
export const FooterLinks = styled.ul`
display: flex;
flex-direction: column;
flex: 1 1 8rem;
gap: .1rem;
min-width: 0;
max-width: 100%;

p {
font-size: ${({ theme }) => theme.fontSizes.xs};
font-weight: ${({ theme }) => theme.fontWeights.bold};
color: ${({ theme }) => theme.colors.primary};
line-height: 1.5;
letter-spacing: 0.15rem;
}

li {
color: ${({ theme }) => theme.colors.background};
font-size: ${({ theme }) => theme.fontSizes.xs};
overflow-wrap: anywhere;

list-style: none;

}
`