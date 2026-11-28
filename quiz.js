const readline = require('readline');
const chalk = require('chalk');
const questions = require('./questions');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = q => new Promise(resolve => rl.question(q, resolve));

async function main() {
  console.log(chalk.bold.yellow('\n  ★ QUICK QUIZ ★\n'));
  const name = (await ask(chalk.cyan('What is your name? '))).trim() || 'friend';
  console.log(`\nHi ${chalk.green.bold(name)}! ${questions.length} questions. Let's go.\n`);

  let score = 0;
  for (const [i, item] of questions.entries()) {
    console.log(chalk.bold(`${i + 1}. ${item.q}`));
    item.choices.forEach((c, j) => console.log(`   ${chalk.magenta(item.options[j])}) ${c}`));
    const a = (await ask(`Your answer [${item.options.join('/')}]: `)).trim().toLowerCase();
    if (a === item.answer) { score++; console.log(chalk.green('   ✔ Correct!\n')); }
    else console.log(chalk.red(`   ✘ Nope, it was ${item.answer}) ${item.choices[item.options.indexOf(item.answer)]}\n`));
  }

  const colour = score === questions.length ? chalk.green : score >= questions.length / 2 ? chalk.yellow : chalk.red;
  console.log(colour.bold(`Final score: ${score}/${questions.length}`));
  const again = (await ask('\nPlay again? [y/n] ')).trim().toLowerCase();
  rl.close();
  if (again === 'y') console.log(chalk.dim('Tap "Play again" below to restart.'));
  else console.log(chalk.dim(`Thanks for playing, ${name}!`));
}

main();
