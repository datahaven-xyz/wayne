import { auth } from '@/server/auth';

export async function checkAuthentication(): Promise<boolean> {
  try {
    const session = await auth();
    return !!session?.address;
  } catch (error) {
    console.error(error);
    return false;
  }
}
