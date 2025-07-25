import { tesloApi } from '@/api/tesloApi';
import type { AuthResponse, User } from '@/modules/auth/interfaces';
import { isAxiosError } from 'axios';

type CheckAuthResponse =
  | {
      success: true;
      user: User;
      token: string;
    }
  | {
      success: false;
      message: string;
    };

export const checkAuthAction = async (): Promise<CheckAuthResponse> => {
  try {
    const token = localStorage.getItem('authToken');
    if (!token) {
      return {
        success: false,
        message: 'No authentication token found',
      };
    }

    const { data } = await tesloApi.get<AuthResponse>('/auth/check-status');

    return {
      success: true,
      user: data.user,
      token: data.token,
    };
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 401) {
      console.error('Unauthorized access:', error);
      return { success: false, message: 'Unauthorized access' };
    }

    throw new Error('An unexpected error occurred while checking authentication');
  }
};
