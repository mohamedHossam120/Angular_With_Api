import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export const globalInterceptor: HttpInterceptorFn = (req, next) => {
  const platformId = inject(PLATFORM_ID);

  const baseUrl = 'https://upskilling-egypt.com:3007/api/';
  let token: string | null = null;

  if (isPlatformBrowser(platformId)) {
    token = localStorage.getItem('accessToken');
  }

  const fullUrl = baseUrl + req.url;

  const headers: { [header: string]: string } = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const modifiedReq = req.clone({
    url: fullUrl,
    setHeaders: headers,
  });

  return next(modifiedReq);
};
