"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { useLanguages, useCreateLanguage, useUpdateLanguage, useDeleteLanguage,} from "@/lib/hooks/useLanguage";
import { useLogout } from "@/lib/hooks/useAuth";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Schema for validation
const languageSchema = z.object({
  languageName: z.string().min(2, "Language name is required"),
  languageCode: z.string().min(2, "Language code must be at least 2 characters"),
});

type LanguageForm = z.infer<typeof languageSchema>;

export default function HomePage() {
  const router = useRouter();
  const { data: languages = [], isLoading } = useLanguages();
  const createLang = useCreateLanguage();
  const updateLang = useUpdateLanguage();
  const deleteLang = useDeleteLanguage();
  const logout = useLogout();

  // React Hook Form for Add
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LanguageForm>({
    resolver: zodResolver(languageSchema),
  });

  // React Hook Form for Edit
  const {
    register: registerEdit,
    handleSubmit: handleEditSubmit,
    reset: resetEdit,
    formState: { errors: editErrors },
  } = useForm<LanguageForm>({
    resolver: zodResolver(languageSchema),
  });

  const [editId, setEditId] = useState<number | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) router.push("/login");
  }, []);

  // Add Language
  const onSubmit = (data: LanguageForm) => {
    createLang.mutate(data, {
      onSuccess: () => reset(),
    });
  };

  // Update Language
  const onUpdate = (data: LanguageForm) => {
    if (!editId) return;
    updateLang.mutate(
      { languageId: editId, payload: data },
      {
        onSuccess: () => {
          setIsEditModalOpen(false);
          resetEdit();
        },
      }
    );
  };

  // Delete
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to permanently delete this language?")) {
      deleteLang.mutate(id);
    }
  };

  // Open Edit modal with pre-filled values
  const handleEditOpen = (lang: any) => {
    setEditId(lang.languageId);
    resetEdit({
      languageName: lang.languageName,
      languageCode: lang.languageCode,
    });
    setIsEditModalOpen(true);
  };


  const handleLogout = () => {
    logout.mutate(undefined, { onSuccess: () => router.push("/login") });
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-green-100 to-green-300 p-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-extrabold text-gray-800">🌐 Languages Dashboard</h1>
          <button onClick={handleLogout}
            className="rounded-lg bg-red-500 px-5 py-2 text-white font-medium shadow hover:bg-red-600">
            Logout
          </button>
        </div>

        {/* Add Form */}
         <form onSubmit={handleSubmit(onSubmit)} className="mb-6 flex gap-4">
          <div>
            <input type="text" placeholder="Language Name"
              {...register("languageName")}
              className="border px-3 py-2 rounded-md"/>
            {errors.languageName && (
              <p className="text-red-500 text-sm">
                {errors.languageName.message}
              </p>
            )}
          </div>
          <div>
            <input type="text" placeholder="Language Code"
              {...register("languageCode")}
              className="border px-3 py-2 rounded-md"/>
            {errors.languageCode && (
              <p className="text-red-500 text-sm">
                {errors.languageCode.message}
              </p>
            )}
          </div>
          <button type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-md">
            {createLang.isPending ? "Adding..." : "Add"}
          </button>
        </form>
        {/* Languages Table */}
        <div className="overflow-hidden rounded-2xl shadow-lg bg-white">
          {isLoading ? (
            <p className="p-6 text-center">Loading...</p>
          ) : (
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
                {languages.map((lang: any, idx: number) => (
                  <tr key={lang.languageId}
                    className={`border-b text-gray-700 hover:bg-green-50 ${idx % 2 === 0 ? "bg-gray-50" : "bg-white"}`}>
                    <td className="p-4">{lang.languageId}</td>
                    <td className="p-4 font-medium">{lang.languageName}</td>
                    <td className="p-4">{lang.languageCode}</td>
                    <td>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        lang.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}>
                        {lang.status}
                      </span>
                    </td>
                     <td className="p-4">
                      <button onClick={() => handleEditOpen(lang)}
                        className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600">Edit</button>
                      <button onClick={() => handleDelete(lang.languageId)}
                        className="ml-2 px-3 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">Edit Language</h2>
             <form onSubmit={handleEditSubmit(onUpdate)} className="flex flex-col gap-3">
              <input type="text" placeholder="Language Name"
                {...registerEdit("languageName")}
                className="border px-3 py-2 rounded-md"/>
              {editErrors.languageName && (
                <p className="text-red-500 text-sm">{editErrors.languageName.message}</p>
              )}
              <input type="text" placeholder="Language Code" {...registerEdit("languageCode")} className="border px-3 py-2 rounded-md"/>
              {editErrors.languageCode && (
                <p className="text-red-500 text-sm"> {editErrors.languageCode.message} </p>
              )}
              <div className="flex justify-end gap-3 mt-4">
                <button type="button" onClick={() => setIsEditModalOpen(false)} className="px-4 py-2 bg-gray-300 rounded-md">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-md">{updateLang.isPending ? "Updating..." : "Update"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

