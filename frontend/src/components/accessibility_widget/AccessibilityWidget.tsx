import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover'
import { Button } from '@/components/ui/button'

import { 
  PopoverContainer, 
  PopoverHeader ,
  ContainerHeaderTitle,
  PopoverTitle,
  PopoverDescription,
  PopoverControls,
  PopoverControlFontSize,
  PopoverControlContrast,
  PopoverControlFontSizeTitle,
  PopoverControlFontSizeAction,
} from './styles';
import { WheelchairIcon, XIcon, PlusIcon, MinusIcon } from '@phosphor-icons/react';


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
          <PopoverControlFontSizeTitle>FONT SIZE</PopoverControlFontSizeTitle>
          <PopoverControlFontSizeAction>
            <Button variant="outline" className='p-4'>
              A
              <PlusIcon name="plus" size={24} />
            </Button>

            <Button  className='p-4'>
              DEFAULT
            </Button>

            <Button variant="outline" className='p-4'>
              A
              <MinusIcon name="minus" size={24} />
            </Button>
          </PopoverControlFontSizeAction>
        </PopoverControlFontSize>

        <PopoverControlContrast>

        </PopoverControlContrast>


      </PopoverControls>
    </PopoverContainer>

  </PopoverContent>
</Popover>
  )
} 
