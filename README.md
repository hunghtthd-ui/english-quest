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
| part1 | the whole script, one line each, starting MAN: or GIRL: (or a sound file) | the picture: `bedroom` | `teddy = on the bed (example) \| ball = under the chair \| ice cream` (the one with no place is the extra) | |
| say it | the lines to repeat, split by `\|` | | | |

Rows next to each other with the same Listen text and a true/false type are shown together on one screen.

**part1** is the Starters Listening Part 1 task: 7 things around a picture, an example line already drawn, 5 lines for the child to draw and one extra that isn't used. The site adds the pauses and plays the items again by itself. Places in the bedroom: bed, bookcase, cupboard, chair, box, between the lamp and the window, window, lamp, rug. The bedroom picture was made in Gemini; the room and the seven things (teddy, cake, robot, banana, ice cream, doll, ball) are cut out of it and kept in `media/bedroom`, with the whole picture saved as `original.png`.

For the recorded voice, put the folder in Listen, for example `bedroom/audio/`. The folder holds the recording cut into parts: `intro`, `example`, `line` ("Can you see the line?"), `1` to `5`, `again` and `end`, all `.mp3`. The site plays them in order with the pauses and the repeat, and the Example and Number buttons play one part each. The words are in `script.txt` in the same folder. If you write the script in Listen instead, the device's own voices read it.

If a row has a mistake, the site skips it and the Teacher page lists the row number and what to fix.

## Classes and students

- **Classes tab:** the class name and the books it uses, split by commas. To reuse a book with a new class, add a row with the new class and the same book.
- **Students tab:** one row per child, with their class and name.

## Scores

- **Results tab:** one row for every finished lesson. A child who makes a mistake sees it marked and can try again, up to three tries, and gets full stars once it's right. The **Score (first try)** column only counts answers that were right the first time, and **Right first time** shows it for each exercise, like `1: 4/5` (4 of the 5 lines right on the first check).
- **Progress tab:** each child's number of lessons and average first-try score, worked out for you.

## Sound and pictures

Sound files and pictures live in the `media` folder. Write just the file name in the sheet, like `u4l4-1.mp3` or `bird.png`.
