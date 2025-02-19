export interface Role {
    _id?: string;
    name?: string;
    description?: string;
    permissions: string[];  // Aquí definimos el array de permisos
  }

  export interface RoleModel {
    _id?: string;
    name?: string;
    description?: string;
    permissions?: string[];  // Aquí definimos el array de permisos
  }