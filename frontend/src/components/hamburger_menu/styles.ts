import styled from 'styled-components'

export const HamburgerMenuButton = styled.button`
width: 44px;
height: 44px;
border: none;
cursor: pointer;


@media (min-width: 768px) {
  /* mobile — hide these links; they belong in the hamburger panel */
  display: none;

}


`

export const NavMenu = styled.ul`
background-color: ${({ theme }) => theme.colors.background};
position: absolute;
top: 100%;
right: 0;
width: min(16rem, 85vw);
max-width: 100%;

padding: 1rem;

display: flex;
flex-direction: column;
justify-content: center;
align-items: stretch;

z-index: 2;

@media (min-width: 768px) {
  display: none;
}
`
export const NavItem = styled.li`
color: ${({ theme }) => theme.colors.foreground};
font-size: 1rem;
font-weight: 500;
overflow-wrap: anywhere;

a {
  display: flex;
  align-items: center;
  min-height: 44px;
  padding-block: 10px;
}
`

export const ContainerLogout = styled.div`
display: flex;
border-top: 1px solid ${({ theme }) => theme.colors.mutedForeground};

margin-top: 1rem;

padding-top: .5rem;

`


