export type UserGroup = "t_user" | "t_admin";

export interface UserContext {
  userId: string;
  group: UserGroup;
}
