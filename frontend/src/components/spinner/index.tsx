import {
    SpinnerContainer,
    SpinnerCircle,
    SpinnerText,
  } from './styled';
  
  type SpinnerProps = {
    label?: string;
    showLabel?: boolean
  };
  
  function Spinner({ label = 'Loading...', showLabel = true }: SpinnerProps) {
    return (
      <SpinnerContainer
        role="status"
        aria-label={label}
      >
        <SpinnerCircle aria-hidden="true" />
        <SpinnerText>{label}</SpinnerText>
        {showLabel && <SpinnerText>{label}</SpinnerText>}
      </SpinnerContainer>
    );
  }
  
  export default Spinner;