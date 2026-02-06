import { EnvironmentModel } from './environment.model';

export const environment: EnvironmentModel = {
  production: false,
  apiBaseUrl: 'http://localhost:5001',
  authApiUrl: 'http://localhost:5002/api/auth',
  graphqlUrl: 'http://localhost:5001/graphql',
};
