// profile.service.ts

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
    private _userProfileImage = new BehaviorSubject<string | null>(null);
    userProfileImage$ = this._userProfileImage.asObservable();
  
    setUserProfileImage(url: string) {
      this._userProfileImage.next(url);
    }
  }
