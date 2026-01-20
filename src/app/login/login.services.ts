
import { Injectable } from "@angular/core";
import {  map,Observable, timer } from "rxjs";

@Injectable({
  providedIn: 'root'
})

export class LoginService {

  validar(data: { email: string; password: string }): Observable<any> {

    const EMAIL = 'usuario@popsy.com';
    const PASSWORD = 'Usuario1';

  return timer(1500).pipe(
    map(() => {
      if (data.email === EMAIL && data.password === PASSWORD) {
        return { email: data.email };
      }
      throw { message: 'Datos incorrectos' };
    })
  );
}
}