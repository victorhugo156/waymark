import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@radix-ui/react-label'
import { Button } from '@/components/ui/button'

import {
  PopoverContainer,
  PopoverHeader,
  ContainerHeaderTitle,
  PopoverTitle,
  PopoverDescription,
  PopoverControls,
  ButtonLeft,
  ButtonMiddle,
  ButtonRight,
  PopoverControlFontSize,
  PopoverControlContrast,
  PopoverControlContrastAction,
  PopoverControlTitle,
  PopoverControlFontSizeAction,
  ControlContrastActionContainer,
  ContainerSymbol,
} from './styles';
import { WheelchairIcon, XIcon, PlusIcon, MinusIcon, TextAaIcon } from '@phosphor-icons/react';


export function AccessibilityWidget() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button aria-label="Open accessibility controls">
          <WheelchairIcon name="accessibility" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        side="top"
        align="end"
        className="w-[min(90vw,28rem)] max-h-[85dvh] overflow-y-auto rounded-3xl border-2 border-foreground p-6">
        <PopoverContainer>
          <PopoverHeader>
            <ContainerHeaderTitle>
              <PopoverTitle>Accessibility controls</PopoverTitle>
              <Button variant="outline" size="icon">
                <XIcon name="close" />
              </Button>
            </ContainerHeaderTitle>
            <PopoverDescription>Adjust the accessibility settings to your needs.</PopoverDescription>
          </PopoverHeader>

          <PopoverControls>
            <PopoverControlFontSize>
              <PopoverControlTitle>FONT SIZE</PopoverControlTitle>
              <PopoverControlFontSizeAction>
                <ButtonLeft>
                  <Button variant="outline" className='flex-nowrap px-5'>
                    A
                    <PlusIcon name="plus" size={24} />
                  </Button>
                </ButtonLeft>


                <ButtonMiddle>
                  <Button className='w-full'>
                    DEFAULT
                  </Button>
                </ButtonMiddle>

                <ButtonRight>
                  <Button variant="outline" className='flex-nowrap px-5'>
                    A
                    <MinusIcon name="minus" size={24} />
                  </Button>
                </ButtonRight>

              </PopoverControlFontSizeAction>
            </PopoverControlFontSize>

            <PopoverControlContrast>
              <PopoverControlTitle>CONTRAST</PopoverControlTitle>
              <PopoverControlContrastAction>
                <RadioGroup className=' w-full flex justify-between' defaultValue="default">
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
                </RadioGroup>
              </PopoverControlContrastAction>

            </PopoverControlContrast>
          </PopoverControls>
        </PopoverContainer>

      </PopoverContent>
    </Popover>
  )
} 
