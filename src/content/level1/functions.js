export default {
  id: 'functions',
  level: 1,
  title: 'Functions',
  icon: '⚙️',
  color: '#fb923c',
  landmark: 'ico',
  summary:
    'Functions package reusable logic. They take parameters, return values (None if you forget), and create their own scope.',
  points: [
    'A function without a return statement returns None.',
    'Default values are evaluated once, when def runs.',
    '*args collects extra positional arguments into a tuple. **kwargs collects keywords into a dict.',
    'Assigning to a name inside a function makes it local unless you declare it global or nonlocal.',
  ],
  example:
    'def greet(name, greeting="Hi"):\n    return f"{greeting}, {name}!"\n\nprint(greet("Ada"))            # Hi, Ada!\nprint(greet("Ada", "Hello"))   # Hello, Ada!',
  challenge:
    'Write a function that takes any number of numbers and returns their average. What should it do when none are given?',
  tests: {
    practice: [
      {
        q: 'Which keyword defines a function?',
        answer: 'def',
        wrong: ['func', 'function', 'define'],
        hints: [
          'It is a short, three-letter keyword.',
          'It is the first word of every function you write in Python.',
        ],
        why: 'Functions are defined with def.',
      },
      {
        q: 'What does this print?',
        code: 'def f():\n    pass\n\nprint(f())',
        answer: 'None',
        wrong: ['pass', '0', 'Error'],
        hints: [
          'What does a function return if it has no return statement?',
          'print() shows whatever f() gives back.',
        ],
        why: 'Without a return statement a function returns None.',
      },
      {
        q: 'What does this print?',
        code: 'def add(a, b):\n    return a + b\n\nprint(add(2, 3))',
        answer: '5',
        wrong: ['23', 'None', 'Error'],
        hints: ['Are the arguments numbers or strings?', '+ on two ints adds them.'],
        why: 'add(2, 3) returns 2 + 3, which is 5.',
      },
      {
        q: 'What does this print?',
        code: 'def f(x, y=2):\n    return x * y\n\nprint(f(3))',
        answer: '6',
        wrong: ['3', '5', 'TypeError'],
        hints: [
          'What value does y get when the caller leaves it out?',
          'Use the default for y and multiply.',
        ],
        why: 'y defaults to 2, so f(3) is 3 * 2 = 6.',
      },
    ],
    challenge: [
      {
        q: 'What does this print?',
        code: 'def f(*args):\n    return len(args)\n\nprint(f(1, 2, 3))',
        answer: '3',
        wrong: ['1', '6', 'TypeError'],
        hints: [
          '*args packs all positional arguments into one object.',
          'len() counts the items in that object.',
        ],
        why: 'args is the tuple (1, 2, 3), which has length 3.',
      },
      {
        q: 'What does this print?',
        code: 'x = 10\n\ndef f():\n    x = 5\n\nf()\nprint(x)',
        answer: '10',
        wrong: ['5', 'None', 'UnboundLocalError'],
        hints: [
          'Assigning to a name inside a function creates a local variable by default.',
          'Is the global x touched at all by the code inside f?',
        ],
        why: 'x = 5 inside f creates a new local x. The global x is untouched, so it is still 10.',
      },
      {
        q: 'What do the two print calls show?',
        code: 'def add(x, lst=[]):\n    lst.append(x)\n    return lst\n\nprint(add(1))\nprint(add(2))',
        answer: '[1] then [1, 2]',
        wrong: ['[1] then [2]', '[1, 2] then [1, 2]', 'TypeError'],
        hints: [
          'When is the default value [] created: on every call, or once?',
          'One list is created when def runs, and every call that omits lst shares it.',
        ],
        why: 'The default list is created once and reused. Use lst=None and create a new list inside the function to avoid this.',
      },
      {
        q: 'What does this print?',
        code: 'fs = [lambda: i for i in range(3)]\nprint([f() for f in fs])',
        answer: '[2, 2, 2]',
        wrong: ['[0, 1, 2]', '[0, 0, 0]', '[3, 3, 3]'],
        hints: [
          'Closures capture variables, not values. When is i looked up?',
          'By the time the lambdas are called, the loop has finished. What is i then?',
        ],
        why: 'Every lambda reads the same variable i when called, after the loop ended with i = 2. Bind the value with lambda i=i: i to fix it.',
      },
      {
        q: 'What does this print?',
        code: 'def f(**kw):\n    return sorted(kw)\n\nprint(f(b=1, a=2))',
        answer: "['a', 'b']",
        wrong: ["['b', 'a']", '[1, 2]', "{'a': 2, 'b': 1}"],
        hints: ['**kw collects keyword arguments into a dict.', 'sorted() on a dict goes through its keys.'],
        why: 'kw is {"b": 1, "a": 2}. sorted() iterates over the keys and returns them as a sorted list.',
      },
    ],
  },
};
