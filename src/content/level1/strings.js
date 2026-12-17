export default {
  id: 'strings',
  level: 1,
  title: 'Text & strings',
  icon: '🧵',
  color: '#38bdf8',
  landmark: 'ring',
  summary:
    'Strings are immutable sequences of characters. You can index and slice them, and every method that seems to change a string actually returns a new one.',
  points: [
    'Indexing starts at 0. Negative indexes count from the end.',
    'Slices are s[start:stop:step]. The stop index is excluded.',
    'Methods like upper(), strip() and replace() return new strings.',
    "f-strings (f'{name}') are the idiomatic way to format text.",
  ],
  example:
    's = "python"\nprint(s[0], s[-1])      # p n\nprint(s[1:4])           # yth\nprint(s[::-1])          # nohtyp\nprint(f"{s.upper()}!")  # PYTHON!',
  challenge: 'Write a one-line expression that tells you whether a word is a palindrome, using slicing.',
  tests: {
    practice: [
      {
        q: 'What does this print?',
        code: 'print("python"[0])',
        answer: 'p',
        wrong: ['y', 'python', 'Error'],
        hints: ['Which number is the first position in a Python sequence?', 'Counting starts at 0, not 1.'],
        why: 'Index 0 is the first character, so "python"[0] is "p".',
      },
      {
        q: 'What does this print?',
        code: 'print(len("hello"))',
        answer: '5',
        wrong: ['4', '6', 'hello'],
        hints: ['len() returns a number, not text.', 'Count every character, including repeated ones.'],
        why: 'len() counts characters: h, e, l, l, o is 5.',
      },
      {
        q: 'What does this print?',
        code: 'print("ha" * 3)',
        answer: 'hahaha',
        wrong: ['ha3', 'ha ha ha', 'Error'],
        hints: [
          'What does * do between a string and an integer?',
          'It repeats the string, with nothing added between copies.',
        ],
        why: 'Multiplying a string by an int repeats it: "ha" * 3 is "hahaha".',
      },
      {
        q: 'What does this print?',
        code: 'print("python"[1:4])',
        answer: 'yth',
        wrong: ['pyt', 'ytho', 'tho'],
        hints: [
          'Slices are start:stop, and stop is excluded.',
          'Number the letters: p=0, y=1, t=2, h=3. Which indexes are covered from 1 up to, but not including, 4?',
        ],
        why: 'Indexes 1, 2 and 3 are y, t and h. Index 4 is excluded.',
      },
    ],
    challenge: [
      {
        q: 'What does this print?',
        code: 'print("a,b,c".split(","))',
        answer: "['a', 'b', 'c']",
        wrong: ['a b c', "('a', 'b', 'c')", "['a,b,c']"],
        hints: [
          'split() builds a container of pieces. What kind of container?',
          'It cuts at every separator and returns a list of the parts.',
        ],
        why: 'split(",") cuts at each comma and returns a list: ["a", "b", "c"].',
      },
      {
        q: 'What does this print?',
        code: 's = "cat"\ns.upper()\nprint(s)',
        answer: 'cat',
        wrong: ['CAT', 'None', 'Error'],
        hints: [
          'Strings are immutable. Can a method change s itself?',
          's.upper() returns a new string. Is that new string stored anywhere?',
        ],
        why: 'upper() returns a new string and leaves s alone. The result was thrown away, so s is still "cat". Use s = s.upper() to keep it.',
      },
      {
        q: 'What does this print?',
        code: 'print("python"[::-2])',
        answer: 'nhy',
        wrong: ['nohtyp', 'pto', 'yhn'],
        hints: [
          'A negative step walks backwards, starting from the end.',
          'Start at index 5 (the last letter) and move 2 positions toward the front each time.',
        ],
        why: 'With step -2 the slice starts at the end: indexes 5, 3, 1 give n, h, y.',
      },
      {
        q: 'What does this print?',
        code: 'print(" ".join("a b  c".split()))',
        answer: 'a b c',
        wrong: ['a b  c', 'abc', "['a', 'b', 'c']"],
        hints: [
          'split() with no argument is special. Think about how it treats runs of whitespace.',
          'It drops empty pieces, so the double space is gone before join() runs.',
        ],
        why: 'split() with no argument splits on any run of whitespace and discards empty strings. join() then puts single spaces back.',
      },
      {
        q: 'What happens when this runs?',
        code: 's = "hello"\ns[0] = "J"\nprint(s)',
        answer: 'TypeError',
        wrong: ['It prints Jello', 'It prints hello', 'IndexError'],
        hints: [
          'Think back to what immutable means.',
          'Item assignment on a str is an unsupported operation for that type. Which exception covers that?',
        ],
        why: "Strings are immutable, so item assignment raises TypeError. Build a new string instead, e.g. 'J' + s[1:].",
      },
    ],
  },
};
