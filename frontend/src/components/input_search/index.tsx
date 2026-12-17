import { SearchIcon, InputContainer } from './styles'
import type { Icon } from '@phosphor-icons/react'
import { Input } from '@/components/inputs/input'
import type { ComponentProps } from 'react'


interface InputSearchProps extends ComponentProps<typeof Input> {
  icon: Icon
}

export function InputSearch({ icon: Icon, ...InputProps }: InputSearchProps) {
  return (
    <InputContainer>
      <SearchIcon>
        <Icon size={24} aria-hidden="true" />
      </SearchIcon>
      <Input {...InputProps} />
    </InputContainer>

  )
}