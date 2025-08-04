export function getApiUrl(): string {
    const isServer = typeof window === 'undefined';
    const isDocker = process.env.DOCKER_ENV === 'true';

    if (isServer && isDocker) {
      return process.env.INTERNAL_API_URL || 'http://backend:4000';
    } else {
      return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
    }
  }