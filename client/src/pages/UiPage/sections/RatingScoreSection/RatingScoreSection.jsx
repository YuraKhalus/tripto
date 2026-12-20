import RatingScore from "../../../../components/ui/RatingScore/RatingScore"
import { Frame } from "../../Frame/Frame"

export function RatingScoreSection() {
    
    return (
        <Frame title='Guest Rating Badge'>
            <div style={{display: 'flex', gap: '25px', marginBlock: '20px'}}>
                <RatingScore score={1} reviewsCount={100}/>
                <RatingScore score={2} reviewsCount={100}/>
                <RatingScore score={3} reviewsCount={100}/>
                <RatingScore score={4} reviewsCount={100}/>
                <RatingScore score={5} reviewsCount={100}/>
            </div>

            <div style={{display: 'flex', gap: '25px', marginBlock: '20px'}}>
                <RatingScore score={1} reviewsCount={100} revert={'reverse'}/>
                <RatingScore score={2} reviewsCount={100} revert={'reverse'}/>
                <RatingScore score={3} reviewsCount={100} revert={'reverse'}/>
                <RatingScore score={4} reviewsCount={100} revert={'reverse'}/>
                <RatingScore score={5} reviewsCount={100} revert={'reverse'}/>
            </div>

            <div style={{display: 'flex', gap: '25px', marginBlock: '20px'}}>
                <RatingScore score={1} reviewsCount={100} layout={'inline'} revert={'reverse'}/>
                <RatingScore score={2} reviewsCount={100} layout={'inline'} revert={'reverse'}/>
                <RatingScore score={3} reviewsCount={100} layout={'inline'} revert={'reverse'}/>
                <RatingScore score={4} reviewsCount={100} layout={'inline'} revert={'reverse'}/>
                <RatingScore score={5} reviewsCount={100} layout={'inline'} revert={'reverse'}/>
            </div>

            <div style={{display: 'flex', gap: '25px', marginBlock: '20px'}}>
                <RatingScore score={1} reviewsCount={100} layout={'inline'} revert={'reverse'} ratingSize='sm'/>
                <RatingScore score={2} reviewsCount={100} layout={'inline'} revert={'reverse'} ratingSize='sm'/>
                <RatingScore score={3} reviewsCount={100} layout={'inline'} revert={'reverse'} ratingSize='sm'/>
                <RatingScore score={4} reviewsCount={100} layout={'inline'} revert={'reverse'} ratingSize='sm'/>
                <RatingScore score={5} reviewsCount={100} layout={'inline'} revert={'reverse'} ratingSize='sm'/>
            </div>
        </Frame>
    )
}