import { ChangeEvent } from 'react';
import './RadioButton.css'

interface Props {
    setYesOrNo: (event: string) => void;
}

const RadioButton = ({ setYesOrNo }: Props) => {

    const handleRadio = (e: ChangeEvent<HTMLInputElement>) => {
        setYesOrNo(e.target.value)
    }

    return (
        <>
            <p className='radiotext'>Do you want to highlight the project?</p>
            <div className='radioButtons'>
                <div className='radios'>
                    <input type="radio" id='yes' name="yesOrNo" value='yes' onChange={handleRadio} />
                    <label htmlFor="yes" style={{ display: 'block' }}>Yes</label>
                </div>
                <div className='radios'>
                    <input type="radio" id='no' name="yesOrNo" value='no' onChange={handleRadio} />
                    <label htmlFor="no" style={{ display: 'block' }}>No</label>
                </div>
            </div>
        </>
    )
}

export default RadioButton
