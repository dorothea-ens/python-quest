export default {
  id: 'json',
  level: 1,
  title: 'Nested data & JSON',
  icon: '🧾',
  color: '#2dd4bf',
  landmark: 'nest',
  summary:
    'Real data is rarely flat. Dicts and lists nest inside each other, and JSON is the text format that stores exactly that shape. The json module converts between JSON text and Python objects.',
  points: [
    'Read nested data one step at a time: data["user"]["langs"][0] goes dict, then dict, then list.',
    'json.loads(text) turns JSON text into Python objects. json.dumps(obj) turns objects back into text.',
    'JSON true, false and null become True, False and None in Python, and back again.',
    'JSON object keys are always strings. Use .get() when a key might be missing.',
  ],
  example: `import json

raw = '{"user": {"name": "Ada", "langs": ["py", "c"]}}'
data = json.loads(raw)
print(data["user"]["name"])       # Ada
print(data["user"]["langs"][1])   # c
print(json.dumps(data["user"]))   # back to JSON text`,
  challenge:
    'Write a function that takes the parsed data above and returns the user\'s email, or "unknown" when there is no email key. Then test it on a user that has one.',
  tests: {
    practice: [
      {
        q: 'What does this print?',
        code: `data = {"user": {"name": "Ada"}}
print(data["user"]["name"])`,
        answer: 'Ada',
        wrong: ['user', "{'name': 'Ada'}", 'KeyError'],
        hints: [
          'Read the lookups from left to right, one at a time.',
          'The first lookup returns a dict. The second lookup is applied to that dict.',
        ],
        why: 'data["user"] is the inner dict {"name": "Ada"}. Looking up "name" in that dict gives "Ada".',
      },
      {
        q: 'What does this print?',
        code: `import json
print(type(json.loads('{"a": 1}')))`,
        answer: "<class 'dict'>",
        wrong: ["<class 'str'>", "<class 'list'>", "<class 'json'>"],
        hints: [
          'json.loads reads JSON text and builds a Python object.',
          'A JSON object (curly braces) maps to which Python container?',
        ],
        why: 'A JSON object becomes a Python dict. A JSON array becomes a list.',
      },
      {
        q: 'What does this print?',
        code: `d = {"items": [10, 20, 30]}
print(d["items"][1])`,
        answer: '20',
        wrong: ['10', '30', '[10, 20, 30]'],
        hints: [
          'The first lookup gives a list. What does [1] do to a list?',
          'Index 1 is the second item, because counting starts at 0.',
        ],
        why: 'd["items"] is the list [10, 20, 30], and index 1 of that list is 20.',
      },
      {
        q: 'What does this print?',
        code: `import json
print(json.loads("null"))`,
        answer: 'None',
        wrong: ['null', "'null'", '0'],
        hints: [
          'JSON has its own spellings for true, false and empty. Python maps them to its own values.',
          'Which Python value means "nothing"?',
        ],
        why: 'JSON null becomes Python None. In the same way, true and false become True and False.',
      },
    ],
    challenge: [
      {
        q: 'What does this print?',
        code: `import json
print(json.dumps({"ok": True, "n": None}))`,
        answer: '{"ok": true, "n": null}',
        wrong: ['{"ok": True, "n": None}', "{'ok': true, 'n': null}", "{'ok': True, 'n': None}"],
        hints: [
          'dumps produces JSON text, not a Python repr.',
          'JSON writes booleans and null in lowercase, and keys use double quotes.',
        ],
        why: 'json.dumps writes valid JSON: lowercase true and null, with double-quoted keys. Printing the dict directly would show the Python form instead.',
      },
      {
        q: 'What does this print?',
        code: `data = {"user": {"name": "Ada"}}
print(data["user"].get("email", "none"))`,
        answer: 'none',
        wrong: ['None', 'email', 'KeyError'],
        hints: [
          'Which object is get() called on?',
          'The second argument of get() is what you get back when the key is missing.',
        ],
        why: 'data["user"] is the inner dict. It has no "email" key, so get() returns the default "none" instead of raising an error.',
      },
      {
        q: 'What happens when this runs?',
        code: `data = {"user": {}}
print(data["user"]["name"])`,
        answer: 'KeyError',
        wrong: ['It prints None', 'It prints an empty string', 'IndexError'],
        hints: [
          'Square brackets on a dict behave differently from get() when the key is missing.',
          'The inner dict is empty. Which exception covers a missing dict key?',
        ],
        why: 'Square-bracket lookup on a missing key raises KeyError. Use .get("name") when the key may be absent.',
      },
      {
        q: 'What does this print?',
        code: `import json
print(json.dumps({1: "a"}))`,
        answer: '{"1": "a"}',
        wrong: ['{1: "a"}', 'TypeError', '{"a": 1}'],
        hints: [
          'JSON objects allow only one type of key.',
          'dumps converts other key types into that type.',
        ],
        why: 'JSON keys must be strings, so dumps turns the int key 1 into "1". Loading it back gives the string key "1", not the int 1.',
      },
      {
        q: 'What does this print?',
        code: `import json
d = json.loads('[1, 2, {"a": [3, 4]}]')
print(d[2]["a"][0])`,
        answer: '3',
        wrong: ['4', '[3, 4]', 'KeyError'],
        hints: [
          'Work from the outside in. What is d[2]?',
          'd[2] is a dict. Then "a" gives a list, and [0] picks its first item.',
        ],
        why: 'd is a list. d[2] is the dict {"a": [3, 4]}, d[2]["a"] is [3, 4], and its first item is 3.',
      },
    ],
  },
};
