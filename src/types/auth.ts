export interface AuthUser{
    id: number;
    username: string;
    email: string;
}

export interface LoginRequest{
    username: string;
    password: string;
}

export interface LoginResponse{
    token: string;
    type: string;
    user?: AuthUser;
}

export interface RegisterRequest{
    email: string;
    username: string;
    password: string;
}

export interface RegisterResponse{
    message: string;
    user?: AuthUser;
}