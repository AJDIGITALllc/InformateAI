const multiply = require('./multiply');

test('multiply 2 * 3 to equal 6', () => {
  expect(multiply(2, 3)).toBe(6);
});

test('multiply 5 * 0 to equal 0', () => {
  expect(multiply(5, 0)).toBe(0);
});

test('multiply -2 * 5 to equal -10', () => {
  expect(multiply(-2, 5)).toBe(-10);
});

test('multiply -5 * -5 to equal 25', () => {
  expect(multiply(-5, -5)).toBe(25);
});

test('should throw an error if arguments are not numbers', () => {
  expect(() => multiply(2, 'a')).toThrow(TypeError);
  expect(() => multiply('a', 2)).toThrow(TypeError);
  expect(() => multiply('a', 'b')).toThrow(TypeError);
});