export default {
  id: 'variables',
  level: 1,
  title: 'Variables & numbers',
  icon: '📦',
  color: '#4ade80',
  landmark: 'crates',
  summary:
    'A variable is a name that points to an object. Python figures out the type from the value, and the same name can later point to something else.',
  points: [
    'Core types: int, float, str, bool and None. Use type(x) to inspect one.',
    '/ always gives a float. // floors the result. % gives the remainder. ** is a power.',
    'Assignment (b = a) copies the reference, not the object.',
    'Floats are binary approximations, so compare them with math.isclose().',
  ],
  example:
    'x = 7\ny = 2\nprint(x / y)    # 3.5\nprint(x // y)   # 3\nprint(x % y)    # 1\nprint(type(x / y))',
  challenge: 'Predict first, then check in a REPL: what is type(True + 1)? Why?',
  tests: {
    practice: [
      {
        q: 'What does type(3.0) return?',
        answer: "<class 'float'>",
        wrong: ["<class 'int'>", "<class 'str'>", "<class 'decimal'>"],
        hints: [
          'Look at the decimal point. Does Python treat 3.0 the same as 3?',
          'Numbers written with a decimal point use a different type from whole-number literals.',
        ],
        why: 'A literal with a decimal point is a float, even when its value is a whole number.',
      },
      {
        q: 'What does this print?',
        code: 'print(7 // 2)',
        answer: '3',
        wrong: ['3.5', '4', '1'],
        hints: [
          '// is a different operator from /.',
          '// is floor division: divide, then round down to a whole number.',
        ],
        why: '7 / 2 is 3.5. Floor division drops the fraction and gives 3.',
      },
      {
        q: 'Which of these is a valid variable name?',
        answer: '_count',
        wrong: ['2nd_place', 'my-var', 'class'],
        hints: [
          "Names can't start with a digit.",
          'A hyphen reads as a minus sign, and some words are reserved by the language.',
        ],
        why: "Names can use letters, digits and underscores, but can't start with a digit. 'my-var' parses as my minus var, and 'class' is a reserved keyword.",
      },
      {
        q: 'What does this print?',
        code: 'print(type(10 / 5))',
        answer: "<class 'float'>",
        wrong: ["<class 'int'>", '2.0', "<class 'number'>"],
        hints: [
          'Evaluate 10 / 5 first. Then ask what type that result has.',
          'Does / ever return an int in Python 3?',
        ],
        why: '/ is true division and always returns a float, so 10 / 5 is 2.0.',
      },
    ],
    challenge: [
      {
        q: 'What does this print?',
        code: 'print(bool("False"))',
        answer: 'True',
        wrong: ['False', 'Error', 'None'],
        hints: [
          "bool() doesn't read the words inside a string.",
          'Only one kind of string counts as falsy. Which one?',
        ],
        why: "Any non-empty string is truthy, whatever it says. Only '' (the empty string) is falsy.",
      },
      {
        q: 'What does this print?',
        code: 'a = 5\nb = a\na = 10\nprint(b)',
        answer: '5',
        wrong: ['10', '15', 'Error'],
        hints: [
          'Trace each line in order and write down what a and b point to after each one.',
          'b = a makes b point at the same object as a. What does a = 10 change?',
        ],
        why: 'b = a makes b refer to the int 5. a = 10 then rebinds only the name a to a new object, so b is still 5.',
      },
      {
        q: 'What does this print?',
        code: 'print(0.1 + 0.2 == 0.3)',
        answer: 'False',
        wrong: ['True', 'Error', '0.3'],
        hints: [
          'Floats are stored in binary. Can 0.1 be stored exactly?',
          'Try print(0.1 + 0.2) in a REPL and look closely at the digits.',
        ],
        why: "0.1 and 0.2 can't be represented exactly in binary, so the sum is 0.30000000000000004. Use math.isclose() to compare floats.",
      },
      {
        q: 'What does this print?',
        code: 'print(-7 // 2, -7 % 2)',
        answer: '-4 1',
        wrong: ['-3 -1', '-3 1', '-4 -1'],
        hints: [
          '// rounds toward negative infinity, not toward zero.',
          'Python guarantees (a // b) * b + a % b == a. Test each candidate against that.',
        ],
        why: '-7 / 2 is -3.5, which floors to -4. The remainder must satisfy -4 * 2 + r = -7, so r = 1.',
      },
      {
        q: 'What does this print?',
        code: 'print(round(2.5), round(3.5))',
        answer: '2 4',
        wrong: ['3 4', '2 3', '3 3'],
        hints: [
          "Python 3's round() doesn't always round halves up.",
          'Ties go to the nearest even number. Look at the last digit of the results.',
        ],
        why: "Python 3 uses banker's rounding: ties round to the nearest even integer, so 2.5 becomes 2 and 3.5 becomes 4.",
      },
    ],
  },
};
