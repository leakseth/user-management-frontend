
export interface UserResponse {
  id: number;
  username: string;
  email: string;
}

export interface UserInfoResponse{
    id: number;
    username: string;
    email: string;
    address?: string;
    location: string;
    phoneNumber: string;
}

export interface UpdateUserRequest{
    username: string;
    email: string;
    address: string;
    location: string;
    phoneNumber: string;
}