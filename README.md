# Simple Coding Quiz

A basic web-based quiz application that tests users on fundamental JavaScript concepts through multiple-choice questions. The application keeps track of the user's score, calculates the final percentage, and stores quiz results in the browser using Local Storage.

## Features

* Enter participant name before starting the quiz
* Multiple-choice questions with single-answer selection
* Automatic score calculation
* Percentage-based result display
* Store quiz results using browser Local Storage
* Restart the quiz without refreshing the page

## Technologies Used

* HTML
* CSS
* JavaScript
* Browser Local Storage

## Project Structure

```text
simple-coding-quiz/
│── index.html
│── style.css
│── script.js
│── README.md
```

## How It Works

1. Enter your name to begin the quiz.
2. Answer each multiple-choice question by selecting one option.
3. Click **Next** to proceed to the following question.
4. After the final question, the application calculates your score and percentage.
5. Your result is displayed on the screen and saved in the browser's Local Storage.
6. You can restart the quiz and attempt it again.

## Scoring

The final score is calculated using the following formula:

```text
Percentage = (Correct Answers / Total Questions) × 100
```

Example:

```text
Correct Answers: 3
Total Questions: 4
```

Result:

```text
Percentage = (3 / 4) × 100 = 75%
```

## Future Enhancements

* Larger question bank
* Randomized question order
* Timer for each question
* Difficulty levels
* Leaderboard using a database
* Category-based quizzes
* Review of correct answers after submission

## Running the Project

1. Clone the repository:

```bash
git clone https://github.com/your-username/simple-coding-quiz.git
```

2. Open the project folder.

3. Run the project using a local development server (such as VS Code Live Server) and open `index.html` in your browser.

## License

This project was developed for learning purposes and may be used or modified for educational and personal use.
