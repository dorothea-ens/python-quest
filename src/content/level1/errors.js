export default {
  id: 'errors',
  level: 1,
  title: 'Reading errors',
  icon: '🔍',
  color: '#fb7185',
  landmark: 'spike',
  summary:
    'An error message is a clue, not a failure. A traceback tells you what went wrong, where, and how the program got there. Read it from the bottom up.',
  points: [
    'Read the last line first. It names the error type and gives a short message.',
    'The lines just above it show the file, the line number and the code that failed.',
    'Frames are listed oldest call first, so the bottom frame is where the error was raised.',
    'Common types: NameError (unknown name), TypeError (wrong type), ValueError (right type, bad value), IndexError and KeyError (missing item), AttributeError (no such method).',
  ],
  example: `Traceback (most recent call last):
  File "app.py", line 6, in <module>
    print(total / count)
ZeroDivisionError: division by zero`,
  examplePlain: true,
  challenge:
    'In a REPL, trigger three different errors on purpose. Before you fix each one, say out loud what the last line told you.',
  tests: {
    practice: [
      {
        q: 'Which line of a traceback should you read first?',
        answer: 'The last line, which names the error',
        wrong: ['The first line, "Traceback"', 'The longest line', 'Any line, they all say the same thing'],
        hints: [
          'A traceback lists the chain of calls, then finishes with a summary.',
          'The summary names the type of error and a short message.',
        ],
        why: 'The last line is the summary: the error type and message. Start there, then read upward to find where it happened.',
      },
      {
        q: 'What error does this raise?',
        code: 'print(user_name)',
        answer: 'NameError',
        wrong: ['TypeError', 'SyntaxError', 'KeyError'],
        hints: [
          'The name user_name was never given a value.',
          'Which error type is about names that do not exist?',
        ],
        why: "Python reports NameError: name 'user_name' is not defined when you use a name that was never assigned.",
      },
      {
        q: 'What error does this raise?',
        code: `nums = [1, 2, 3]
print(nums[3])`,
        answer: 'IndexError',
        wrong: ['KeyError', 'ValueError', 'TypeError'],
        hints: [
          'How many items does the list have, and what is its last valid index?',
          'The problem is a position in a sequence that does not exist.',
        ],
        why: 'The list has indexes 0, 1 and 2. Index 3 is out of range, which raises IndexError: list index out of range.',
      },
      {
        q: 'What error does this raise?',
        code: 'int("abc")',
        answer: 'ValueError',
        wrong: ['TypeError', 'NameError', 'AttributeError'],
        hints: [
          'The argument has an acceptable type (a string), but its content is wrong.',
          'Which error means "right type, unacceptable value"?',
        ],
        why: 'int() accepts strings, but "abc" is not a valid number. That raises ValueError: invalid literal for int() with base 10.',
      },
    ],
    challenge: [
      {
        q: 'Which line of the code actually raised the error?',
        code: `Traceback (most recent call last):
  File "main.py", line 9, in <module>
    result = average(scores)
  File "main.py", line 4, in average
    return total / len(values)
ZeroDivisionError: division by zero`,
        plain: true,
        answer: 'Line 4, inside average',
        wrong: ['Line 9, in <module>', 'Line 1, the Traceback header', 'It cannot be told from the traceback'],
        hints: [
          'Frames are listed in call order, ending with the one that failed.',
          'The frame just above the error message is where Python stopped.',
        ],
        why: 'The bottom frame is the most recent call and the place the error was raised. Line 9 is the call that led there, which helps you work out why average received an empty list.',
      },
      {
        q: 'What does the last line of the traceback say?',
        code: `d = {"a": 1}
print(d["b"])`,
        answer: "KeyError: 'b'",
        wrong: ["NameError: name 'b' is not defined", "IndexError: 'b'", "ValueError: 'b'"],
        hints: [
          'Which exception does a missing dict key raise?',
          'The message after the colon shows the key that was missing, in quotes.',
        ],
        why: "Looking up a missing key raises KeyError, and the message shows the key you asked for: 'b'.",
      },
      {
        q: 'The last line reads: TypeError: can only concatenate str (not "int") to str. What does it tell you?',
        code: 'print("5" + 5)',
        answer: 'A string and an int were added together',
        wrong: ['The variable is not defined', 'The string is too long', 'The number is negative'],
        hints: [
          'Read the message literally. Which two types does it mention?',
          '+ joins strings with strings, and adds numbers to numbers.',
        ],
        why: 'Python will not mix str and int with +. Convert one side, for example int("5") + 5 or "5" + str(5).',
      },
      {
        q: "The last line reads: AttributeError: 'list' object has no attribute 'push'. What is the most likely fix?",
        code: `items = []
items.push(1)`,
        answer: 'Use items.append(1)',
        wrong: ['Convert items to a string first', 'Import push from the list module', 'Write items[push] = 1'],
        hints: [
          'AttributeError means the object does not have that method or attribute.',
          'Which list method adds one item to the end?',
        ],
        why: 'Lists have no push method. The method that adds an item to the end is append().',
      },
      {
        q: "The last line reads: ModuleNotFoundError: No module named 'numpyy'. What is the most likely cause?",
        code: 'import numpyy',
        answer: 'The name is misspelled or the package is not installed',
        wrong: [
          'The code has an indentation mistake',
          'numpyy is a keyword Python reserves',
          'The file has too many lines',
        ],
        hints: [
          'The error says Python searched and found nothing with that name.',
          'Check the spelling first. If it is right, is the package available in this environment?',
        ],
        why: 'Python could not find a module with that name. The usual causes are a typo or a package that has not been installed in the current environment.',
      },
    ],
  },
};
