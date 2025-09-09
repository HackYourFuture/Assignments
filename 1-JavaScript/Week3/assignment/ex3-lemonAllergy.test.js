/*------------------------------------------------------------------------------
Full description at: https://github.com/HackYourFuture/Assignments/tree/main/1-JavaScript/Week4#exercise-3-lemon-allergy

Your mom bought you a basket of fruit, because you're doing so well in
HackYourFuture. How sweet of her!

However, she forgot that you are allergic to lemons! Let's quickly dispose of
them before you get an attack.

Complete the function called `sanitizeFruitBasket`:

- It should take two parameters: an array of strings representing a fruit basket 
  to be sanitized and a string indicating the name of the fruit to be taken out.
- Use the `filter` array method to take out the unwanted fruit.
- Return a new array that contains the fruits without any lemons.
------------------------------------------------------------------------------*/
const fruitBasket = [
  'apple',
  'lemon',
  'grapefruit',
  'lemon',
  'banana',
  'watermelon',
  'lemon',
];
const originalFruitBasketContents = [...fruitBasket];
console.log(originalFruitBasketContents);
// ! Function under test
const sanitizeFruitBasket = (fruitCart, allergicFruit) => {
  const newFruitCart = fruitCart.filter(function (fruit) {
    return fruit !== allergicFruit;
  });
  console.log(newFruitCart);
  return newFruitCart;
};

// ! Unit tests (using Jest)
describe('js-wk3-ex3-lemonAllergy', () => {
  test('sanitizeFruitBasket should take two parameters', () => {
    const actual = sanitizeFruitBasket.length;
    expect(actual).toBe(2);
  });

  test('sanitizeFruitBasket should not modify the original `fruitBasket` array', () => {
    // Save the original contents of the fruit basket
    const originalFruitBasketContents = [...fruitBasket];

    expect(originalFruitBasketContents).toEqual([
      'apple',
      'lemon',
      'grapefruit',
      'lemon',
      'banana',
      'watermelon',
      'lemon',
    ]);
  });

  test('sanitizeFruitBasket should return a new array that does not include the unwanted `lemon`', () => {
    const actual = sanitizeFruitBasket(fruitBasket, 'lemon');
    expect(actual).toEqual(['apple', 'grapefruit', 'banana', 'watermelon']);
  });
});
