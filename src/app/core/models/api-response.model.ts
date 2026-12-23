import { User, Profile } from './user.model';
export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}
export interface AuthData {
    user: User;
    accessToken: string;
    refreshToken: string;
}
export interface CurrentUserData {
    user: User;
    profile: Profile | null;
    lastLogin: string | null;
}