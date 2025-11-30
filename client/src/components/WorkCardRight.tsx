import './WorkCardsLeft.css'

interface Props {
    position: string;
    companyName: string;
    period: string;
    description: string;
    isTriggered: boolean;
}

const WorkCardRight = ({ position, companyName, period, description, isTriggered }: Props) => {
    return (
        <div className='work-component'>
            <div className={`w-line ${isTriggered ? 'triggered' : ''}`}></div>
            <div className={`w-card ${isTriggered ? 'triggered' : ''}`}>
                <h2>- {position} -</h2>
                <h3>{companyName}</h3>
                <h4>{period}</h4>
                <p>{description}</p>
            </div>
        </div>
    )
}

export default WorkCardRight