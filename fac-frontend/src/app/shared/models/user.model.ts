import { ProfileModel } from './profile.model';
import { Role } from './role.model';

export interface UserModel {
  _id?: string;
  role?: Role | string;
  isActive?: boolean;
  isUser?: boolean;
  docType?: string;
  identification?: number;
  email?: string;
  profile?: ProfileModel;
  password?: string;
  phoneNumber?: string;
  dependency?: string;
  codeNumber?: string;
  positionName?: string;
  imagen_perfil_url?: String;
}
