import { tesloApi } from '@/api/tesloApi';
import type { AuthResponse } from '@/modules/auth/interfaces';
import { isAxiosError } from 'axios';

type RegisterFormData = {
  fullName: string;
  email: string;
  password: string;
};

type RegisterResponse =
  | {
      success: true;
      user: AuthResponse['user'];
      token: AuthResponse['token'];
    }
  | {
      success: false;
      message: string;
    };

export const registerAction = async (formData: RegisterFormData): Promise<RegisterResponse> => {
  try {
    const { data } = await tesloApi.post<AuthResponse>('/auth/register', formData);
    return {
      success: true,
      user: data.user,
      token: data.token,
    };
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 400) {
      console.error('Registration failed:', error);
      return { success: false, message: 'Registration failed. Please check your input.' };
    }

    // console.error('An unexpected error occurred:', error);
    console.log('An unexpected error occurred during registration:', error);
    throw new Error('An unexpected error occurred during registration');
  }
};
