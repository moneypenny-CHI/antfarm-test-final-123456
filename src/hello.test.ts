import { hello } from './hello';

describe('hello', () => {
  it('should return "Hello, Antfarm!"', () => {
    expect(hello()).toBe('Hello, Antfarm!');
  });
});
