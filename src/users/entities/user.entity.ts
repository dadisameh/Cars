export class User {
  id: number;
  username: string;
  password: string; // stocké hashé dans un vrai projet
  fullName?: string;
}
