export interface StudentRecord {
  id: number;
  studentName: string;
  course: string;
  university: string;
  startDate: string;
  endDate: string;
}

export type StudentRecordPayload = Omit<StudentRecord, "id">;

export interface PaginatedStudentsResponse {
  data: StudentRecord[];
  total: number;
  page: number;
  pageSize: number;
}
