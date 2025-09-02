import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getLanguages, getLanguageById, createLanguage, updateLanguage, deleteLanguage,} from "../api";

// Fetch all languages
export const useLanguages = () =>
  useQuery({
    queryKey: ["languages"],
    queryFn: getLanguages,
  });

// Fetch single language
export const useLanguage = (id: number) =>
  useQuery({
    queryKey: ["languages", id],
    queryFn: () => getLanguageById(id),
    enabled: !!id,
  });

// Create
export const useCreateLanguage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createLanguage,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["languages"] }),
  });
};

// Update
export const useUpdateLanguage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ languageId, payload }: { languageId: number; payload: { languageName: string; languageCode: string } }) =>
      updateLanguage(languageId, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["languages"] }),
  });
};

// Delete (Permanent)
export const useDeleteLanguage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteLanguage,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["languages"] }),
  });
};
