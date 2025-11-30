import './Dashboard.css'
import HeadingText from "../components/HeadingText";
import SelectionBar from '../components/SelectionBar';
import Axios from 'axios';
import { serverIP } from '../config/config';
import { useState, useEffect } from 'react';
import AddProjects from '../sections/AddProjects';
import AddSkills from '../sections/AddSkills';
import Project from '../interfaces/ProjectsInterface';
import Skill from '../interfaces/SkillsInterface';
import { auth } from '../Firebase';
import { signOut } from 'firebase/auth';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const options = ['SKILLS', 'PROJECTS'];
    const [option, setOption] = useState(options[0]);
    const [selectorLeft, setSelectorLeft] = useState(0);
    const [allProjectsList, setAllProjectsList] = useState<Project[]>([]);
    const [allSkillsList, setAllSkillsList] = useState<Skill[]>([]);
    const [addProjectOpen, setAddProjectOpen] = useState(false);
    const [addSkillOpen, setAddSkillOpen] = useState(false);

    const navigate = useNavigate();

    const logOutHandler = async () => {

        try {
            await signOut(auth);
            localStorage.removeItem('auth');
            navigate('/');
        }
        catch (err) {
            navigate('/dashboard');
        }
    }

    useEffect(() => {
        const fetchProjectsFromServer = async () => {
            try {
                const response = await Axios.get(`${serverIP}/myProjects/allcategories/alllanguages`);
                if (response.status === 200) {
                    const projects = await response.data;
                    setAllProjectsList(projects);
                }
            }
            catch (error) {
                console.log(error);
            }
        };
        fetchProjectsFromServer();
    }, []);

    useEffect(() => {
        const fetchSkillsFromServer = async () => {
            try {
                const response = await Axios.get(`${serverIP}/mySkills/all`);
                if (response.status === 200) {
                    const skills = await response.data;
                    setAllSkillsList(skills);
                }
            }
            catch (error) {
                console.log(error);
            }
        };
        fetchSkillsFromServer();
    }, []);

    const handleItemClick = (value: number) => {
        setOption(options[value]);
        setSelectorLeft(value * 150);
    };

    const addProjectToggle = () => {
        setAddProjectOpen(!addProjectOpen);
    }

    const addSkillToggle = () => {
        setAddSkillOpen(!addSkillOpen);
    }

    const handleProjectDelete = async (id: string, imageId: string) => {
        try {
            await Axios.delete(`${serverIP}/myProjects/${id}/${imageId}`);
            const data = allProjectsList.filter(project => project._id !== id);
            setAllProjectsList(data);
            alert(`Project deleted successfully`);
        } catch (error) {
            alert(`Error deleting project: ${error}`);
        }
    }

    const handleSkillDelete = async (id: string, imageId: string) => {
        try {
            await Axios.delete(`${serverIP}/mySkills/${id}/${imageId}`);
            const data = allSkillsList.filter(skill => skill._id !== id);
            setAllSkillsList(data);
            alert(`Skill deleted successfully`);
        } catch (error) {
            alert(`Error deleting project: ${error}`);
        }
    }

    return (
        <div className='dashboard-root'>
            <div className='dashNav'>
                <Link to={'/'}><h3 style={{ color: 'aliceblue' }}>&#x2190; Home</h3></Link>
                <button className='login-button' onClick={logOutHandler}>Logout</button>
            </div>
            <div style={{ marginBottom: '80px', transform: 'scale(1.4)' }}>
                <HeadingText headingText="Admin_Panel" />
            </div>
            <SelectionBar skillsList={options} selectorLeft={selectorLeft} handleItemClick={handleItemClick} />
            {option === 'PROJECTS' ?
                <div style={{ width: '70vw' }}>
                    <div className='addOptions-row'>
                        <p>Total Projects: {allProjectsList.length}</p>
                        <button className={`addProjectsOrSkills ${addProjectOpen ? 'opened' : ''}`} onClick={addProjectToggle}>{addProjectOpen ? 'CANCEL' : 'ADD PROJECTS'}</button>
                    </div>
                    {addProjectOpen ? <AddProjects /> :
                        <>
                            <ul className='option-header'>
                                <li>
                                    <div>
                                        <p>Project Name</p>
                                    </div>
                                    <div>
                                        <p>Project Category</p>
                                    </div>
                                    <button className='data-delete' style={{ visibility: 'hidden', backgroundColor: 'navy' }}>DELETE</button>
                                </li>
                            </ul>
                            <ul className='all-options-list'>
                                {allProjectsList.map((data, index) => {
                                    return <li key={index}>
                                        <div>
                                            <p>{data.title}</p>
                                        </div>
                                        <div>
                                            <p>{data.category}</p>
                                        </div>
                                        <button className='data-delete' onClick={() => handleProjectDelete(data._id, data.image)}>DELETE</button>
                                    </li>
                                })}
                            </ul>
                        </>
                    }
                </div>
                :
                <div style={{ width: '70vw' }} >
                    <div className='addOptions-row'>
                        <p>Total Skills: {allSkillsList.length}</p>
                        <button className={`addProjectsOrSkills ${addSkillOpen ? 'opened' : ''}`} onClick={addSkillToggle}>{addSkillOpen ? 'CANCEL' : 'ADD SKILLS'}</button>
                    </div>
                    {addSkillOpen ? <AddSkills /> :
                        <>
                            <ul className='option-header'>
                                <li>
                                    <div>
                                        <p>Skill Name</p>
                                    </div>
                                    <div>
                                        <p>Skill Category</p>
                                    </div>
                                    <button className='data-delete' style={{ visibility: 'hidden', backgroundColor: 'navy' }}>DELETE</button>
                                </li>
                            </ul>
                            <ul className='all-options-list'>
                                {allSkillsList.map((data, index) => {
                                    return <li key={index}>
                                        <div>
                                            <p>{data.skillName}</p>
                                        </div>
                                        <div>
                                            <p>{data.category}</p>
                                        </div>
                                        <button className='data-delete' onClick={() => handleSkillDelete(data._id, data.skillImage)}>DELETE</button>
                                    </li>
                                })}
                            </ul>
                        </>
                    }
                </div>}
        </div >
    )
}

export default Dashboard
