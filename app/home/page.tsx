
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { logoutUser, getLanguages, createLanguage, getLanguageById,updateLanguage, deleteLanguage } from "../../lib/api";

interface Language {
  languageId: number;
  languageName: string;
  languageCode: string;
  status: string;
}

export default function HomePage() {
  const router = useRouter();
  const [languages, setLanguages] = useState<Language[]>([]);
  const [form, setForm] = useState({ languageName: "", languageCode: "" });
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    id: 0,
    languageName: "",
    languageCode: "",
  });

  const fetchLanguages = async () => {
    try {
      const languagesData = await getLanguages();
      setLanguages(languagesData);
      console.log("languages:", languagesData);
    } catch (error) {
      console.error("Failed to fetch languages", error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

     try {
      await createLanguage(form);
      setForm({ languageName: "", languageCode: "" });
      fetchLanguages(); 
    } catch (err) {
      console.error("Failed to create language:", err);
    }
  };

  //  Handle Edit button click
  const handleEditClick = async (id: number) => {
    try {
      const lang = await getLanguageById(id);
      setEditForm({
        id: lang.languageId,
        languageName: lang.languageName,
        languageCode: lang.languageCode,
      });
      setIsEditModalOpen(true);
    } catch (err) {
      console.error("Failed to fetch language by ID:", err);
    }
  };

  //  Handle edit form change
  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  //  Handle update submit
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateLanguage(editForm.id, {
        languageName: editForm.languageName,
        languageCode: editForm.languageCode,
      });
      setIsEditModalOpen(false);
      fetchLanguages();
    } catch (err) {
      console.error("Failed to update language:", err);
    }
  };

  const handleDelete = async (id: number) => {
  if (!confirm("Are you sure you want to permanently delete this language?")) {
    return;
  }
  try {
    await deleteLanguage(id);
    fetchLanguages(); 
  } catch (err) {
    console.error("Failed to delete language:", err);
  }
};

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login");
    } else {
      fetchLanguages();
    }
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    router.push("/login");
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-green-100 to-green-300 p-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-extrabold text-gray-800">🌐 Languages Dashboard</h1>
          <button onClick={handleLogout}
            className="rounded-lg bg-red-500 px-5 py-2 text-white font-medium shadow hover:bg-red-600 transition">Logout</button>
        </div>

        <form onSubmit={handleSubmit} className="mb-6 flex gap-4">
          <input type="text" name="languageName" placeholder="Language Name" value={form.languageName} onChange={handleChange}
            className="border px-3 py-2 rounded-md" required />
          <input type="text" name="languageCode" placeholder="Language Code" value={form.languageCode} onChange={handleChange}
            className="border px-3 py-2 rounded-md" required />
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md">Add</button>
        </form>

        {/* Table Card */}
        <div className="overflow-hidden rounded-2xl shadow-lg bg-white">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-green-500 text-white text-sm uppercase tracking-wider">
                <th className="p-4">ID</th>
                <th className="p-4">Name</th>
                <th className="p-4">Code</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {languages.map((lang, idx) => (
                <tr
                  key={lang.languageId}
                  className={`border-b text-gray-700 hover:bg-green-50 transition ${
                    idx % 2 === 0 ? "bg-gray-50" : "bg-white" }`} >
                  <td className="p-4">{lang.languageId}</td>
                  <td className="p-4 font-medium">{lang.languageName}</td>
                  <td className="p-4">{lang.languageCode}</td>
                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        lang.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                      {lang.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <button onClick={() => handleEditClick(lang.languageId)} className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"> Edit</button>
                    <button  onClick={() => handleDelete(lang.languageId)} className="ml-2 px-3 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600"> Delete </button>
                  </td>
                </tr>
              ))}
              {languages.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-gray-500">
                    No languages found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {/*  Edit Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">Edit Language</h2>
            <form onSubmit={handleUpdate} className="flex flex-col gap-3">
              <input type="text" name="languageName" value={editForm.languageName} onChange={handleEditChange}
                className="border px-3 py-2 rounded-md" required/>
              <input type="text" name="languageCode" value={editForm.languageCode} onChange={handleEditChange}
                className="border px-3 py-2 rounded-md" required/>
              <div className="flex justify-end gap-3 mt-4">
                <button type="button" onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400">Cancel </button>
                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700" > Update</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
