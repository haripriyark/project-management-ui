import { Service, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { ApiResponse, AuthData, CurrentUserData } from '../models/api-response.model';
import { User } from '../models/user.model';

@Service()
export class AuthService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:5000/api/auth';
    private readonly ACCESS_TOKEN_KEY = 'access_token';
    private readonly REFRESH_TOKEN_KEY = 'refresh_token';
    private readonly USER_KEY = 'current_user';
    private _currentUser = signal<User | null>(null);
    readonly currentUser = this._currentUser.asReadonly();


    register(userData: any): Observable<ApiResponse<AuthData>> {
        return this.http.post<ApiResponse<AuthData>>(`${this.apiUrl}/register`, userData);
    }
    login(credentials: any): Observable<ApiResponse<AuthData>> {
        return this.http.post<ApiResponse<AuthData>>(`${this.apiUrl}/login`, credentials);
    }
    logout(): Observable<ApiResponse<null>> {
        return this.http.post<ApiResponse<null>>(`${this.apiUrl}/logout`, {});
    }
    getCurrentUser(): Observable<ApiResponse<CurrentUserData>> {
        return this.http.get<ApiResponse<CurrentUserData>>(`${this.apiUrl}/me`);
    }
    initializeAuth(): void {
        if (this.getAccessToken()) {
            const user = this.getCurrentUserFromStorage();
            this.setCurrentUser(user);
        } else {
            this.setCurrentUser(null);
        }
    }
    setAccessToken(token: string) {
        localStorage.setItem(this.ACCESS_TOKEN_KEY, token);
    }

    getAccessToken(): string | null {
        return localStorage.getItem(this.ACCESS_TOKEN_KEY);
    }

    setRefreshToken(token: string) {
        localStorage.setItem(this.REFRESH_TOKEN_KEY, token);
    }

    getRefreshToken(): string | null {
        return localStorage.getItem(this.REFRESH_TOKEN_KEY);
    }

    setCurrentUser(user: User | null) {
        if (user) {
            localStorage.setItem(this.USER_KEY, JSON.stringify(user));
            this._currentUser.set(user);
        } else {
            localStorage.removeItem(this.USER_KEY);
            this._currentUser.set(null);
        }
    }

    getCurrentUserFromStorage(): User | null {
        const user = localStorage.getItem(this.USER_KEY);
        return user ? JSON.parse(user) : null;
    }
    storeSession(data: AuthData) {
        this.setAccessToken(data.accessToken);
        this.setRefreshToken(data.refreshToken);
        this.setCurrentUser(data.user);
    }

    clearSession() {
        localStorage.removeItem(`${this.ACCESS_TOKEN_KEY}`);
        localStorage.removeItem(`${this.REFRESH_TOKEN_KEY}`);
        localStorage.removeItem(`${this.USER_KEY}`);
        this._currentUser.set(null);
    }
}
