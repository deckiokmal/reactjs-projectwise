import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function Dashboard() {
    const [searchQuery, setSearchQuery] = useState("");
    
    const projects = [
        {
            id: 1,
            title: "Project 1",
            description: "This is the first project.",
            url: "https://placehold.co/200x300/png"
        },
        {
            id: 2,
            title: "Project 2",
            description: "This is the first project.",
            url: "https://placehold.co/200x300/png"
        },
        {
            id: 3,
            title: "Project 3",
            description: "This is the first project.",
            url: "https://placehold.co/200x300/png"
        },
    ]

    const handleSearch = (e) => {
        e.preventDefault();
        alert(`Searching for: ${searchQuery}`);
        setSearchQuery("");
    };

    return (
            <div className="dashboard-container py-2">
                <form onSubmit={ handleSearch } className="search-form">
                    <input type="text" placeholder="search for projects..." className="search-input" value={ searchQuery } onChange={ (e) => setSearchQuery(e.target.value)} />
                    <button type="submit" className="search-button">
                        <FontAwesomeIcon icon="fas fa-search" /> Search
                    </button>
                </form>
                <div className="projects-grid py-2">
                    {projects.map((project) =>
                    project.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
                    (
                        <ProjectCard key={ project.id } project={ project } />
                    )) }
                </div>
            </div>
    )
}

export default Dashboard
