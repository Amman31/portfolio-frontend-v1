import './AddSkills.css'
import { FormEvent, useState } from 'react';
import { skillsList } from '../staticData/selectionItems'
import Selector from '../components/Selector';
import FileUpload from '../components/FileUpload';
import { serverIP } from '../config/config';
import Axios from 'axios';

const AddSkills = () => {
    const [category, setCategory] = useState('languages');
    const [imageData, setImageData] = useState<File | null>(null);
    const [projectTitle, setProjectTitle] = useState('');
    const [color, setColor] = useState('#000000');



    const submitHandler = async (event: FormEvent) => {
        let imageID = ''

        event.preventDefault();
        let formData = new FormData();
        if (imageData) {
            formData.append('images', imageData);
        }

        try {
            const response = await Axios.post(`${serverIP}/images`, formData);

            if (response.status === 200) {
                const newResponse = await response.data;
                imageID = newResponse._id;
            } else {
                console.log('Failed')
            }
        } catch (error) {
            console.error('Error uploading file:', error);
        }

        try {
            const response = await Axios.post(`${serverIP}/mySkills/`, {
                skillName: projectTitle,
                skillImage: imageID,
                category: category,
                color: color,
            });

            if (response.status === 200) {
                window.location.reload();
                alert('Skill added sccessfully!');
            } else {
                console.log('Failed')
            }

        } catch (error) {
            console.error('Error uploading file:', error);
        }
    }

    return (
        <div className='addProjectRoot'>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <form className='addProjectForm' onSubmit={submitHandler} style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)', borderRadius: '20px', margin: '20px 40px 20px 40px', width: '1000px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px' }}>
                    <div className="inputBox">
                        <input type="text" id='projectTitle' value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} required />
                        <span>Title</span>
                        <i></i>
                    </div>
                    <div style={{ width: '700px', display: 'flex', justifyContent: 'left', alignItems: 'center' }}>
                        <input type="color" value={color} onChange={(e) => setColor(e.target.value)} required />
                        <span style={{ color: 'aliceblue', marginLeft: '15px' }}>Select Color</span>
                    </div>
                    <div className='selectors' style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between', width: '700px' }}>
                        <Selector setSelectedItem={setCategory} itemsArray={skillsList} />
                    </div>
                    <div style={{ width: '700px' }}>
                        <FileUpload setImage={setImageData} />
                        <p style={{ color: 'aliceblue', display: 'inline-block', marginLeft: '15px', opacity: '0.5' }}>{imageData?.name}</p>
                    </div>
                    <input type="submit" value="ADD SKILL" className='submitBtn' />
                </form>
            </div>
        </div>
    )
}

export default AddSkills
