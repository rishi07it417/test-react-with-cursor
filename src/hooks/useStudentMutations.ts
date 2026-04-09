import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createStudent, deleteStudent, updateStudent } from "../api/studentsApi";
import type { StudentRecordPayload } from "../types/student";

export function useStudentMutations() {
  const queryClient = useQueryClient();

  const invalidateStudents = () => queryClient.invalidateQueries({ queryKey: ["students"] });

  const createMutation = useMutation({
    mutationFn: (payload: StudentRecordPayload) => createStudent(payload),
    onSuccess: invalidateStudents
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: StudentRecordPayload }) =>
      updateStudent(id, payload),
    onSuccess: invalidateStudents
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteStudent(id),
    onSuccess: invalidateStudents
  });

  return {
    createMutation,
    updateMutation,
    deleteMutation
  };
}
