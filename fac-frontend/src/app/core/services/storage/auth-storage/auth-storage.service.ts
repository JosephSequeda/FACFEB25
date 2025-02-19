import { Injectable } from '@angular/core';
import { LocalStorageService } from '../local-storage/local-storage.service';
import { Roles } from '../../../enums/roles.enum';

// Definiendo la interfaz para los objetos que se guardarán en "this.files"
interface FileObject {
  name: String ;
  file: File ;
  NombreDoc: string;
}


@Injectable()
export class AuthStorageService {

    private files: FileObject[] = [];
    readonly tokenKey = 'token';
    private userId!: string;
    userRole: string;
    private Convo: string;
    private role: Roles;
    
    constructor(
        private storage: LocalStorageService
    ) {
    }

    getRole = (): Roles => this.role;


    //getRole(): string {       
    //    this.auth.getUserRole().subscribe({
    //        next: data => {
    //          this.userRole = data.user.role.name;
    //        },
    //        error: error => {
    //          console.error('Error obteniendo el rol del usuario', error);
     //       }
     //     });
     //     return this.userRole;
    //}

    getUserId = (): string => this.userId;

    getToken(): string {
        return this.storage.retrieve(this.tokenKey);
    }

    setFile(Name: String, file: File, val?: boolean): void {
        const Obje: FileObject = {
            name: Name,
            file: file,
            NombreDoc: file ? file.name : ""  // Verificación de si "file" está definido
        };
        this.files.push(Obje);    
    }
    
    getFile = () => this.files;

    setFileC(){
        this.files = [];
    }


    deleteFile(file?: File) {
        if (file) {
            const index = this.files.findIndex(fileObj => fileObj.file === file);
            if (index !== -1) {
                this.files.splice(index, 1);
            }
        }
    }

    setConvo(Convo: string): void {
        this.Convo = Convo;
    }

    getConvo = (): string => this.Convo;
    

}
