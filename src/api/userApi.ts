import axiosClient from "./axiosClient";
import type {
  UserInfoResponse,
  UpdateUserRequest,
} from "../types/user";

export const userApi = {
  async getAllUserInfo(): Promise<UserInfoResponse[]> {
    const response = await axiosClient.get<UserInfoResponse[]>("/api/alluserInfo");
    return response.data;
  },

  async getUserById(id: string | number): Promise<UserInfoResponse> {
    const response = await axiosClient.get<UserInfoResponse>(`/api/user/${id}`);
    return response.data;
  },

  async updateUser(
    id: string | number,
    payload: UpdateUserRequest
  ): Promise<UserInfoResponse | { message: string }> {
    const response = await axiosClient.put(`/api/user/${id}`, payload);
    return response.data;
  },

  async deleteUser(id: string | number): Promise<{ message: string }> {
    const response = await axiosClient.delete<{ message: string }>(`/api/user/${id}`);
    return response.data;
  },
};