import test from 'node:test';
import assert from 'node:assert/strict';
import { getCurrentUser, signInUser, signUpUser } from '../src/lib/auth-store';

function createMemoryStorage() {
  const store = new Map<string, string>();

  return {
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
    removeItem(key: string) {
      store.delete(key);
    },
    clear() {
      store.clear();
    },
  } as Storage;
}

test('local sign-up and sign-in work through the auth store', () => {
  const storage = createMemoryStorage();

  const signUp = signUpUser({ name: 'Mina', email: 'mina@example.com', password: 'secret123' }, storage);
  assert.equal(signUp.ok, true);
  assert.equal(signUp.user?.email, 'mina@example.com');

  const signIn = signInUser({ email: 'mina@example.com', password: 'secret123' }, storage);
  assert.equal(signIn.ok, true);
  assert.equal(getCurrentUser(storage)?.email, 'mina@example.com');

  const wrongPassword = signInUser({ email: 'mina@example.com', password: 'wrong-password' }, storage);
  assert.equal(wrongPassword.ok, false);
});
