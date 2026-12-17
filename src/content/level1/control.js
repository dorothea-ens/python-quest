export default {
  id: 'control',
  level: 1,
  title: 'Control flow',
  icon: '🔁',
  color: '#a78bfa',
  landmark: 'knot',
  summary:
    'if/elif/else choose a path, for loops walk through any iterable, and while loops repeat until a condition fails. break and continue steer a loop from the inside.',
  points: [
    'range(start, stop, step) never includes stop.',
    'continue skips to the next iteration. break leaves the loop.',
    'A loop else block runs only if the loop finished without break.',
    'Empty containers, 0, None and "" are falsy.',
  ],
  example:
    'for i in range(1, 6, 2):\n    print(i)          # 1, 3, 5\n\nfor n in range(2, 5):\n    if n == 7:\n        break\nelse:\n    print("no break")  # runs',
  challenge: 'Print every number from 1 to 20 that is divisible by 3 but not by 2.',
  tests: {
    practice: [
      {
        q: 'What does this print?',
        code: 'print(list(range(3)))',
        answer: '[0, 1, 2]',
        wrong: ['[1, 2, 3]', '[0, 1, 2, 3]', '[0, 3]'],
        hints: ['range(n) starts at 0 by default.', 'The stop value is never included.'],
        why: 'range(3) produces 0, 1 and 2. It stops before 3.',
      },
      {
        q: 'What does this print?',
        code: 'for i in range(2):\n    print(i)',
        answer: '0, then 1 (two lines)',
        wrong: ['1, then 2', '0, then 1, then 2', 'Only 2'],
        hints: ['How many times does the body run?', 'range(2) has two values. Which ones?'],
        why: 'range(2) yields 0 and 1, so the body runs twice.',
      },
      {
        q: 'Which keyword leaves a loop immediately?',
        answer: 'break',
        wrong: ['continue', 'pass', 'exit'],
        hints: [
          'One keyword skips to the next iteration. Another leaves the loop altogether.',
          'continue goes to the next pass. Pick the other one.',
        ],
        why: 'break ends the loop. continue only skips the rest of the current iteration, and pass does nothing.',
      },
      {
        q: 'What does this print?',
        code: 'print(list(range(2, 10, 3)))',
        answer: '[2, 5, 8]',
        wrong: ['[2, 5, 8, 11]', '[2, 4, 6, 8]', '[3, 6, 9]'],
        hints: [
          'range(start, stop, step): the stop value is never included.',
          'Start at 2 and add 3 each time while the value is below 10.',
        ],
        why: '2, then 5, then 8. The next value, 11, is past the stop of 10.',
      },
    ],
    challenge: [
      {
        q: 'What does this print?',
        code: 'total = 0\nfor i in range(1, 4):\n    total += i\nprint(total)',
        answer: '6',
        wrong: ['10', '3', '5'],
        hints: ['Write down i and total after each iteration.', 'Which values does range(1, 4) produce?'],
        why: 'range(1, 4) gives 1, 2, 3 and 1 + 2 + 3 = 6.',
      },
      {
        q: 'What does this print?',
        code: 'for i in range(5):\n    if i == 2:\n        continue\n    print(i, end=" ")',
        answer: '0 1 3 4',
        wrong: ['0 1', '0 1 2 3 4', '0 1 2'],
        hints: [
          'What does continue do to the rest of that iteration?',
          'Only the iteration where i == 2 is affected.',
        ],
        why: 'continue skips the print when i is 2, but the loop carries on with 3 and 4.',
      },
      {
        q: 'What happens when this runs?',
        code: 'for i in range(3):\n    if i == 5:\n        break\nelse:\n    print("done")',
        answer: 'It prints done',
        wrong: ['It prints nothing', 'SyntaxError', 'It prints done three times'],
        hints: [
          'A for loop can have an else block. When does it run?',
          'The else block runs only if the loop finishes without hitting break. Does break ever trigger here?',
        ],
        why: 'i never equals 5, so break never runs. The loop ends normally and the else block runs once.',
      },
      {
        q: 'What does this print?',
        code: 'x = 0\nwhile x < 10:\n    x += 3\nprint(x)',
        answer: '12',
        wrong: ['9', '10', '15'],
        hints: [
          'Write the value of x after each pass of the loop.',
          'The condition is checked before each pass. What is x when the check finally fails?',
        ],
        why: 'x takes the values 3, 6, 9 and then 12. At x = 9 the check 9 < 10 still passes, so the body runs once more and x becomes 12.',
      },
      {
        q: 'What does this print?',
        code: 'print(any([]), all([]))',
        answer: 'False True',
        wrong: ['False False', 'True True', 'True False'],
        hints: [
          'any() asks whether at least one item is truthy. all() asks whether every item is truthy.',
          "With no items, is there a truthy one to find? Is there a falsy one that breaks 'every item'?",
        ],
        why: 'any([]) is False because nothing is truthy. all([]) is True because no item fails the test (vacuous truth).',
      },
    ],
  },
};
