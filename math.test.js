const { addition, subtraction, multiplication, division } = require('./math');

test("checking addition of two numbers", () => {
    expect(addition(2, 3)).toBe(5);
});

test("checking for subtraction", () => {
    expect(subtraction(5, 3)).toBe(2);
});

test("checking for multiplication", () => {
    expect(multiplication(2, 3)).toBe(6);
});

test("checking for division", () => {
    expect(division(6, 3)).toBe(2);
});