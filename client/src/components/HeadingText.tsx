import './HeadingText.css'
import GlowingBar from './GlowingBar'

interface Props {
   headingText: string;
}

const HeadingText = ({ headingText }: Props) => {
   return (
      <div style={{ zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }} className='headingText-main'>
         <h1 className='sectionHeadingText'>{headingText}</h1>
         <GlowingBar />
      </div>
   )
}

export default HeadingText
