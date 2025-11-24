import { useSearch } from "../contexts/SearchContext";
import ProjectCard from "../components/ProjectCard";


function Dashboard() {
    const { searchQuery } = useSearch();
    
    const projects = [
        { id: 1, title: "Project 1", description: "This is the first project.", url: "https://placehold.co/200x300/png" },
        { id: 2, title: "Project 2", description: "This is the first project.", url: "https://placehold.co/200x300/png" },
        { id: 3, title: "Project 3", description: "This is the first project.", url: "https://placehold.co/200x300/png" },
    ];

    const filteredProjects = projects.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
    

    return (
        <div>
            <div className="projects-grid py-2">
                {filteredProjects.map((p) => (
                    <ProjectCard key={p.id} project={p} />
                ))}
            </div>
        </div>
    );
}

export default Dashboard;
