# English Quest

A listening and homework website for young English learners. Children pick their class, their name and a picture, then play lessons and collect stars. Every finished lesson is sent to the teacher's Google Sheet.

## Adding lessons (Lessons tab of the Google Sheet)

One row is one exercise. Rows with the same Book, Unit and Lesson make one lesson, in the order they appear. Write the Title and Level on the first row of each lesson.

| Type | Listen | Question | Choices | Answer |
|---|---|---|---|---|
| choose | words to read, or a sound file like `u4l4-1.mp3` | the question | `cat \| bird \| fish` (words or pictures like `bird.png`) | the right choice, written the same way |
| fill | words to read or sound file | sentence with `___` for each gap | | one answer per gap, split by `;`. Allow two spellings with `/`, like `two / 2` |
| dictation | words to read or sound file | | | the sentence (only needed with a sound file) |
| true false | words to read or sound file | the sentence to judge | | true or false |
| true false not given | same | same | | true, false or not given |
| order | the sentence to read | | | the sentence (only needed with a sound file) |
| lines | words to read or sound file | | `Tom = dog.png \| Anna = fish.png` | |
| colour | words to read or sound file | | | `left balloon = red \| car = blue` (things: tree, left balloon, middle balloon, right balloon, kite, car, ball) |
| say it | the lines to repeat, split by `\|` | | | |

Rows next to each other with the same Listen text and a true/false type are shown together on one screen.

If a row has a mistake, the site skips it and the Teacher page lists the row number and what to fix.

## Classes and students

- **Classes tab:** the class name and the books it uses, split by commas. To reuse a book with a new class, add a row with the new class and the same book.
- **Students tab:** one row per child, with their class and name.

## Scores

- **Results tab:** one row for every finished lesson.
- **Progress tab:** each child's number of lessons and average score, worked out for you.

## Sound and pictures

Sound files and pictures live in the `media` folder. Write just the file name in the sheet, like `u4l4-1.mp3` or `bird.png`.
