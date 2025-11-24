import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function ProjectList() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    // Simulasi fetch API
    useEffect(() => {
        setTimeout(() => {
            setProjects([
                {
                    id: 1,
                    customerName: "PT ABC",
                    title: "Project Alpha",
                    owner: "John Doe",
                    PSSName: "John Doe",
                    SAName: "John Doe",
                    OwnerEstimate: "Rp 100,000,000",
                    status: "In Progress"
                },
                {
                    id: 2,
                    customerName: "PT ABC",
                    title: "Project Alpha",
                    owner: "John Doe",
                    PSSName: "John Doe",
                    SAName: "John Doe",
                    OwnerEstimate: "Rp 100,000,000",
                    status: "Pending"
                },
                {
                    id: 3,
                    customerName: "PT ABC",
                    title: "Project Alpha",
                    owner: "John Doe",
                    PSSName: "John Doe",
                    SAName: "John Doe",
                    OwnerEstimate: "Rp 100,000,000",
                    status: "Completed"
                },
            ]);
            setLoading(false);
        }, 600);
    }, []);

    return (
        <div className="main-content">
            
            {/* PAGE HEADER */}
            <div className="max-w-6xl mx-auto mb-8">
                <h1 className="text-3xl font-bold mb-2">Projects</h1>
                <p className="text-gray-400">Monitor and manage all project information.</p>
            </div>

            {/* MAIN CONTENT */}
            <div className="max-w-6xl mx-auto bg-gray-800 rounded-lg shadow-lg border border-gray-700">
                
                {/* LOADING STATE */}
                {loading && (
                    <div className="text-center text-gray-400 py-10 animate-pulse text-lg">
                        Loading projects...
                    </div>
                )}

                {/* EMPTY STATE */}
                {!loading && projects.length === 0 && (
                    <div className="text-center text-gray-400 py-10">
                        No projects found.
                    </div>
                )}

                {/* TABLE */}
                {!loading && projects.length > 0 && (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            
                            {/* HEADER */}
                            <thead className="bg-gray-700 text-gray-200 uppercase text-xs">
                                <tr>
                                    <th className="px-6 py-3 text-left">Customer Name</th>
                                    <th className="px-6 py-3 text-left">Project Name</th>
                                    <th className="px-6 py-3 text-left">Sales</th>
                                    <th className="px-6 py-3 text-left">PSS</th>
                                    <th className="px-6 py-3 text-left">SA</th>
                                    <th className="px-6 py-3 text-left">OE</th>
                                    <th className="px-6 py-3 text-left">Status</th>
                                    <th className="px-6 py-3 text-right">Actions</th>
                                </tr>
                            </thead>

                            {/* BODY */}
                            <tbody>
                                {projects.map((project) => (
                                    <tr
                                        key={project.id}
                                        className="border-b border-gray-700 hover:bg-gray-750 transition"
                                    >
                                        <td className="px-6 py-3 font-medium text-white">
                                            {project.customerName}
                                        </td>
                                        <td className="px-6 py-3 font-medium text-white">
                                            {project.title}
                                        </td>
                                        <td className="px-6 py-3 text-gray-300">{project.owner}</td>
                                        <td className="px-6 py-3 text-gray-300">{project.PSSName}</td>
                                        <td className="px-6 py-3 text-gray-300">{project.SAName}</td>
                                        <td className="px-6 py-3 text-gray-300">{project.OwnerEstimate}</td>

                                        <td className="px-6 py-3">
                                            <span
                                                className={`px-2 py-1 rounded-full text-xs font-semibold 
                                                    ${
                                                        project.status === "Completed"
                                                            ? "bg-green-600 text-white"
                                                            : project.status === "In Progress"
                                                            ? "bg-blue-600 text-white"
                                                            : "bg-yellow-600 text-white"
                                                    }
                                                `}
                                            >
                                                {project.status}
                                            </span>
                                        </td>

                                        {/* ACTION BUTTONS */}
                                        <td className="px-6 py-3 text-right space-x-2">
                                            <Link
                                                to={`/project/${project.id}`}
                                                className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-md text-xs"
                                            >
                                                <FontAwesomeIcon icon="fas fa-eye" color="white" />
                                            </Link>

                                            <Link
                                                to={`/project/${project.id}/edit`}
                                                className="px-3 py-1 bg-gray-600 hover:bg-gray-700 rounded-md text-xs"
                                            >
                                                <FontAwesomeIcon icon="fas fa-edit" color="white" />
                                            </Link>

                                            <button
                                                onClick={() => alert("Delete clicked")}
                                                className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded-md text-xs"
                                            >
                                                <FontAwesomeIcon icon="fas fa-trash" color="white" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ProjectList;
