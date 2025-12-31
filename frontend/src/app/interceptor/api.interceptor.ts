import { Injectable } from '@angular/core';
import {
    HttpEvent,
    HttpHandler,
    HttpInterceptor,
    HttpRequest,
    HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment.development';

@Injectable()
export class ApiInterceptor implements HttpInterceptor {
    intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
        const apiKey = environment.apiKey;

        const cloned = req.clone({
            setHeaders: {
                'api-key': apiKey,
                'accept-language': 'en',
            },
        });

        return next.handle(cloned).pipe(
            catchError((error: HttpErrorResponse) => {
                console.error('HTTP Error intercepted:', error);
                return throwError(() => error);
            })
        );
    }
}
