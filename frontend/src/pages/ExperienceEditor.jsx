import React, { useState, useEffect } from "react";
import API, { getAssetUrl } from "../utils/api";
import { FaPlus, FaEdit, FaTrash, FaTimes, FaSave, FaFilePdf, FaBriefcase, FaTrophy, FaMapMarkerAlt } from "react-icons/fa";

const EXPERIENCE_TYPES = ["Work", "Internship"];
const TECHNICAL_CATEGORIES = [
  "Networking & Cybersecurity",
  "Web Development & Programming"
];
const WORK_MODES = ["On-Site", "Remote", "Hybrid"];

const ExperienceEditor = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: "", isError: false });
  const [filterType, setFilterType] = useState("All");

  // Form / Modal States
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    location: "",
    employmentType: "Full-time",
    duration: "",
    description: "",
    type: "On-Site",
    experienceType: "Work",
    category: "",
    responsibilities: "",
    technologies: "",
    achievements: ""
  });
  const [certificateFile, setCertificateFile] = useState(null);
  const [certificatePreview, setCertificatePreview] = useState("");

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      const res = await API.get("/experience");
      setExperiences(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error loading experiences:", err);
      setMessage({ text: "Failed to load experiences list", isError: true });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAddModal = () => {
    const initialExpType =
      filterType === "Work" || filterType === "Internship" ? filterType : "Work";
    setEditId(null);
    setFormData({
      company: "",
      role: "",
      location: "",
      employmentType: initialExpType === "Work" ? "Full-time" : "Internship",
      duration: "",
      description: "",
      type: "On-Site",
      experienceType: initialExpType,
      category: initialExpType === "Internship" ? "Networking & Cybersecurity" : "",
      responsibilities: "",
      technologies: "",
      achievements: ""
    });
    setCertificateFile(null);
    setCertificatePreview("");
    setShowModal(true);
  };

  const handleOpenEditModal = (exp) => {
    const expType = exp.experienceType || "Internship";
    setEditId(exp._id);
    setFormData({
      company: exp.company || "",
      role: exp.role || "",
      location: exp.location || "",
      employmentType: exp.employmentType || "",
      duration: exp.duration || "",
      description: exp.description || "",
      type: exp.type || "On-Site",
      experienceType: expType,
      category:
        expType === "Internship"
          ? exp.category || "Web Development & Programming"
          : exp.category || "",
      responsibilities: Array.isArray(exp.responsibilities) ? exp.responsibilities.join("\n") : "",
      technologies: Array.isArray(exp.technologies) ? exp.technologies.join(", ") : "",
      achievements: exp.achievements || ""
    });
    setCertificateFile(null);
    setCertificatePreview(exp.certificateUrl ? getAssetUrl(exp.certificateUrl) : "");
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "experienceType") {
      setFormData((prev) => ({
        ...prev,
        experienceType: value,
        category:
          value === "Internship"
            ? prev.category || "Networking & Cybersecurity"
            : "",
        employmentType:
          value === "Work"
            ? prev.employmentType || "Full-time"
            : prev.employmentType === "Full-time"
            ? ""
            : prev.employmentType
      }));
      return;
    }
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCertificateFile(file);
      setCertificatePreview(URL.createObjectURL(file));
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ text: "", isError: false });

    const responsibilitiesList = formData.responsibilities
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);
    const technologiesList = formData.technologies
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const data = new FormData();
    data.append("company", formData.company);
    data.append("role", formData.role);
    data.append("location", formData.location);
    data.append("employmentType", formData.employmentType);
    data.append("duration", formData.duration);
    data.append("description", formData.description);
    data.append("type", formData.type);
    data.append("experienceType", formData.experienceType);
    data.append(
      "category",
      formData.experienceType === "Internship" ? formData.category : ""
    );
    data.append("responsibilities", JSON.stringify(responsibilitiesList));
    data.append("technologies", JSON.stringify(technologiesList));
    data.append("achievements", formData.achievements);

    if (certificateFile) {
      data.append("certificate", certificateFile);
    }

    try {
      if (editId) {
        await API.put(`/experience/${editId}`, data, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        setMessage({ text: "Experience updated successfully! ✅", isError: false });
      } else {
        await API.post("/experience", data, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        setMessage({ text: "Experience added successfully! ✅", isError: false });
      }
      setShowModal(false);
      fetchExperiences();
      setTimeout(() => setMessage({ text: "", isError: false }), 4000);
    } catch (err) {
      console.error("Error saving experience:", err);
      setMessage({
        text: err.response?.data?.message || "Failed to save experience details.",
        isError: true
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this experience record?")) return;
    try {
      await API.delete(`/experience/${id}`);
      setMessage({ text: "Experience record deleted successfully! 🗑️", isError: false });
      fetchExperiences();
      setTimeout(() => setMessage({ text: "", isError: false }), 4000);
    } catch (err) {
      console.error("Error deleting experience:", err);
      setMessage({ text: "Failed to delete experience.", isError: true });
    }
  };

  const filteredExperiences =
    filterType === "All"
      ? experiences
      : experiences.filter((exp) => (exp.experienceType || "Internship") === filterType);

  if (loading) {
    return (
      <div className="h-[50vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Alert Messaging */}
      {message.text && (
        <div
          className={`p-4 rounded-xl text-sm font-semibold border text-center transition ${
            message.isError
              ? "bg-red-950/40 border-red-900 text-red-400 dark:bg-red-50 dark:border-red-200 dark:text-red-600"
              : "bg-green-950/40 border-green-900 text-green-400 dark:bg-green-50 dark:border-green-200 dark:text-green-600"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h3 className="text-xl font-bold text-white dark:text-gray-900">Manage Experience</h3>
          <p className="text-gray-400 dark:text-gray-600 text-xs mt-1">
            Manage Work & Internship entries dynamically
          </p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="flex items-center gap-2 bg-yellow-400 dark:bg-blue-600 text-gray-950 dark:text-white hover:bg-yellow-500 dark:hover:bg-blue-700 font-bold py-2.5 px-5 rounded-xl transition shadow-lg active:scale-95 text-sm"
        >
          <FaPlus /> Add Experience
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {["All", ...EXPERIENCE_TYPES].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilterType(tab)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition ${
              filterType === tab
                ? "bg-yellow-400 dark:bg-blue-600 text-gray-950 dark:text-white border-yellow-400 dark:border-blue-600"
                : "bg-gray-900 dark:bg-white text-gray-400 dark:text-gray-600 border-gray-800 dark:border-gray-200 hover:border-gray-700"
            }`}
          >
            {tab === "All" ? "All Entries" : `${tab} Experience`}
          </button>
        ))}
      </div>

      {/* List / Timeline display */}
      {filteredExperiences.length === 0 ? (
        <div className="bg-gray-900 dark:bg-white border border-gray-800 dark:border-gray-200 rounded-2xl p-12 text-center text-gray-500 dark:text-gray-400 dark:shadow-md">
          No experience records found. Click "Add Experience" to start.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredExperiences.map((exp) => (
            <div
              key={exp._id}
              className="bg-gray-900 dark:bg-white border border-gray-800 dark:border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:border-yellow-400/30 dark:hover:border-blue-500/30 transition dark:shadow-md"
            >
              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-950 dark:bg-gray-50 flex items-center justify-center text-yellow-400 dark:text-blue-600 border border-gray-800 dark:border-gray-200 shadow flex-shrink-0">
                    <FaBriefcase />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-md font-bold text-white dark:text-gray-800 leading-snug">{exp.role}</h4>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-yellow-400/15 dark:bg-blue-50 text-yellow-400 dark:text-blue-600 border border-yellow-400/30 dark:border-blue-200">
                        {exp.experienceType || "Internship"}
                      </span>
                      {exp.experienceType === "Internship" && exp.category && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-800 dark:bg-gray-100 text-gray-300 dark:text-gray-700">
                          {exp.category}
                        </span>
                      )}
                      {exp.employmentType && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-800 dark:bg-gray-100 text-gray-300 dark:text-gray-700">
                          {exp.employmentType}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{exp.company}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-gray-400">
                  <span className="font-medium text-yellow-400/80 dark:text-blue-600/80">{exp.type}</span>
                  {exp.location && (
                    <>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <FaMapMarkerAlt className="text-[10px]" /> {exp.location}
                      </span>
                    </>
                  )}
                  {exp.duration && (
                    <>
                      <span>•</span>
                      <span>{exp.duration}</span>
                    </>
                  )}
                </div>
                {exp.description && (
                  <p className="text-xs text-gray-400 dark:text-gray-600 leading-relaxed max-w-2xl">{exp.description}</p>
                )}
                {Array.isArray(exp.responsibilities) && exp.responsibilities.length > 0 && (
                  <ul className="list-disc list-inside text-xs text-gray-400 dark:text-gray-600 space-y-0.5">
                    {exp.responsibilities.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                )}
                {exp.achievements && (
                  <p className="flex items-center gap-1.5 text-xs text-yellow-400/90 dark:text-blue-600">
                    <FaTrophy className="text-[11px]" /> {exp.achievements}
                  </p>
                )}
                {Array.isArray(exp.technologies) && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-semibold bg-gray-800 dark:bg-gray-100 text-yellow-400 dark:text-blue-600 px-2 py-0.5 rounded border border-gray-700/50 dark:border-gray-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-3 self-end md:self-auto">
                {exp.certificateUrl && (
                  <a
                    href={getAssetUrl(exp.certificateUrl)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-xs bg-gray-950 dark:bg-gray-100 hover:bg-gray-800 dark:hover:bg-gray-200 border border-gray-800 dark:border-gray-200 hover:border-gray-700 dark:hover:border-gray-300 text-gray-300 dark:text-gray-700 font-semibold py-2 px-4 rounded-xl transition"
                  >
                    <FaFilePdf className="text-red-500" /> Certificate
                  </a>
                )}
                <div className="flex gap-1.5">
                  <button
                    onClick={() => handleOpenEditModal(exp)}
                    className="p-2 bg-gray-950 dark:bg-gray-100 border border-gray-800 dark:border-gray-200 hover:bg-gray-850 dark:hover:bg-gray-200 text-yellow-400 dark:text-blue-600 rounded-lg transition text-xs"
                    title="Edit Experience"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(exp._id)}
                    className="p-2 bg-red-950/20 dark:bg-red-50 border border-red-900/30 dark:border-red-200 hover:bg-red-900/40 dark:hover:bg-red-100 text-red-400 dark:text-red-600 rounded-lg transition text-xs"
                    title="Delete Experience"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FORM MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="bg-gray-900 dark:bg-white border border-gray-800 dark:border-gray-200 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative animate-fadeIn">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-800 p-2 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition"
            >
              <FaTimes />
            </button>

            <h4 className="text-lg font-bold text-white dark:text-gray-900 mb-6">
              {editId ? "Edit Experience Details" : "Add Experience"}
            </h4>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              {/* Experience Type & Conditional Internship Category */}
              <div className={`grid grid-cols-1 ${formData.experienceType === "Internship" ? "md:grid-cols-2" : ""} gap-4`}>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    Experience Type
                  </label>
                  <select
                    name="experienceType"
                    value={formData.experienceType}
                    onChange={handleChange}
                    className="bg-gray-950 dark:bg-gray-50 border border-gray-800 dark:border-gray-200 rounded-xl w-full outline-none px-4 py-3 text-sm text-gray-200 dark:text-gray-800 focus:border-yellow-400 dark:focus:border-blue-500 transition"
                  >
                    {EXPERIENCE_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t} Experience
                      </option>
                    ))}
                  </select>
                </div>

                {formData.experienceType === "Internship" && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                      Internship Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="bg-gray-950 dark:bg-gray-50 border border-gray-800 dark:border-gray-200 rounded-xl w-full outline-none px-4 py-3 text-sm text-gray-200 dark:text-gray-800 focus:border-yellow-400 dark:focus:border-blue-500 transition"
                    >
                      {TECHNICAL_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Designation / Role Title */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Designation / Job Role
                </label>
                <input
                  type="text"
                  name="role"
                  required
                  value={formData.role}
                  onChange={handleChange}
                  placeholder="e.g. Residential Desktop Service Engineer"
                  className="bg-gray-950 dark:bg-gray-50 border border-gray-800 dark:border-gray-200 rounded-xl w-full outline-none px-4 py-3 text-sm text-gray-200 dark:text-gray-800 focus:border-yellow-400 dark:focus:border-blue-500 transition"
                />
              </div>

              {/* Company / Organization */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Company / Organization Name
                </label>
                <input
                  type="text"
                  name="company"
                  required
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="e.g. Ascent E Digit Solutions"
                  className="bg-gray-950 dark:bg-gray-50 border border-gray-800 dark:border-gray-200 rounded-xl w-full outline-none px-4 py-3 text-sm text-gray-200 dark:text-gray-800 focus:border-yellow-400 dark:focus:border-blue-500 transition"
                />
              </div>

              {/* Work Location & Employment Type */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    Work Location (Optional)
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. High Court, Chennai"
                    className="bg-gray-950 dark:bg-gray-50 border border-gray-800 dark:border-gray-200 rounded-xl w-full outline-none px-4 py-3 text-sm text-gray-200 dark:text-gray-800 focus:border-yellow-400 dark:focus:border-blue-500 transition"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    Employment Type (Optional)
                  </label>
                  <input
                    type="text"
                    name="employmentType"
                    value={formData.employmentType}
                    onChange={handleChange}
                    placeholder="e.g. Full-time, Part-time, Internship"
                    className="bg-gray-950 dark:bg-gray-50 border border-gray-800 dark:border-gray-200 rounded-xl w-full outline-none px-4 py-3 text-sm text-gray-200 dark:text-gray-800 focus:border-yellow-400 dark:focus:border-blue-500 transition"
                  />
                </div>
              </div>

              {/* Duration & Work Mode */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    Duration (Optional)
                  </label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    placeholder="e.g. November 2022 – December 2022"
                    className="bg-gray-950 dark:bg-gray-50 border border-gray-800 dark:border-gray-200 rounded-xl w-full outline-none px-4 py-3 text-sm text-gray-200 dark:text-gray-800 focus:border-yellow-400 dark:focus:border-blue-500 transition"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    Work Mode
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="bg-gray-950 dark:bg-gray-50 border border-gray-800 dark:border-gray-200 rounded-xl w-full outline-none px-4 py-3 text-sm text-gray-200 dark:text-gray-800 focus:border-yellow-400 dark:focus:border-blue-500 transition"
                  >
                    {WORK_MODES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Summary / Description
                </label>
                <textarea
                  name="description"
                  rows="2"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Brief overview of your role..."
                  className="bg-gray-950 dark:bg-gray-50 border border-gray-800 dark:border-gray-200 rounded-xl w-full outline-none px-4 py-3 text-sm text-gray-200 dark:text-gray-800 focus:border-yellow-400 dark:focus:border-blue-500 transition resize-none leading-relaxed"
                ></textarea>
              </div>

              {/* Responsibilities */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Responsibilities (One per line, optional)
                </label>
                <textarea
                  name="responsibilities"
                  rows="4"
                  value={formData.responsibilities}
                  onChange={handleChange}
                  placeholder="Printer and scanner troubleshooting&#10;Desktop hardware and peripheral support"
                  className="bg-gray-950 dark:bg-gray-50 border border-gray-800 dark:border-gray-200 rounded-xl w-full outline-none px-4 py-3 text-sm text-gray-200 dark:text-gray-800 focus:border-yellow-400 dark:focus:border-blue-500 transition resize-none leading-relaxed"
                ></textarea>
              </div>

              {/* Technologies */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Technologies / Technical Skills (Comma separated, optional)
                </label>
                <input
                  type="text"
                  name="technologies"
                  value={formData.technologies}
                  onChange={handleChange}
                  placeholder="Desktop Hardware, Printers & Scanners, Display Systems"
                  className="bg-gray-950 dark:bg-gray-50 border border-gray-800 dark:border-gray-200 rounded-xl w-full outline-none px-4 py-3 text-sm text-gray-200 dark:text-gray-800 focus:border-yellow-400 dark:focus:border-blue-500 transition"
                />
              </div>

              {/* Achievements */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Key Achievements (Optional)
                </label>
                <input
                  type="text"
                  name="achievements"
                  value={formData.achievements}
                  onChange={handleChange}
                  placeholder="e.g. Completed project deliverables"
                  className="bg-gray-950 dark:bg-gray-50 border border-gray-800 dark:border-gray-200 rounded-xl w-full outline-none px-4 py-3 text-sm text-gray-200 dark:text-gray-800 focus:border-yellow-400 dark:focus:border-blue-500 transition"
                />
              </div>

              {/* Certificate PDF Upload */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Certificate PDF (Optional)
                </label>
                <div className="flex items-center gap-3 border border-gray-800 dark:border-gray-200 rounded-xl px-4 py-3 bg-gray-950 dark:bg-gray-50 hover:border-gray-700 dark:hover:border-gray-300 transition relative">
                  <FaFilePdf className="text-gray-500" />
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handleFileChange}
                    className="opacity-0 absolute inset-0 cursor-pointer w-full"
                  />
                  <span className="text-xs text-gray-400 dark:text-gray-600 truncate">
                    {certificateFile ? certificateFile.name : "Choose certificate file..."}
                  </span>
                </div>
                {certificatePreview && (
                  <p className="text-[11px] text-yellow-400/80 dark:text-blue-600/80">
                    Existing certificate PDF exists. Uploading a new one will replace it.
                  </p>
                )}
              </div>

              {/* Form Buttons */}
              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="bg-gray-850 dark:bg-gray-100 hover:bg-gray-800 dark:hover:bg-gray-200 border border-gray-800 dark:border-gray-200 text-gray-300 dark:text-gray-700 font-semibold py-2.5 px-5 rounded-xl transition text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 bg-yellow-400 dark:bg-blue-600 text-gray-950 dark:text-white hover:bg-yellow-500 dark:hover:bg-blue-700 font-bold py-2.5 px-6 rounded-xl transition disabled:opacity-50 text-sm shadow-lg"
                >
                  {saving ? (
                    <span className="w-5 h-5 border-2 border-gray-950 dark:border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <FaSave />
                      Save Experience
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExperienceEditor;
