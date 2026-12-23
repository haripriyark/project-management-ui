import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from '../services/auth';
import { inject } from '@angular/core';

const excludedUrls = [
  '/auth/login',
  '/auth/register',
  '/auth/refresh'
];
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const isExcludedUrl = excludedUrls.some(url => req.url.includes(url));
  if (isExcludedUrl) {
    return next(req);
  }
  const authService = inject(AuthService);
  const token = authService.getAccessToken();
  if (!token) {
    return next(req);
  }
  const clonedRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });
  return next(clonedRequest);
};
