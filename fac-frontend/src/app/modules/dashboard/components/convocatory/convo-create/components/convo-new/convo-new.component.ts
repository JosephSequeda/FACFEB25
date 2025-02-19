import { Component,Output, EventEmitter} from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ConvocatoryService } from '../../../services/convocatory.service';
import { AuthStorageService } from 'src/app/core/services/storage';

@Component({
  selector: 'app-convo-new',
  templateUrl: './convo-new.component.html',
  styleUrls: ['./convo-new.component.scss']
})
export class ConvoNewComponent {

  @Output()
  textoCambiado: EventEmitter<string> = new EventEmitter<string>();
  Flag:boolean = true;
  name: string;
  Descripcion: string;
  updateConv: FormGroup;
  idload:string;

  message:boolean = true;
  @Output() messageEvent = new EventEmitter<boolean>();

  constructor(
    private convocatoryService: ConvocatoryService,
    private fb: FormBuilder,
    private authStorageService: AuthStorageService,
    ) { }
  
  ngOnInit(): void {
    this.buildForm();
  }
  
  private buildForm() {
    this.updateConv = this.fb.group({
      name: new FormControl(''),
      Descripcion: new FormControl(''),
    });
  }

  sendMessage(){
    console.log('dio para enviar en el metodo sendMessage()');
    this.messageEvent.emit(this.message)
  }

  onSubmit() {
    const datos = this.updateConv.value;
    this.messageEvent.emit(this.message)
    console.log('dio para enviar en el metodo Submit()');
    //this.agregar();
  }

  agregar(){
    const datos = this.updateConv.value;
    console.log('dio para enviar en el metodo agregasr()');
    this.convocatoryService.add(datos).subscribe(r=>{
       this.authStorageService.setConvo(r._id);
    })
    this.Flag = false;
    console.log('dio para enviar en el metodo agregar()');
    this.messageEvent.emit(this.message)
  }


}
  

