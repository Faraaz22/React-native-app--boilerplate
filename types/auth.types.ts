export interface User{
    uid:string,
    email:string | null;
    displayName:string | null,
    photoUrl:string | null,
    emailVerfied: boolean,
    phone: string | null
}
export interface AuthState{
user:User | null;
isLoading: boolean;
isAuthenticated:boolean;
error:string | null;
}

export interface LoginCreds{
email:string;
password:string;    
}

export interface RegisterCreds{
email:string;
password:string;
displayName: string; 
}