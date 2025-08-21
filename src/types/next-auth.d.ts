/* eslint-disable no-unused-vars */
import 'next-auth';
import { DefaultSession } from 'next-auth';
declare module 'next-auth' {
  interface User {
    id: string;
    isVerified: boolean;
    affiliateToken?: string;
    accessToken?: string;
  }
  interface Session {
    user: {
      id: string;
      isVerified: boolean;
      affiliateToken?: string;
      accessToken?: string;
    } & DefaultSession['user'];
  }
  interface JWT {
    id: string;
    isVerified: boolean;
    affiliateToken?: string;
    accessToken?: string;
  }
}
