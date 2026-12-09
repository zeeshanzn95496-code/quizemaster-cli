#!/usr/bin/env node


import chalk from 'chalk';
import { select, input } from '@inquirer/prompts';
import { questions } from './questions.js';
import { normalQuestions } from './normalQuestions.js';
import { hardQuestions } from './hardQuestions.js';
import figlet from 'figlet';
import gradient from 'gradient-string';
import { rainbow } from 'gradient-string';

console.clear();

console.log(
    gradient.rainbow(
        figlet.textSync("QUIZMASTER", {
            font:"3D-ASCII",
            horizontalLayout: "fitted"})
    )
);

console.log(
    gradient.pastel("\n  THE TERMINAL QUIZ CHALLENGE  ")
);

console.log(
    gradient.vice("\n========================================")
);

console.log(
    gradient.mind("\n Welcome to QuizMaster CLI!")
);

console.log(
    gradient.mind(" Test your knowledge. Challenge yourself.")
);

console.log(
    gradient.vice("\n========================================\n")
);

async function runQuiz() {
    // Get player name
    const playerName = await input({
        message: 'Enter your name:'
    });

    // Get quiz mode
    const mode = await select({
        message: 'Select quiz mode:',
        choices: [
            { name: 'Easy Mode (easy questions only)', value: 'easy' },
            { name: 'Normal Mode (10 tougher questions)', value: 'normal' },
            { name: 'Hard Mode (10 expert questions)', value: 'hard' }
        ]
    });

    let quizQuestions;

if (mode === 'easy') {
    quizQuestions = questions.filter(function(question) {
        return question.difficulty === 'easy';
    });
} else if (mode === 'hard') {
    quizQuestions = hardQuestions;
} else {
    quizQuestions = normalQuestions;
}

    console.log(chalk.green(`\nWelcome ${playerName}!`));
    console.log(chalk.white(`Mode: ${mode.charAt(0).toUpperCase() + mode.slice(1)}`));
    console.log(chalk.white(`Answer all ${quizQuestions.length} questions.\n`));

    // Score variable
    let score = 0;

    // Question loop
    for (let i = 0; i < quizQuestions.length; i++) {

        const currentQuestion = quizQuestions[i];

        const userAnswer = await select({
            message: currentQuestion.question,
            choices: currentQuestion.choices,

        });

        if (userAnswer === currentQuestion.answer) {

            score++;
            console.log(chalk.green(" Correct Answer!"));
            if (currentQuestion.specialMessage) {
                console.log(chalk.magenta.bold(currentQuestion.specialMessage));
            }

        } else {

            console.log(chalk.red(" Wrong Answer!"));
            if (currentQuestion.wrongMessage) {
                console.log(chalk.yellow.bold(currentQuestion.wrongMessage));
            }
        }
    }

    // Final result comes AFTER the loop.

    // Final result
    const percentage = (score / quizQuestions.length) * 100;

    console.log(chalk.cyan.bold("\n=============================="));
    console.log(chalk.yellow.bold("         QUIZ RESULT          "));
    console.log(chalk.cyan.bold("================================"));

    console.log(chalk.white(`Player: ${playerName}`));
    console.log(chalk.white(`Score: ${score}/${quizQuestions.length}`));
    console.log(chalk.white(`Percentage: ${percentage}%`));

    // Winner announcement
    if (percentage >= 80) {

        console.log(chalk.bgGreen.bold("\n CONGRATULATIONS! YOU ARE THE WINNER!"));

    } else if (percentage >= 60) {

        console.log(chalk.green.bold("\n Good job! You did well!"));
    } else if (percentage >= 40) {

        console.log(chalk.cyan("\n Not bad, keep learning!"));
    } else if (percentage >= 20) {

        console.log(chalk.yellow.bold("\n Bad performance"));
    } else {

        console.log(chalk.red.bold("\n Worst performance"));
    }
    console.log(gradient.rainbow("Thanks for playing best of luck for your future<3"))
}


runQuiz();
