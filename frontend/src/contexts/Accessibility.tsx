import { createContext, useState, useEffect, type ReactNode } from "react";

interface Preferences{
  fontScale: number
  increaseFontScale: ()=> void
  decreaseFontScale: ()=> void
  resetFontScale: ()=> void
  contrastMode: ContrastMode
  changeContrastMode: (mode: ContrastMode)=> void
}

interface userPreferences{
  children: ReactNode
}

type ContrastMode = "default" | "high" 



export const AccessibilityPreferencesContext = createContext({} as Preferences)

export function AccessibilityPreferencesProvider({ children }: userPreferences){

  const [fontScale, setFontScale] = useState(100)
  const [contrastMode, setContrastMode] = useState<ContrastMode>("default")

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


  useEffect(() => {
    const scaleString = String(fontScale)
    const scale = `${scaleString}%`
    document.documentElement.style.fontSize = scale

    document.documentElement.classList.toggle(
      "high-contrast",
      contrastMode === "high"
    )

}, [fontScale, contrastMode])



  return(
    <AccessibilityPreferencesContext.Provider value={{fontScale, increaseFontScale, decreaseFontScale, resetFontScale, changeContrastMode, contrastMode}}>
      {children}
    </AccessibilityPreferencesContext.Provider>
  )

}

