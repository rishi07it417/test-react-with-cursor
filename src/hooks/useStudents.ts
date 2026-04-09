import { useQuery } from "@tanstack/react-query";
import { getStudents } from "../api/studentsApi";
import type { UserContext } from "../types/auth";

type UseStudentsArgs = UserContext & {
  page: number;
  pageSize: number;
};

export function useStudents(args: UseStudentsArgs) {
  const { page, pageSize, userId, group } = args;
  return useQuery({
    queryKey: ["students", page, pageSize, userId, group],
    queryFn: () =>
      getStudents({
        page,
        pageSize,
        userId,
        group
      }),
    placeholderData: (previous) => previous
  });
}
