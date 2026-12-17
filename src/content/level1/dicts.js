export default {
  id: 'dicts',
  level: 1,
  title: 'Dictionaries & sets',
  icon: '🗝️',
  color: '#f472b6',
  landmark: 'octa',
  summary:
    'Dicts map unique, hashable keys to values. Sets store unique values with no order. Both give fast membership tests.',
  points: [
    "d[key] raises KeyError if the key is missing. d.get(key, default) doesn't.",
    'Dicts keep insertion order (guaranteed since Python 3.7).',
    'Keys and set items must be hashable, so lists cannot be used.',
    '{} is an empty dict. Use set() for an empty set.',
  ],
  example:
    'ages = {"Ada": 36, "Linus": 28}\nprint(ages.get("Bob", 0))     # 0\nfor name, age in ages.items():\n    print(name, age)\nprint({1, 2, 2, 3})           # {1, 2, 3}\nprint({1, 2} | {2, 3})        # {1, 2, 3}',
  challenge:
    "Count how often each letter appears in 'banana' with a dict. Try it with get() and then with an if statement.",
  tests: {
    practice: [
      {
        q: 'What does this print?',
        code: 'd = {"a": 1, "b": 2}\nprint(d["b"])',
        answer: '2',
        wrong: ['1', 'b', 'KeyError'],
        hints: [
          'Square brackets look up a key and return its value.',
          'The value stored under "b" is what gets printed.',
        ],
        why: 'd["b"] looks up the key "b" and returns the value 2.',
      },
      {
        q: 'What does this print?',
        code: 'print(len({1, 2, 2, 3}))',
        answer: '3',
        wrong: ['4', '2', 'Error'],
        hints: ['What property do all items in a set share?', 'A set keeps only one copy of each value.'],
        why: 'The duplicate 2 is dropped, leaving {1, 2, 3}, which has 3 items.',
      },
      {
        q: 'Which expression creates an empty set?',
        answer: 'set()',
        wrong: ['{}', '[]', '()'],
        hints: [
          'One of these creates a different kind of empty container.',
          'Empty braces are reserved for the other brace-based type.',
        ],
        why: '{} creates an empty dict, so an empty set needs the set() constructor.',
      },
      {
        q: 'What does this print?',
        code: 'd = {"a": 1}\nprint(d.get("b"))',
        answer: 'None',
        wrong: ['0', 'KeyError', 'b'],
        hints: [
          "Compare d['b'] with d.get('b'). Only one of them raises an error when the key is missing.",
          'What does get() return when you give it no default?',
        ],
        why: 'get() returns None for a missing key unless you pass a default, e.g. d.get("b", 0).',
      },
    ],
    challenge: [
      {
        q: 'What does this print?',
        code: 'd = {"a": 1}\nd["b"] = 2\nprint(list(d.keys()))',
        answer: "['a', 'b']",
        wrong: ["['b', 'a']", '[1, 2]', "['a']"],
        hints: [
          'Assigning to a new key adds an entry.',
          'Dicts remember the order in which keys were inserted.',
        ],
        why: 'Assigning to a new key adds it at the end, and keys() follows insertion order.',
      },
      {
        q: 'What does this print?',
        code: 'print({1, 2, 3} & {2, 3, 4})',
        answer: '{2, 3}',
        wrong: ['{1, 2, 3, 4}', '{1, 4}', '{2, 3, 4}'],
        hints: ['& between sets is intersection.', 'Keep only the items that appear in both sets.'],
        why: 'Intersection keeps items present in both sets: 2 and 3.',
      },
      {
        q: 'What happens when this runs?',
        code: 'd = {}\nd[[1, 2]] = "x"',
        answer: 'TypeError',
        wrong: ['KeyError', 'ValueError', "Nothing. d becomes {[1, 2]: 'x'}"],
        hints: [
          'Dict keys must be hashable.',
          "Lists are mutable, so they can't be hashed. Which exception does Python raise for 'unhashable type'?",
        ],
        why: "Lists are unhashable, so using one as a key raises TypeError: unhashable type: 'list'. Convert it to a tuple first.",
      },
      {
        q: 'What happens when this runs?',
        code: 'd = {"a": 1, "b": 2}\nfor k in d:\n    d[k + "x"] = 0',
        answer: 'RuntimeError',
        wrong: ['KeyError', 'd ends up with 4 keys', 'It loops forever'],
        hints: [
          'What happens if you resize a container while a loop is walking through it?',
          'Python detects this and stops. Is that a lookup problem or a runtime problem?',
        ],
        why: 'Adding keys while iterating raises RuntimeError: dictionary changed size during iteration. Iterate over list(d) if you need to modify d.',
      },
      {
        q: 'What does this print?',
        code: 'print(len({1, 1.0, True}))',
        answer: '1',
        wrong: ['2', '3', 'Error'],
        hints: [
          'Sets decide duplicates using hash and equality.',
          'Evaluate 1 == 1.0 and 1 == True. What do they give?',
        ],
        why: '1, 1.0 and True are equal and have the same hash, so a set treats them as one element.',
      },
    ],
  },
};
