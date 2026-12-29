import { createContext, useState, useEffect, type ReactNode } from "react";

interface Preferences{
  fontScale: number
  increaseFontScale: ()=> void
  decreaseFontScale: ()=> void
  resetFontScale: ()=> void
  contrastMode: ContrastMode
  changeContrastMode: (mode: ContrastMode)=> void
  textSpacing: boolean
  changeTextSpacing: (spacing: boolean)=> void
  underlineLinks: boolean
  changeUnderlineLinks: (links: boolean)=> void
  resetAccessibility: ()=> void
}

interface userPreferences{
  children: ReactNode
}

type ContrastMode = "default" | "high" 



export const AccessibilityPreferencesContext = createContext({} as Preferences)

export function AccessibilityPreferencesProvider({ children }: userPreferences){

  const [fontScale, setFontScale] = useState(100)
  const [contrastMode, setContrastMode] = useState<ContrastMode>("default")
  const [textSpacing, setTextSpacing] = useState(false)
  const [underlineLinks, setUnderlineLinks] = useState(false)

  function increaseFontScale(){
    const maxScaling = 200;
    const scale = 25
    setFontScale((prev)=>{
      const nextScale = prev + scale

    if(nextScale >= maxScaling){
      return maxScaling 
    }
    return nextScale
    })
  }

  function decreaseFontScale(){
    const minScaling = 100;
    const scale = 25

    setFontScale((prev)=>{
      const nextScale = prev - scale

    if(nextScale <= minScaling){
      return minScaling
    }
    return nextScale
    })
  }

  function resetFontScale(){
    setFontScale(100)
  }

  function changeContrastMode(mode: ContrastMode){
    setContrastMode(mode)
  }

  function changeTextSpacing(enabled: boolean){
    console.log(enabled)
    setTextSpacing(enabled)
  }

  function changeUnderlineLinks(enabled: boolean){
    setUnderlineLinks(enabled)
  }

  function resetAccessibility(){
    setTextSpacing(false)
    setUnderlineLinks(false)
    setContrastMode("default")
    setFontScale(100)
  }



  useEffect(() => {
    const scaleString = String(fontScale)
    const scale = `${scaleString}%`
    document.documentElement.style.fontSize = scale

}, [fontScale])

useEffect(() => {
  document.documentElement.classList.toggle(
    'high-contrast',
    contrastMode === 'high'
  )

  return () => {
    document.documentElement.classList.remove('high-contrast')
  }
}, [contrastMode])

useEffect(() => {
  document.documentElement.classList.toggle(
    'increased-text-spacing',
    textSpacing === true
  )
  return () => {
    document.documentElement.classList.remove('increased-text-spacing')
  }
}, [textSpacing])

useEffect(() => {
  document.documentElement.classList.toggle(
    'underline-links',
    underlineLinks === true
  )
  return () => {
    document.documentElement.classList.remove('underline-links')
  }
}, [underlineLinks])

useEffect(() => {
  document.documentElement.classList.toggle(
    'text-spacing-contrast-font-scale',
    textSpacing === true && contrastMode === 'high' && fontScale === 100
  )
  return () => {
    document.documentElement.classList.remove('underline-links')
  }
}, [textSpacing, contrastMode, fontScale])

  return(
    <AccessibilityPreferencesContext.Provider value={{
      fontScale, 
      increaseFontScale, 
      decreaseFontScale, 
      resetFontScale, 
      changeContrastMode, 
      contrastMode, 
      textSpacing, 
      changeTextSpacing,
      underlineLinks,
      changeUnderlineLinks,
      resetAccessibility,
      }}>
      {children}
    </AccessibilityPreferencesContext.Provider>
  )

}

