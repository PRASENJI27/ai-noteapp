"use client";

import React, { useState } from "react";

const initialPages = [
  { id: "lecture", title: "📝 Lecture Notes Template", content: [
    { id: 1, text: "Review Previous Lecture Notes", checked: false },
    { id: 2, text: "Read Assigned Readings", checked: true },
    { id: 3, text: "Identify Key Concepts or Questions", checked: false }
  ]},
  { id: "bujo", title: "📓 Bullet Journal (BuJo)", content: [
    { id: 4, text: "Morning meditation & hydration", checked: true },
    { id: 5, text: "Push 3 commits to Git", checked: false }
  ]}
];

export default function DashboardPage() {
  const [pages, setPages] = useState(initialPages);
  const [activePageId, setActivePageId] = useState("lecture");
  const [newPageTitle, setNewPageTitle] = useState("");
  const [newNoteText, setNewNoteText] = useState("");
  
  // 🌓 Theme State: true = Dark Mode, false = Light Mode
  const [darkMode, setDarkMode] = useState(true);

  const activePage = pages.find(p => p.id === activePageId) || pages[0];

  // 📥 NOTE DOWNLOAD FUNCTION (.txt file builder)
  const downloadNoteAsTxt = () => {
    // Page ka pure title bina emoji ke nikalne ke liye
    const pageTitle = activePage.title.replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, '').trim();
    
    // Notes ko text format mein align karna
    let textContent = `=== ${pageTitle.toUpperCase()} ===\n\n`;
    activePage.content.forEach((note, index) => {
      const status = note.checked ? "[X]" : "[ ]";
      textContent += `${index + 1}. ${status} ${note.text}\n`;
    });

    // Browser download trigger logic
    const element = document.createElement("a");
    const file = new Blob([textContent], { type: "text/plain;charset=utf-8" });
    element.href = URL.createObjectURL(file);
    element.download = `${pageTitle.toLowerCase().replace(/\s+/g, "_")}_notes.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const createNewPage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPageTitle.trim()) return;
    const newId = Date.now().toString();
    setPages([...pages, { id: newId, title: `📄 ${newPageTitle}`, content: [] }]);
    setActivePageId(newId);
    setNewPageTitle("");
  };

  const addNoteToActivePage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    setPages(pages.map(p => p.id === activePageId ? { ...p, content: [...p.content, { id: Date.now(), text: newNoteText, checked: false }] } : p));
    setNewNoteText("");
  };

  const toggleCheck = (noteId: number) => {
    setPages(pages.map(p => p.id === activePageId ? { ...p, content: p.content.map(n => n.id === noteId ? { ...n, checked: !n.checked } : n) } : p));
  };

  const handleTextChange = (noteId: number, updatedText: string) => {
    setPages(pages.map(p => p.id === activePageId ? { ...p, content: p.content.map(n => n.id === noteId ? { ...n, text: updatedText } : n) } : p));
  };

  return (
    // Dynamic Theme Classes
    <div className={`flex h-screen overflow-hidden font-sans transition-colors duration-300 ${
      darkMode ? "bg-[#191919] text-gray-200" : "bg-[#fcfbfa] text-gray-800"
    }`}>
      
      {/* 1. LEFT SIDEBAR */}
      <aside className={`w-64 border-r flex flex-col justify-between p-3 select-none transition-colors duration-300 ${
        darkMode ? "bg-[#202020] border-[#2f2f2f]" : "bg-[#f7f5f3] border-[#e9e7e4]"
      }`}>
        <div>
          <div className="flex items-center justify-between mb-4 px-2 py-1.5">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-purple-600 rounded flex items-center justify-center text-white text-xs font-bold">N</div>
              <span className={`font-medium text-sm ${darkMode ? "text-gray-300" : "text-gray-700"}`}>NoteNexus</span>
            </div>
            
            {/* 🌓 TOGGLE BUTTON */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`p-1 rounded-md text-xs border transition-all ${
                darkMode ? "bg-[#2c2c2c] border-[#3f3f3f] text-yellow-400" : "bg-white border-gray-300 text-indigo-600 shadow-xs"
              }`}
            >
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>
          </div>

          <form onSubmit={createNewPage} className="mb-4 px-2">
            <input 
              type="text" 
              placeholder="＋ New Page..." 
              value={newPageTitle}
              onChange={(e) => setNewPageTitle(e.target.value)}
              className={`w-full text-xs py-1.5 px-2.5 rounded-md focus:outline-none transition-colors ${
                darkMode ? "bg-[#252525] border border-[#333] text-gray-300 focus:border-gray-500" : "bg-white border border-gray-200 text-gray-800 focus:border-gray-400"
              }`}
            />
          </form>

          <div className="space-y-0.5">
            <p className="text-[10px] uppercase font-bold text-gray-500 tracking-wider px-2 mb-1">Private Pages</p>
            {pages.map((p) => (
              <div 
                key={p.id}
                onClick={() => setActivePageId(p.id)}
                className={`text-sm py-1.5 px-2.5 rounded-lg flex items-center justify-between cursor-pointer transition ${
                  p.id === activePageId 
                    ? (darkMode ? "bg-[#2c2c2c] text-white font-medium" : "bg-[#edebe9] text-black font-medium") 
                    : (darkMode ? "text-gray-400 hover:bg-[#252525]" : "text-gray-600 hover:bg-[#f1efed]")
                }`}
              >
                <span className="truncate">{p.title}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-2 text-[11px] text-gray-500 border-t border-transparent">
          🔒 All notes stored locally
        </div>
      </aside>

      {/* 2. RIGHT FULL PAGE EDITOR */}
      <main className="flex-1 overflow-y-auto flex justify-center relative">
        
        {/* 📥 DOWNLOAD .TXT BUTTON AT TOP RIGHT */}
        <div className="absolute top-6 right-12 z-20">
          <button 
            onClick={downloadNoteAsTxt}
            className="flex items-center gap-1.5 text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded-lg transition shadow-sm cursor-pointer"
          >
            📥 Download .txt
          </button>
        </div>

        <div className="w-full max-w-3xl px-12 py-16">
          <h1 className={`text-4xl font-bold mb-8 tracking-tight transition-colors ${darkMode ? "text-white" : "text-black"}`}>
            {activePage.title.replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, '').trim()}
          </h1>

          <form onSubmit={addNoteToActivePage} className="mb-8 opacity-40 hover:opacity-100 transition-opacity">
            <input
              type="text"
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              placeholder="Add a new point here and hit Enter..."
              className={`w-full bg-transparent border-none p-0 text-sm focus:ring-0 focus:outline-none ${
                darkMode ? "text-gray-300 placeholder-gray-600" : "text-gray-800 placeholder-gray-400"
              }`}
            />
          </form>

          <div className="space-y-2">
            {activePage.content.length === 0 ? (
              <p className="text-xs text-gray-500 italic">This page is empty.</p>
            ) : (
              activePage.content.map((note) => (
                <div key={note.id} className="flex items-center gap-3 py-1">
                  <input
                    type="checkbox"
                    checked={note.checked}
                    onChange={() => toggleCheck(note.id)}
                    className={`w-4 h-4 rounded text-purple-600 focus:ring-0 cursor-pointer transition-colors ${
                      darkMode ? "bg-[#252525] border-[#3f3f3f]" : "bg-white border-gray-300"
                    }`}
                  />

                  <input
                    type="text"
                    value={note.text}
                    onChange={(e) => handleTextChange(note.id, e.target.value)}
                    className={`flex-1 bg-transparent border-none p-0 focus:ring-0 focus:outline-none text-sm transition-all ${
                      note.checked 
                        ? "line-through text-gray-500" 
                        : (darkMode ? "text-gray-300" : "text-gray-800")
                    }`}
                  />
                </div>
              ))
            )}
          </div>
        </div>
      </main>

    </div>
  );
}