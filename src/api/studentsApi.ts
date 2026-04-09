import { apiClient } from "./client";
import { mockServer } from "./mockServer";
import type { UserContext } from "../types/auth";
import type { PaginatedStudentsResponse, StudentRecord, StudentRecordPayload } from "../types/student";

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

type ListStudentsParams = UserContext & {
  page: number;
  pageSize: number;
};

export async function getStudents(params: ListStudentsParams): Promise<PaginatedStudentsResponse> {
  if (USE_MOCK) {
    return mockServer.list(params);
  }

  const response = await apiClient.get<PaginatedStudentsResponse>("/students", {
    params
  });
  return response.data;
}

export async function createStudent(payload: StudentRecordPayload): Promise<StudentRecord> {
  if (USE_MOCK) {
    return mockServer.create(payload);
  }
  const response = await apiClient.post<StudentRecord>("/students", payload);
  return response.data;
}

export async function updateStudent(id: number, payload: StudentRecordPayload): Promise<StudentRecord> {
  if (USE_MOCK) {
    return mockServer.update(id, payload);
  }
  const response = await apiClient.put<StudentRecord>(`/students/${id}`, payload);
  return response.data;
}

export async function deleteStudent(id: number): Promise<void> {
  if (USE_MOCK) {
    await mockServer.remove(id);
    return;
  }
  await apiClient.delete(`/students/${id}`);
}
