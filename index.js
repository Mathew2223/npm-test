const _ = require('lodash');

const array = [1, 2, 3, 4, 5];
const sum = _.sum(array);

// console.log(`Сумма чисел: ${sum}`);

const chalk = require('chalk');
console.log(chalk.backgroundColorNames(`Сумма чисел: ${sum}`))