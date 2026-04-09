import type { PaginatedStudentsResponse, StudentRecord, StudentRecordPayload } from "../types/student";
import type { UserGroup } from "../types/auth";

type ListParams = {
  page: number;
  pageSize: number;
  userId: string;
  group: UserGroup;
};

let students: StudentRecord[] = Array.from({ length: 57 }, (_, idx) => {
  const id = idx + 1;
  return {
    id,
    studentName: `Student ${id}`,
    course: id % 2 === 0 ? "Computer Science" : "Data Science",
    university: id % 3 === 0 ? "Stanford University" : "MIT",
    startDate: "2025-01-01",
    endDate: "2025-12-15"
  };
});

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockServer = {
  async list(params: ListParams): Promise<PaginatedStudentsResponse> {
    const { page, pageSize } = params;
    await delay(400);
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    return {
      data: students.slice(start, end),
      total: students.length,
      page,
      pageSize
    };
  },

  async create(payload: StudentRecordPayload): Promise<StudentRecord> {
    await delay(400);
    const id = students.length ? Math.max(...students.map((s) => s.id)) + 1 : 1;
    const newRecord: StudentRecord = { id, ...payload };
    students = [newRecord, ...students];
    return newRecord;
  },

  async update(id: number, payload: StudentRecordPayload): Promise<StudentRecord> {
    await delay(400);
    const index = students.findIndex((record) => record.id === id);
    if (index === -1) {
      throw new Error("Student record not found");
    }
    const updated: StudentRecord = { id, ...payload };
    students[index] = updated;
    return updated;
  },

  async remove(id: number): Promise<void> {
    await delay(400);
    students = students.filter((record) => record.id !== id);
  }
};
