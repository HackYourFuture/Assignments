import { rollDie } from '../../helpers/pokerDiceRoller.js';

export function rollDice() {
  const dice = [1, 2, 3, 4, 5];

  const diceThrow = dice.map((num) => {
    return rollDie(num);
  });

  return Promise.all(diceThrow);
}

function main() {
  rollDice()
    .then((results) => console.log('Resolved!', results))
    .catch((error) => console.log('Rejected!', error.message));
}

// ! Do not change or remove the code below
if (process.env.NODE_ENV !== 'test') {
  main();
}

// ! because promises do not stop until they finish. Promise.all() stops with the first rejection or any other rejection but the promises continuo until they finished
