import { createContext, useState, useEffect, type ReactNode } from "react";

interface Preferences{
  fontScale: number
  increaseFontScale: ()=> void
  decreaseFontScale: ()=> void
  resetFontScale: ()=> void
}

interface userPreferences{
  children: ReactNode
}



export const AccessibilityPreferencesContext = createContext({} as Preferences)

export function AccessibilityPreferencesProvider({ children }: userPreferences){

  const [fontScale, setFontScale] = useState(100)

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


  useEffect(() => {

    const scaleString = String(fontScale)

    const scale = `${scaleString}%`

    console.log(document.documentElement.style.fontSize = scale)

}, [fontScale])



  return(
    <AccessibilityPreferencesContext.Provider value={{fontScale, increaseFontScale, decreaseFontScale, resetFontScale}}>
      {children}
    </AccessibilityPreferencesContext.Provider>
  )

}

