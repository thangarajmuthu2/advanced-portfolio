import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiTrash2, FiLogOut, FiMail, FiFolder, FiPlus, FiX } from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("messages");
  const [messages, setMessages] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [projectForm, setProjectForm] = useState({
    title: "",
    description: "",
    techStack: "",
    githubLink: "",
    liveLink: "",
    duration: "",
    featured: false,
  });

  const fetchMessages = async () => {
    try {
      const res = await api.get("/contact");
      setMessages(res.data.data);
    } catch (error) {
      toast.error("Failed to load messages");
    }
  };

  const fetchProjects = async () => {
    try {
      const res = await api.get("/projects");
      setProjects(res.data.data);
    } catch (error) {
      toast.error("Failed to load projects");
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchMessages(), fetchProjects()]);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleDeleteMessage = async (id) => {
    if (!window.confirm("Delete this message?")) return;
    try {
      await api.delete(`/contact/${id}`);
      setMessages((prev) => prev.filter((m) => m._id !== id));
      toast.success("Message deleted");
    } catch (error) {
      toast.error("Failed to delete message");
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    try {
      await api.delete(`/projects/${id}`);
      setProjects((prev) => prev.filter((p) => p._id !== id));
      toast.success("Project deleted");
    } catch (error) {
      toast.error("Failed to delete project");
    }
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...projectForm,
        techStack: projectForm.techStack
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };
      const res = await api.post("/projects", payload);
      setProjects((prev) => [...prev, res.data.data]);
      toast.success("Project added successfully");
      setShowProjectForm(false);
      setProjectForm({
        title: "",
        description: "",
        techStack: "",
        githubLink: "",
        liveLink: "",
        duration: "",
        featured: false,
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add project");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold">Admin Dashboard</h1>
          <p className="text-sm text-gray-400">Welcome, {admin?.name}</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
        >
          <FiLogOut /> Logout
        </button>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-gray-200 dark:border-gray-800">
          <button
            onClick={() => setActiveTab("messages")}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "messages"
                ? "border-primary-600 text-primary-600 dark:text-primary-400"
                : "border-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            <FiMail /> Messages ({messages.length})
          </button>
          <button
            onClick={() => setActiveTab("projects")}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "projects"
                ? "border-primary-600 text-primary-600 dark:text-primary-400"
                : "border-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            <FiFolder /> Projects ({projects.length})
          </button>
        </div>

        {loading ? (
          <p className="text-center text-gray-400">Loading...</p>
        ) : activeTab === "messages" ? (
          <div className="space-y-4">
            {messages.length === 0 ? (
              <p className="text-center text-gray-400 py-12">No messages yet</p>
            ) : (
              messages.map((msg) => (
                <div key={msg._id} className="card p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{msg.name}</h3>
                        <span className="text-xs text-gray-400">
                          {new Date(msg.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-sm text-primary-600 dark:text-primary-400 mb-2">
                        {msg.email}
                      </p>
                      {msg.subject && (
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
                          {msg.subject}
                        </p>
                      )}
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {msg.message}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteMessage(msg._id)}
                      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg flex-shrink-0"
                      aria-label="Delete message"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div>
            <div className="flex justify-end mb-6">
              <button
                onClick={() => setShowProjectForm(!showProjectForm)}
                className="btn-primary"
              >
                {showProjectForm ? <FiX /> : <FiPlus />}
                {showProjectForm ? "Cancel" : "Add Project"}
              </button>
            </div>

            {showProjectForm && (
              <form onSubmit={handleAddProject} className="card p-6 mb-6 space-y-4">
                <input
                  type="text"
                  placeholder="Project Title"
                  value={projectForm.title}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, title: e.target.value })
                  }
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                />
                <textarea
                  placeholder="Description"
                  value={projectForm.description}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, description: e.target.value })
                  }
                  required
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                />
                <input
                  type="text"
                  placeholder="Tech Stack (comma separated, e.g. React, Node.js, MongoDB)"
                  value={projectForm.techStack}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, techStack: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                />
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="GitHub Link"
                    value={projectForm.githubLink}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, githubLink: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                  />
                  <input
                    type="text"
                    placeholder="Live Demo Link"
                    value={projectForm.liveLink}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, liveLink: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Duration (e.g. Jan 2024 - Mar 2024)"
                  value={projectForm.duration}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, duration: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
                />
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={projectForm.featured}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, featured: e.target.checked })
                    }
                  />
                  Mark as Featured
                </label>
                <button type="submit" className="btn-primary">
                  Save Project
                </button>
              </form>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              {projects.map((proj) => (
                <div key={proj._id} className="card p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold">{proj.title}</h3>
                    <button
                      onClick={() => handleDeleteProject(proj._id)}
                      className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg flex-shrink-0"
                      aria-label="Delete project"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-3">
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {(proj.techStack || []).map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-500"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
