import { useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";

import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";

library.add(fas, far, fab);

function InfoItem({ icon, label, value }) {
    return (
        <p className="flex items-center">
            <FontAwesomeIcon icon={`${icon} text-gray-500 w-6`}/>
            <span className="font-medium w-28">{label}:</span>
            <span>{value}</span>
        </p>
    );
}

function ProjectCard({ project }) {
    const [isFavorite, setIsFavorite] = useState(false);

    function handleFavoriteClick(e) {
        e.stopPropagation(); // hindari klik ikut membuka link
        setIsFavorite((prev) => !prev);
    }

    return (
        <div className="bg-gray-800 bg-opacity-80 rounded-xl shadow-custom border border-gray-700 overflow-hidden card-hover animate-fade-in p-6">
            
            <div className="flex justify-end">
                <button
                    className="favorite-btn p-2 rounded-full hover:bg-gray-700 transition duration-200"
                    onClick={handleFavoriteClick}
                >
                    <FontAwesomeIcon
                        icon={isFavorite ? "fa-solid fa-heart" : "fa-regular fa-heart"}
                        className="text-red-500 text-xl"
                    />
                </button>
            </div>

            <a
                href="/project-detail"
                className="block cursor-pointer hover:bg-gray-700 rounded-xl transition-all duration-200 p-5"
            >
                <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-md">
                        <FontAwesomeIcon icon="fa-solid fa-user" className="text-white text-lg" />
                    </div>
                    <h2 className="text-xl font-semibold text-white hover:text-blue-300 transition-colors duration-200">
                        {project.title}
                    </h2>
                </div>

                <div className="space-y-3 text-gray-300 ml-1">
                    <InfoItem icon="fas fa-box" label="Title" value={project.title} />
                    <InfoItem icon="fas fa-user-tag" label="Description" value={project.description} />
                    <InfoItem icon="fas fa-envelope" label="Email" value="john.doe@example.com" />
                    <InfoItem icon="fas fa-phone" label="Phone" value="+1 (555) 123-4567" />
                </div>
            </a>

            <div className="mt-4 flex justify-end space-x-3">
                <a
                    href="edit_contact.html"
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:opacity-90 transition-all duration-200 font-medium shadow-md flex items-center"
                >
                    <FontAwesomeIcon icon="fas fa-edit" className="mr-2" /> Edit
                </a>
            </div>
        </div>
    );
}

export default ProjectCard;
