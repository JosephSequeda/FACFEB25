export interface User {
    _id: string;
    profile: UserProfile;
    role: UserRole;
  }
  
  export interface UserProfile {
    names: string;
    surname: string;
  }
  
  export interface UserRole {
    permissions: string[];
    _id: string;
    name: string;
    description: string;
    __v: number;
  }
  