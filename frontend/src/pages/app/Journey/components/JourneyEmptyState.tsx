import { 
    Container, 
    ContainerLoading,
    Icon,
    ContainerIcon,
    ContainerContent,
    Title,
    Text

} from "./styles";
import Spinner from "@/components/spinner";


interface StateProps {
    title: string;
    description: string;
    isLoading?: boolean;
}
export function JourneyEmptyState({title, description, isLoading = false}: StateProps) {

    return (
        <Container>
            <ContainerLoading>
            {isLoading ? <Spinner label="Finding your journey" showLabel={false} /> : (<ContainerIcon><Icon  aria-hidden="true" /></ContainerIcon>)}
            </ContainerLoading>

            <ContainerContent>
                <Title>{title}</Title>
                <Text>{description}</Text>
            </ContainerContent>
        </Container>

    )
}