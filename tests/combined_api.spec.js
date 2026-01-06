import { test, expect, request } from '@playwright/test';

test.describe('Delve-BE Auth API Tests', () => {
  let apiContext;
  let accessToken; // in case some APIs need it later

  // Setup before all tests
  test.beforeAll(async () => {
    apiContext = await request.newContext();
    console.log('API context initialized');
  });

  // Teardown after all tests
  test.afterAll(async () => {
    await apiContext.dispose();
    console.log('API context disposed');
  });

  test('Register User', async () => {
    const response = await apiContext.post(
      'https://virtserver.swaggerhub.com/ORACUSNG/Delve-BE/1.0.0/api/v1/auth/register',
      {
        headers: { accept: 'application/json', 'Content-Type': 'application/json' },
        data: { email: 'user@example.com', password: 'strongpassword' },
      }
    );

    if (response.ok()) {
      const body = await response.json();
      console.log('Register Response:', body);
    } else {
      console.warn('Register failed with status:', response.status());
    }
  });

  test('Google Auth', async () => {
    const response = await apiContext.post(
      'https://virtserver.swaggerhub.com/ORACUSNG/Delve-BE/1.0.0/api/v1/auth/google',
      {
        headers: { accept: 'application/json', 'Content-Type': 'application/json' },
        data: { id_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9' },
      }
    );

    if (response.ok()) {
      const body = await response.json();
      console.log('Google Auth Response:', body);
    } else {
      console.warn('Google Auth failed with status:', response.status());
    }
  });

  test('Login User', async () => {
    const response = await apiContext.post(
      'https://virtserver.swaggerhub.com/ORACUSNG/Delve-BE/1.0.0/api/v1/auth/login',
      {
        headers: { accept: 'application/json', 'Content-Type': 'application/json' },
        data: { email: 'user@example.com', password: 'strongpassword', remember_me: true },
      }
    );

    if (response.ok()) {
      const body = await response.json();
      console.log('Login Response:', body);
      // save token if available
      if (body?.token) accessToken = body.token;
    } else {
      console.warn('Login failed with status:', response.status());
    }
  });

  test('Auth Refresh', async () => {
    const response = await apiContext.post(
      'https://virtserver.swaggerhub.com/ORACUSNG/Delve-BE/1.0.0/api/v1/auth/refresh',
      {
        headers: { accept: 'application/json' },
      }
    );

    if (response.ok()) {
      const body = await response.json();
      console.log('Refresh Response:', body);
    } else {
      console.warn('Refresh failed with status:', response.status());
    }
  });

  test('Auth Logout', async () => {
    const response = await apiContext.post(
      'https://virtserver.swaggerhub.com/ORACUSNG/Delve-BE/1.0.0/api/v1/auth/logout',
      { headers: { accept: 'application/json' } }
    );

    if (response.ok()) {
      const body = await response.json();
      console.log('Logout Response:', body);
    } else {
      console.warn('Logout failed with status:', response.status());
    }
  });

  test('Forgot Password', async () => {
    const response = await apiContext.post(
      'https://virtserver.swaggerhub.com/ORACUSNG/Delve-BE/1.0.0/api/v1/auth/forgot-password',
      {
        headers: { accept: 'application/json', 'Content-Type': 'application/json' },
        data: { email: 'user@example.com' },
      }
    );

    if (response.ok()) {
      const body = await response.json();
      console.log('Forgot Password Response:', body);
    } else {
      console.warn('Forgot Password failed with status:', response.status());
    }
  });

  test('Reset Forgot Password', async () => {
    const response = await apiContext.post(
      'https://virtserver.swaggerhub.com/ORACUSNG/Delve-BE/1.0.0/api/v1/auth/reset-forgot-password',
      {
        headers: { accept: 'application/json', 'Content-Type': 'application/json' },
        data: { email: 'user@example.com', password: 'NewPassword123!' },
      }
    );

    if (response.ok()) {
      const body = await response.json();
      console.log('Reset Forgot Password Response:', body);
    } else {
      console.warn('Reset Forgot Password failed with status:', response.status());
    }
  });

  test('Verify OTP', async () => {
    const response = await apiContext.post(
      'https://virtserver.swaggerhub.com/ORACUSNG/Delve-BE/1.0.0/api/v1/auth/verify-otp',
      {
        headers: { accept: 'application/json', 'Content-Type': 'application/json' },
        data: { email: 'user@example.com', token: '123456' },
      }
    );

    if (response.ok()) {
      const body = await response.json();
      console.log('Verify OTP Response:', body);
    } else {
      console.warn('Verify OTP failed with status:', response.status());
    }
  });
});
