export default {
  id: 'lists',
  level: 1,
  title: 'Lists & tuples',
  icon: '📚',
  color: '#f59e0b',
  landmark: 'row',
  summary:
    'Lists are ordered and mutable. Tuples are ordered and immutable. Both can hold anything, including other containers, which is where most surprises come from.',
  points: [
    'append() adds one item, extend() adds many, pop() removes and returns one.',
    'list.sort() sorts in place and returns None. sorted() returns a new list.',
    'b = a does not copy a list. Use a[:] or a.copy() for a shallow copy.',
    'Tuples cannot be changed, but a mutable item inside one still can.',
  ],
  example:
    'nums = [3, 1, 2]\nnums.append(4)\nprint(sorted(nums))   # [1, 2, 3, 4]\nprint(nums)           # [3, 1, 2, 4]\npair = (1, 2)\na, b = pair           # unpacking',
  challenge: 'Predict, then run: a = [1, 2]; b = a + [3]; a.append(9). What are a and b now, and why?',
  tests: {
    practice: [
      {
        q: 'What does this print?',
        code: 'nums = [1, 2, 3]\nnums.append(4)\nprint(len(nums))',
        answer: '4',
        wrong: ['3', '5', '[1, 2, 3, 4]'],
        hints: [
          'append() adds one item. How many items are there afterwards?',
          'Count the original three, then the new one.',
        ],
        why: 'append() adds a single item, so the list has four items.',
      },
      {
        q: 'What does this print?',
        code: 'print([10, 20, 30][-1])',
        answer: '30',
        wrong: ['10', '20', 'IndexError'],
        hints: ['Negative indexes count from the end.', '-1 is the last item, -2 is the one before it.'],
        why: 'Index -1 is the last item of the list.',
      },
      {
        q: 'Which of these is immutable?',
        answer: 'tuple',
        wrong: ['list', 'dict', 'set'],
        hints: [
          'Three of these can be changed after creation. Which one cannot?',
          'It is usually written with parentheses.',
        ],
        why: 'Tuples cannot be modified after creation. Lists, dicts and sets can.',
      },
      {
        q: 'What does this print?',
        code: 'a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)',
        answer: '[1, 2, 3, 4]',
        wrong: ['[1, 2, 3]', '[4]', 'Error'],
        hints: [
          'Does b = a copy the list, or share it?',
          'Two names, one list object. A change made through either name is visible through both.',
        ],
        why: 'b = a makes both names refer to the same list. Appending through b changes the one list that a also sees.',
      },
    ],
    challenge: [
      {
        q: 'What does this print?',
        code: 'print([1, 2, 3][1:])',
        answer: '[2, 3]',
        wrong: ['[1, 2]', '[1, 3]', '[2]'],
        hints: [
          'A slice with no stop goes all the way to the end.',
          'Start at index 1 and keep everything from there.',
        ],
        why: '[1:] means "from index 1 to the end", which gives [2, 3].',
      },
      {
        q: 'What does this print?',
        code: 'x = [3, 1, 2]\nprint(x.sort())',
        answer: 'None',
        wrong: ['[1, 2, 3]', '[3, 1, 2]', 'Error'],
        hints: [
          'Does sort() return a new list, or change the existing one?',
          'Methods that change an object in place usually return None. print shows that return value.',
        ],
        why: 'list.sort() sorts in place and returns None. Use sorted(x) when you want a new sorted list.',
      },
      {
        q: 'What does this print?',
        code: 'x = [[0] * 2] * 2\nx[0][0] = 1\nprint(x)',
        answer: '[[1, 0], [1, 0]]',
        wrong: ['[[1, 0], [0, 0]]', '[[1, 1], [1, 1]]', 'Error'],
        hints: [
          "List multiplication repeats references. It doesn't copy the inner list.",
          'How many distinct inner lists exist after [[0] * 2] * 2?',
        ],
        why: '[[0]*2]*2 gives two references to one inner list, so changing x[0][0] changes both rows. Use [[0]*2 for _ in range(2)] to get separate rows.',
      },
      {
        q: 'What does this print?',
        code: 't = (1, [2, 3])\nt[1].append(4)\nprint(t)',
        answer: '(1, [2, 3, 4])',
        wrong: ['TypeError', '(1, [2, 3])', '(1, 2, 3, 4)'],
        hints: [
          'The tuple is immutable, but what does it hold at index 1?',
          'The tuple keeps pointing at the same list object. Is the list itself frozen?',
        ],
        why: "A tuple's immutability only covers which objects it holds. The list inside is still mutable, so appending to it works.",
      },
      {
        q: 'What does this print?',
        code: 'first, *rest = [1, 2, 3, 4]\nprint(rest)',
        answer: '[2, 3, 4]',
        wrong: ['[2]', '(2, 3, 4)', 'SyntaxError'],
        hints: [
          'The * in unpacking collects "everything else".',
          'What container type does starred unpacking always produce?',
        ],
        why: 'first gets 1. *rest collects the remaining items into a list: [2, 3, 4].',
      },
    ],
  },
};
