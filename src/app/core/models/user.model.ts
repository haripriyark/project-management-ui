export interface User {
    id: string,
    name: string,
    email: string,
    role: UserRole,
    permissions: string[],
}
export interface Profile {
    avatar?: string,
    phone?: string,
    bio?: string
}
export type UserRole =
    | 'admin'
    | 'project_manager'
    | 'team_member';