import { useContext } from 'react'
import { AccessibilityPreferencesContext } from '@/contexts/Accessibility'
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverCloseButton,
} from '@/components/ui/popover'
import { RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@radix-ui/react-label'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'

import {
  PopoverContainer,
  PopoverHeader,
  ContainerHeaderTitle,
  PopoverTitle,
  PopoverDescription,
  PopoverControls,
  PopoverControlFontSize,
  PopoverControlContrast,
  PopoverControlContrastAction,
  PopoverControlTitle,
  PopoverControlFontSizeAction,
  ControlContrastActionContainer,
  ContainerSymbol,
  PopoverSwitchControls,
  PopoverSwitchContainer,
  SwitchTitleContainer,
  SwitchTitle,
  Description,
} from './styles';
import { WheelchairIcon, XIcon, PlusIcon, MinusIcon, TextAaIcon, ArrowClockwiseIcon } from '@phosphor-icons/react';



export function AccessibilityWidget() {

  const {
    fontScale, 
    decreaseFontScale, 
    increaseFontScale, 
    resetFontScale,
    changeContrastMode,
    contrastMode,
    textSpacing,
    changeTextSpacing,
    underlineLinks,
    changeUnderlineLinks,
    resetAccessibility,
  } = useContext(AccessibilityPreferencesContext)

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button className="fixed bottom-10 right-5 z-50 size-18 rounded-full p-0 md:right-8 lg:right-12 xl:right-[max(2rem,calc((100vw-90rem)/2+2rem))]" aria-label="Open accessibility controls">
          <WheelchairIcon className='size-8' name="accessibility" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        side="top"
        align="end"
        className="w-[min(90vw,28rem)] max-h-[85dvh] overflow-y-auto rounded-3xl border-2 border-foreground p-[min(1.5rem,24px)]">
        <PopoverContainer>
          <PopoverHeader>
            <ContainerHeaderTitle>
              <PopoverTitle>Accessibility controls</PopoverTitle>

              <PopoverCloseButton>
                <XIcon aria-hidden="true" size={24} />
              </PopoverCloseButton>
 
            </ContainerHeaderTitle>
            <PopoverDescription>Adjust the accessibility settings to your needs.</PopoverDescription>
          </PopoverHeader>

          <PopoverControls>
            <PopoverControlFontSize>
              <PopoverControlTitle>FONT SIZE</PopoverControlTitle>
              <PopoverControlFontSizeAction>
                <Button onClick={increaseFontScale} disabled={fontScale === 200} variant="outline" className="flex-nowrap px-2" aria-label="Increase font size">
                  A
                  <PlusIcon aria-hidden="true" size={24} />
                </Button>
                <Button onClick={resetFontScale} className="px-2" aria-label="Default font size">
                  DEFAULT
                </Button>
                <Button onClick={decreaseFontScale} disabled={fontScale === 100} variant="outline" className="flex-nowrap px-2" aria-label="Decrease font size">
                  A
                  <MinusIcon aria-hidden="true" size={24} />
                </Button>
              </PopoverControlFontSizeAction>
            </PopoverControlFontSize>

            <PopoverControlContrast>
              <PopoverControlTitle>CONTRAST</PopoverControlTitle>
              <PopoverControlContrastAction 
              value={contrastMode} 
              onValueChange={(value) => {
                if (value === "default" || value === "high") {
                  changeContrastMode(value)
                }
              }}aria-label="Contrast">
                <ControlContrastActionContainer>
                  <ContainerSymbol>
                    <TextAaIcon size={44} />
                  </ContainerSymbol>
                  <Label className='text-lg font-bold' htmlFor="default">Default</Label>
                  <RadioGroupItem value="default" id="default" />
                </ControlContrastActionContainer>

                <ControlContrastActionContainer>
                  <ContainerSymbol>
                    <TextAaIcon size={44} />
                  </ContainerSymbol>
                  <Label className='text-lg font-medium' htmlFor="high">High contrast</Label>
                  <RadioGroupItem value="high" id="high" />
                </ControlContrastActionContainer>
              </PopoverControlContrastAction>
            </PopoverControlContrast>

            <PopoverSwitchControls>
              <PopoverSwitchContainer>
                <SwitchTitleContainer>
                  <SwitchTitle htmlFor="text-spacing">TEXT SPACING</SwitchTitle>
                  <Description>Increase spacing for easier reading.</Description>
                </SwitchTitleContainer>

                <Switch id="text-spacing" checked={textSpacing} onCheckedChange={changeTextSpacing} />
              </PopoverSwitchContainer>

              <PopoverSwitchContainer>
                <SwitchTitleContainer>
                  <SwitchTitle htmlFor="underline">Underline Links</SwitchTitle>
                  <Description>Make clickable text easier to identify.</Description>
                </SwitchTitleContainer>

                <Switch id="underline" checked={underlineLinks} onCheckedChange={changeUnderlineLinks} />
              </PopoverSwitchContainer>
            </PopoverSwitchControls>
          </PopoverControls>

          <Button onClick={resetAccessibility} variant="default" className="w-full gap-3 bg-foreground text-background">
            <ArrowClockwiseIcon name="reset" />
            Reset accessibility settings
          </Button>
        </PopoverContainer>

      </PopoverContent>
    </Popover>
  )
} 
