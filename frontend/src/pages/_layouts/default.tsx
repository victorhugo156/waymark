import { Outlet, Link, useNavigate } from 'react-router-dom'
import {
  Container,
  Header,
  NavDesktop,
  NavMobile,
  Footer,
  FooterLinksContainer,
  FooterLinks,
  FooterContainer,
  FooterLogo,
  ContainerProfileMenu,
  ProfileMenu,
  UserProfile,
  ProfileMenuLogout,
  PageContent,
} from './styles'
import logo from '@/assets/logo.webp'
import logo_white from '@/assets/logo_white.webp'
import { HamburgerMenu } from '@/components/hamburger_menu/hamburger_menu'
import { Logo, AddPlaceButton } from './styles'
import { Button } from '@/components/ui/button'
import { useContext, useState, useRef, useEffect } from 'react'
import { AuthContext } from '@/contexts/AuthContext'
import { getInitials } from '@/utils/getInitials'
import { SignOutIcon } from '@phosphor-icons/react'
import { AccessibilityWidget } from '@/components/accessibility_widget/AccessibilityWidget'

export function DefaultLayout() {
  const { user, isAuthenticated, isAuthLoading, ContextLogout } = useContext(AuthContext)
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
  const profileMenuRef = useRef<HTMLDivElement>(null)
const profileButtonRef = useRef<HTMLButtonElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!isProfileMenuOpen) return
  
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsProfileMenuOpen(false)
        profileButtonRef.current?.focus()
      }
    }
  
    document.addEventListener('keydown', handleEscape)
  
    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isProfileMenuOpen])

  useEffect(() => {
    if (!isProfileMenuOpen) return
  
    function handleOutsideClick(event: PointerEvent) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setIsProfileMenuOpen(false)
      }
    }
  
    document.addEventListener('pointerdown', handleOutsideClick)
  
    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick)
    }
  }, [isProfileMenuOpen])

  

  async function handleLogout() {
    try {
      await ContextLogout()
      setIsProfileMenuOpen(false)
      navigate('/sign-in', { replace: true })
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }
  return (
    <Container>
      <Header>
        <Link to="/">
          <Logo src={logo} alt="Waymark home" />
        </Link>

        <NavDesktop aria-label="Main navigation">
          <Link to="/explore">Explore</Link>
          <Link to="/map">Map</Link>
          <Link to="/journey">Journeys</Link>
          <Link to="/community">Community</Link>

        </NavDesktop>

        <NavMobile aria-label="Navigation and account controls">
          <HamburgerMenu />

          <AddPlaceButton>
            <Button variant="outline">Add a place</Button>
          </AddPlaceButton>

          {!isAuthLoading && isAuthenticated && user && (
            <ContainerProfileMenu ref={profileMenuRef} onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setIsProfileMenuOpen(false)
            }}>
              <UserProfile
              ref={profileButtonRef}
                type="button"
                aria-label="Open account menu"
                aria-expanded={isProfileMenuOpen}
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              >
                {getInitials(user.username)}
              </UserProfile>

              {isProfileMenuOpen && (
                <ProfileMenu>
                  <ProfileMenuLogout type="button" onClick={handleLogout}>
                    <SignOutIcon size={20} weight="regular" aria-hidden="true" />
                    <span>Log out</span>
                  </ProfileMenuLogout>
                </ProfileMenu>
              )}
            </ContainerProfileMenu>
          )}
        </NavMobile>
      </Header>
      <PageContent>
        <Outlet />
        <AccessibilityWidget />
      </PageContent>
      
      <Footer>
        <FooterContainer>
          <FooterLogo src={logo_white} alt="Logo" />
          <p>Discover Sydney with access information you can trust. Community-verified, never clinical.</p>
        </FooterContainer>

        <FooterLinksContainer aria-label="Footer navigation">
          <FooterLinks>
            <p>EXPLORE</p>
            <li><Link to="/explore">Places</Link></li>
            <li><Link to="/map">Map</Link></li>
            <li><Link to="/journey">Journeys</Link></li>
          </FooterLinks>
          <FooterLinks>
            <p>COMMUNITY</p>
            <li><Link to="/privacy">Add a place</Link></li>
            <li><Link to="/terms">Report access</Link></li>
            <li><Link to="/contact">Guidelines</Link></li>
          </FooterLinks>
          <FooterLinks>
            <p>ACCOUNT</p>
            <li><Link to="/privacy">Preferences</Link></li>
            <li><Link to="/sign-in">Log in</Link></li>
            <li><Link to="/sign-up">Sign up</Link></li>
          </FooterLinks>
        </FooterLinksContainer>
      </Footer>
    </Container>
  )
}