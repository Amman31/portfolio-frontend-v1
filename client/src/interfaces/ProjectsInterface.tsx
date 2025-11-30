interface Project {
    _id: string,
    title: string;
    description: string;
    image: string;
    category: string[];
    githubRepoLink: string;
    liveDemoLink: string;
    builtWith: string[];
    language: string;
    highlightProject: string;
}

export default Project