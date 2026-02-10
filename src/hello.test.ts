import { hello } from './hello';

test('hello returns "Hello, Antfarm!"', () => {
  expect(hello()).toBe('Hello, Antfarm!');
});
