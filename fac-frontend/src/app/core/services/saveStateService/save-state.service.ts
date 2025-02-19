import { Injectable } from '@angular/core';
import {StateInterface} from './StateInterface';


@Injectable({
  providedIn: 'root'
})
export class SaveStateService {

  constructor() { }
  private state: StateInterface = {} as StateInterface;

  setState(state: StateInterface): void {
    this.state = state;
  }

  getState(): StateInterface {
    return this.state;
  }

  resetState(): void {
    this.state = {} as StateInterface;
    console.log('resetState called, state is now:', this.state);
  }


}
