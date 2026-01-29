import { use } from 'react';
import LoginForm from './components/LoginForm';
import { User } from './types';

const USER_URL = 'https://jsonplaceholder.typicode.com/users/1';

function fetchUser(): Promise<User> {
  return fetch(USER_URL).then(res => res.json());
}

export default function Page() {
  const user = use(fetchUser());

  return <LoginForm initialUser={user} />;
}
