import { Input } from "@/components/inputs/input"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { getPlaceById } from "@/services/places"
import { getJourneys } from "@/services/journeys"
import { z } from "zod"

import {
    Main,
    SectionJourney,
    Title,
    Form,
    Field,
    Label,
    SectionJourneyResult,
    ContainerJourney,
    TitleJourney,
    TextJourney
} from "./styles"
import { CardJourney } from "@/components/card_journey"
import { useSearchParams } from "react-router-dom"
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { JourneyEmptyState } from "./components/JourneyEmptyState"


const journeySchema = z.object({
    origin: z.string().trim().min(1, 'Origin is required'),
    destination: z.string().trim().min(1, 'Destination is required'),
})

export type JourneyFormSchema = z.infer<typeof journeySchema>;

interface Journey {
    id: string
    accessibilityStatus: 'yes' | 'no' | 'unknown'
    totalDurationMinutes: number | null
    interchanges: number
    legs: JourneyLeg[]
}

type AccessibilityStatus = 'yes' | 'no' | 'unknown'

interface JourneyLeg {
    from: string
    to: string
    mode: string
    line?: string
    destinationWheelchairAccess: AccessibilityStatus
    originWheelchairAccess: AccessibilityStatus
    wheelchairAccess: AccessibilityStatus
    lowFloorVehicle: AccessibilityStatus
    arrivalTime: string
    departureTime: string
    durationMinutes: number | null
}


export function Journey() {

    const [journeys, setJourneys] = useState<Journey[]>([])
    const [error, setError] = useState<string | null>(null)
    const [hasSearched, setHasSearched] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const [searchParams] = useSearchParams()
    const origin = searchParams.get('origin')
    const destination = searchParams.get('destination')

    const destinationID: string | null = searchParams.get("destination")


    const { register, handleSubmit, setValue, formState: { errors } } = useForm<JourneyFormSchema>({
        resolver: zodResolver(journeySchema),
        defaultValues: {
            origin: origin ?? "",
            destination: destination ?? "",
        }
    })

    async function handleJourneySearch(data: JourneyFormSchema) {
        setHasSearched(true)
        setIsLoading(true)
        setError(null)
        setJourneys([])

        try {
            const response = await getJourneys(data)
            setJourneys(response.journey)
        } catch (error) {
            console.error('Failed to retrieve journeys:', error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {

        async function getDestination() {
            const isMongoId = /^[0-9a-fA-F]{24}$/.test(destinationID ?? '')

            if (!destinationID || !isMongoId) {
                return
            }

            try {
                const response = await getPlaceById(destinationID)
                setValue('destination', response.name, { shouldValidate: true, })

            } catch (error) {
                setError('Unable to load destination details.')
            }
        }

        void getDestination()

    }, [destinationID, setValue])


    return (
        <Main>
            <SectionJourney>
                <Title>Plan an accessible journey</Title>
                <Form onSubmit={handleSubmit(handleJourneySearch)}>
                    <Field>
                        <Label htmlFor="origin">From</Label>
                        <Input id="origin" {...register('origin')} placeholder="from" type="text" autoComplete="off" />
                    </Field>
                    {errors.origin && (<p role="alert">{errors.origin.message}</p>)}

                    <Field>
                        <Label htmlFor="destination">To</Label>
                        <Input id="destination" {...register('destination')} placeholder="To" type="text" autoComplete="off" />
                    </Field>
                    {errors.destination && (<p role="alert">{errors.destination.message}</p>)}

                    <Button type="submit">Search Journey</Button>
                </Form>
            </SectionJourney>

            <SectionJourneyResult>
                {isLoading ? (
                    <JourneyEmptyState
                        title="Finding your journey..."
                        description="We're checking available public transport routes and accessibility information."
                        isLoading
                    />) : error ? (
                        <JourneyEmptyState title="Unable to search journeys" description={error} />
                    ) : journeys.length > 0 ? (
                        <>
                            {journeys.map((journey) => {
                                const firstLeg = journey.legs[0]
                                const lastLeg = journey.legs.at(-1)

                                return (
                                    <ContainerJourney key={journey.id}>
                                        <TitleJourney>
                                            {firstLeg?.from} → {lastLeg?.to}
                                        </TitleJourney>

                                        <TextJourney>
                                            {firstLeg?.mode} → Approx {journey.totalDurationMinutes} minutes → {journey.interchanges} interchanges
                                        </TextJourney>

                                        <CardJourney journey={journey} />
                                    </ContainerJourney>
                                )
                            })}
                        </>
                    ) : hasSearched ? (
                        <JourneyEmptyState title="No journeys found" description="Enter your starting point and destination to explore public transport routes and available accessibility information." />
                    ) : (
                        <JourneyEmptyState title="Your Journey Starts Here." description="Enter your starting point and destination to explore public transport routes and available accessibility information." />
                    )

                }
            </SectionJourneyResult>
        </Main>
    )
}
