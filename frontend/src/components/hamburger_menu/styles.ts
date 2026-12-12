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

export const NavMenu = styled.ul<{ $isOpen: boolean }>`
background-color: ${({ theme }) => theme.colors.background};
position: fixed;
top: 4.75rem;
right: 0;
width: min(16rem, 85vw);
max-width: 100%;

padding: 1rem;

display: flex;
flex-direction: column;
justify-content: center;
align-items: stretch;

transform: ${({ $isOpen }) => ($isOpen ? 'translateX(0)' : 'translateX(100%)')};

transition: transform 0.3s ease-in-out;

z-index: 2;
`
export const NavItem = styled.li`
padding-top: 10px;
padding-bottom: 10px;
color: ${({ theme }) => theme.colors.foreground};
text-decoration: none;
font-size: 1rem;
font-weight: 500;
overflow-wrap: anywhere;
`

export const ContainerLogout = styled.div`
display: flex;
border-top: 1px solid ${({ theme }) => theme.colors.mutedForeground};

margin-top: 1rem;

padding-top: .5rem;

`


