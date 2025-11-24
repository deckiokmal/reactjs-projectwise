import { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Chatbot() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [typing, setTyping] = useState(false);
    const [showUploadMenu, setShowUploadMenu] = useState(false);
    const messagesEndRef = useRef(null);

    const chipSuggestions = [
        { label: "Analisis KAK/TOR", value: "analisis_kak" },
        { label: "Hitung Harga", value: "hitung_harga" },
        { label: "Rencana Eksekusi", value: "rencana_eksekusi" },
        { label: "Buat Proposal", value: "buat_proposal" },
    ];

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    function sendMessage(text) {
        if (!text.trim()) return;

        const userMsg = { sender: "user", text };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");

        // Simulate typing
        setTyping(true);
        setTimeout(() => {
            setTyping(false);
            setMessages((prev) => [...prev, { sender: "bot", text: "Saya memahami: " + text }]);
        }, 700);
    }

    function handleSubmit(e) {
        e.preventDefault();
        sendMessage(input);
    }

    function handleChipClick(value) {
        sendMessage(value.replace("_", " "));
    }

    return (
        <div className="main-content">
            <section className="chat-area bg-gray-900 text-white h-[calc(100vh-64px)] flex flex-col">

                {/* HEADER */}
                <header className="chat__header flex justify-between items-center px-5 py-4 border-b border-gray-700 bg-gray-800">
                    <div className="flex items-center gap-3 text-lg font-semibold">
                        <FontAwesomeIcon icon="fa-robot" className="text-blue-400" />
                        <span>ProjectWise Assistant — AI-generated. You're in control.</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                        <span className="text-sm text-gray-300">Online</span>
                    </div>
                </header>

                {/* CHAT MESSAGES */}
                <section
                    id="chat-section"
                    className="chat__messages flex-1 overflow-y-auto p-6 space-y-4"
                    aria-live="polite"
                >
                    {/* Empty State */}
                    {messages.length === 0 && (
                        <div className="empty-state text-center mt-20">
                            <div className="flex justify-center mb-3 text-4xl text-yellow-300">
                                <FontAwesomeIcon icon="fa-sparkles" />
                            </div>
                            <h2 className="text-xl font-semibold mb-2">Mulai percakapan</h2>
                            <p className="text-gray-400 mb-4">
                                Tanyakan apa saja tentang tender, proposal, pricing, atau pencarian web.
                            </p>

                            <div className="flex flex-wrap justify-center gap-2 mt-4">
                                {chipSuggestions.map((chip) => (
                                    <button
                                        key={chip.value}
                                        onClick={() => handleChipClick(chip.label)}
                                        className="px-3 py-1 bg-gray-800 border border-gray-700 hover:bg-gray-700 
                                                rounded-full text-sm transition"
                                    >
                                        {chip.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Messages */}
                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className={`flex ${
                                msg.sender === "user" ? "justify-end" : "justify-start"
                            }`}
                        >
                            <div
                                className={`max-w-xs md:max-w-md px-4 py-2 rounded-lg text-sm ${
                                    msg.sender === "user"
                                        ? "bg-blue-600 text-white rounded-br-none"
                                        : "bg-gray-800 border border-gray-700 text-gray-200 rounded-bl-none"
                                }`}
                            >
                                {msg.text}
                            </div>
                        </div>
                    ))}

                    {/* Typing Indicator */}
                    {typing && (
                        <div className="flex items-center space-x-2 text-gray-400">
                            <span className="mt-2 flex space-x-1">
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></span>
                            </span>
                        </div>
                    )}

                    <div ref={messagesEndRef}></div>
                </section>

                {/* INPUT AREA */}
                <footer className="chat__input bg-gray-800 border-t border-gray-700 p-4">
                    <form
                        onSubmit={handleSubmit}
                        className="input-bar flex items-center gap-3"
                    >
                        {/* Upload Button */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setShowUploadMenu(!showUploadMenu)}
                                className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition"
                            >
                                <FontAwesomeIcon icon="fa-plus" />
                            </button>

                            {/* Upload Menu */}
                            {showUploadMenu && (
                                <div className="absolute bottom-12 left-0 bg-gray-800 border border-gray-700 rounded-lg shadow-lg w-40 py-2 z-20">
                                    <button className="upload-menu__item px-3 py-2 flex items-center gap-2 w-full hover:bg-gray-700">
                                        <FontAwesomeIcon icon="fa-file-line" />
                                        Upload KAK
                                    </button>
                                    <button className="px-3 py-2 flex items-center gap-2 w-full hover:bg-gray-700">
                                        <FontAwesomeIcon icon="fa-box" />
                                        Upload Product
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Textarea */}
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            rows="1"
                            placeholder="Tanya apa saja…"
                            className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg resize-none
                                    focus:ring-2 focus:ring-blue-500 outline-none"
                        />

                        {/* Send Button */}
                        <button
                            type="submit"
                            className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition"
                        >
                            <FontAwesomeIcon icon="fa-paper-plane" />
                        </button>
                    </form>
                </footer>
            </section>
        </div>
    );
}

export default Chatbot;
