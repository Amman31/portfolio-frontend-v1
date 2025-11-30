import './AddProjects.css'
import { FormEvent, useState } from 'react';
import { categories, languages } from '../staticData/selectionItems'
import Selector from '../components/Selector';
import RadioButton from '../components/RadioButton';
import FileUpload from '../components/FileUpload';
import { serverIP } from '../config/config';
import Axios from 'axios';
import LanSelector from '../components/LanSelector';

const AddProjects = () => {
    const [category, setCategory] = useState('allcategories');
    const [language, setLanguage] = useState('alllanguages');
    const [yesOrNo, setYesOrNo] = useState('no');
    const [imageData, setImageData] = useState<File | null>(null);
    const [projectTitle, setProjectTitle] = useState('');
    const [githubLink, setGithubLink] = useState('');
    const [liveDemoLink, setLiveDemoLink] = useState('');
    const [builtWith, setBuiltWith] = useState<any>([]);
    const [description, setDescription] = useState('');

    const submitHandler = async (event: FormEvent) => {
        if (category !== 'allcategories' && language !== 'alllanguages') {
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
                const response = await Axios.post(`${serverIP}/myProjects/`, {
                    title: projectTitle,
                    description: description,
                    image: imageID,
                    category: category,
                    githubRepoLink: githubLink,
                    liveDemoLink: liveDemoLink,
                    builtWith: builtWith,
                    language: language,
                    highlightProject: yesOrNo
                });

                if (response.status === 200) {
                    window.location.reload();
                    alert('Project added sccessfully!');
                } else {
                    console.log('Failed')
                }

            } catch (error) {
                console.error('Error uploading file:', error);
            }
        }
        else {
            alert('Please select a category and a language.')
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
                    <div className="inputBox">
                        <input type="text" value={githubLink} onChange={(e) => setGithubLink(e.target.value)} required />
                        <span>Github Link</span>
                        <i></i>
                    </div>
                    <div className="inputBox">
                        <input type="text" value={liveDemoLink} onChange={(e) => setLiveDemoLink(e.target.value)} required />
                        <span>Live demo link</span>
                        <i></i>
                    </div>
                    <div className="inputBox">
                        <input type="text" value={builtWith} onChange={(e) => {
                            const namesString = e.target.value;
                            const namesArray = namesString.split(',');
                            setBuiltWith(namesArray)
                        }} required />
                        <span>Built with (Ex. Python,Django)</span>
                        <i></i>
                    </div>
                    <div className='selectors' style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between', width: '700px' }}>
                        <Selector setSelectedItem={setCategory} itemsArray={categories} />
                        <LanSelector setSelectedItem={setLanguage} itemsArray={languages} />
                    </div>
                    <div className="inputBox">
                        <textarea cols={30} rows={10} value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
                        <span className='textareaSpan'>Description</span>
                    </div>
                    <div style={{ width: '700px' }}>
                        <RadioButton setYesOrNo={setYesOrNo} />
                    </div>
                    <div style={{ width: '700px' }}>
                        <FileUpload setImage={setImageData} />
                        <p style={{ color: 'aliceblue', display: 'inline-block', marginLeft: '15px', opacity: '0.5' }}>{imageData?.name}</p>
                    </div>
                    <input type="submit" value="ADD PROJECT" className='submitBtn' />
                </form>
            </div>
        </div>
    )
}

export default AddProjects
