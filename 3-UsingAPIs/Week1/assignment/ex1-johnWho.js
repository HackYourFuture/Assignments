export const getAnonName = (firstName) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (firstName) {
        resolve(`${firstName} Doe`);
      } else {
        reject(new Error("You didn't pass in a first name!"));
      }
    }, 1000);
  });
};

// ! Do not change or remove the code below
if (process.env.NODE_ENV !== 'test') {
  main();
}
