import React, { useEffect } from 'react';

const OAuthCallback = () => {
  useEffect(() => {
    // Supabase appends access_token in URL hash after OAuth
    const hash = window.location.hash || '';
    const params = new URLSearchParams(hash.replace(/^#/, ''));
    const accessToken = params.get('access_token');
    if (accessToken) {
      localStorage.setItem('access_token', accessToken);
      window.location.replace('/user-home');
      return;
    }
    // If no token, try backend me or go to login
    window.location.replace('/login');
  }, []);

  return <div>Đang xử lý đăng nhập...</div>;
};

export default OAuthCallback;


