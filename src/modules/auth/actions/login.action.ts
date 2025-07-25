import { tesloApi } from '@/api/tesloApi';
import type { AuthResponse, User } from '@/modules/auth/interfaces';

import { isAxiosError } from 'axios';

/* interface LoginError {
  success: boolean;
  message: string;
}

interface LoginSuccess {
  success: boolean;
  user: User;
  token: string;
} */

type LoginResponse =
  | {
      success: true;
      user: User;
      token: string;
    }
  | {
      success: false;
      message: string;
    };

export const loginAction = async (credentials: {
  email: string;
  password: string;
}): Promise<LoginResponse> => {
  try {
    const { data } = await tesloApi.post<AuthResponse>('/auth/login', credentials);
    return {
      success: true,
      user: data.user,
      token: data.token,
    };
  } catch (error) {
    /* console.error('Login failed:', error);
    throw error; */
    if (isAxiosError(error) && error.response?.status === 401) {
      return { success: false, message: 'Invalid credentials' };
    }

    // console.error('An unexpected error occurred:', error);
    console.log('An unexpected error occurred during login:', error);

    throw new Error('An unexpected error occurred during login');
  }
};
