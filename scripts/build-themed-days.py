#!/usr/bin/env python3
"""Builds lib/themedDays.ts from the app repo's themed Striddle files.

WHY a generated file (2026-12-15): the themed pages under /daily-brain-games/<theme>
must show the same questions the app plays, and those live in the app repo
(docs/game-banks/themes.md, themed.md, bonus-round.md). Vercel cannot see the app
repo, so the data is generated here and committed. Re-run after the app's themed
files change:  python3 scripts/build-themed-days.py
"""
import json, os, re, sys

APP = os.path.expanduser(sys.argv[1] if len(sys.argv) > 1 else '~/Desktop/stridemindcc/docs/game-banks')
OUT = os.path.join(os.path.dirname(__file__), '..', 'lib', 'themedDays.ts')

KIND = {
    'riddles': 'A riddle', 'listen-and-count': 'Listen and count', 'lists': 'A list',
    'prices': 'A money question', 'odd-one-out': 'Odd one out', 'picture-it': 'Picture it',
    'which-is-more': 'Which is more', 'opposites': 'Opposites', 'pairs': 'Pairs',
    'how-many-letters': 'How many letters', 'who-did-what': 'Who did what',
    'which-came-first': 'Which came first', 'doubling': 'Doubling', 'which-way': 'Which way',
    'rhymes': 'Rhymes', 'clock': 'The clock', 'weekdays': 'The weekdays',
}
WORDS = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split()

# WHY overrides: the web follows "no two questions on one day share an answer".
# The app's breakfast list question (td01c) asks what came after the honey, which
# is cereal, the riddle's answer too; the web asks after the jam, as the
# /daily-brain-games sample always has. Remove an entry once the app's own file is fixed.
OVERRIDES = {
    'td01c': {'q': "June's breakfast table had toast, jam, honey, cereal and orange juice. What came just after the jam?", 'a': 'honey'},
}

TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()

def num(n):
    n = int(n)
    if 0 <= n < len(WORDS):
        return WORDS[n]
    if n < 100:
        t, u = divmod(n, 10)
        return TENS[t - 2] + ('' if u == 0 else '-' + WORDS[u])
    return str(n)

def cap(s):
    return s[:1].upper() + s[1:]

def answer_text(kind, q, a, explain):
    if kind in ('listen-and-count',):
        t = f'{cap(num(a))} times.'
    elif kind == 'how-many-letters':
        t = f'{cap(num(a))} letters.'
    elif kind == 'prices' and re.match(r'^\d+$', a):
        unit = 'cents' if 'cents' in q.lower() else 'dollars'
        n = int(a)
        t = f'{cap(num(n))} {unit if n != 1 else unit[:-1]}.'
    elif re.match(r'^\d+$', a):
        t = f'{cap(num(a))}.'
    elif kind == 'which-is-more':
        # WHY the whole option, not the bank's one-word answer ("Small.", "Hour."):
        # the bank's answer is what the phone listens for; a reader needs the
        # option it picks, as the question worded it.
        options = re.split(r',? or ', q.split('. Which')[0])
        hit = [o for o in options if a.lower() in o.lower()]
        t = f'{cap(hit[0].strip())}.' if len(hit) == 1 else f'{cap(a)}.'
    else:
        t = f'{cap(a)}.'
    if explain:
        t += ' ' + explain
    return t

def fields(line):
    f = [x.strip() for x in line[2:].split('|')]
    extra = {}
    for x in f[5:]:
        if ':' in x:
            k, v = x.split(':', 1)
            extra[k.strip()] = v.strip()
    return f, extra

qs = {}
for line in open(os.path.join(APP, 'themed.md')):
    if line.startswith('- td'):
        f, extra = fields(line)
        qs[f[0]] = {'id': f[0], 'q': f[3], 'a': f[4], 'type': extra.get('type', ''), 'explain': extra.get('explain', '')}

topics = {}
for line in open(os.path.join(APP, 'bonus-round.md')):
    if line.startswith('- topic-'):
        f = [x.strip() for x in line[2:].split('|')]
        words = [w.split('/')[0].strip() for w in f[4].split(',')]
        # Names of places and languages need capitals; the lists are lower case
        # because the phone's hearing is matched in lower case.
        if f[0] in ('topic-countries', 'topic-subjects'):
            words = [' '.join(x.capitalize() if x not in ('and', 'of') else x for x in w.split()) if f[0] == 'topic-countries' or w in ('english', 'french', 'spanish', 'german') else w for w in words]
        words = ['PE' if w == 'pe' else w for w in words]
        topics[f[0][len('topic-'):]] = {'prompt': f[2], 'label': f[3], 'examples': words[:8], 'target': int(f[5])}

days = []
for line in open(os.path.join(APP, 'themes.md')):
    if not line.startswith('- theme-'):
        continue
    f = [x.strip() for x in line[2:].split('|')]
    key, label = f[0][len('theme-'):], f[3]
    questions = []
    for qid in [i.strip() for i in f[4].split(',')]:
        q = dict(qs[qid])
        q.update(OVERRIDES.get(qid, {}))
        questions.append({'kind': KIND.get(q['type'], cap(q['type'].replace('-', ' '))), 'prompt': q['q'], 'answer': answer_text(q['type'], q['q'], q['a'], q['explain'])})
    t = topics[f[5]]
    questions.append({
        'kind': 'Name as many',
        'prompt': t['prompt'],
        'answer': f"Anything that fits counts, for example {', '.join(t['examples'][:-1])} and {t['examples'][-1]}. In the app, the phone counts the different ones it hears, and {num(t['target'])} or more gets the point.",
    })
    days.append({'slug': key, 'label': label, 'questions': questions})

ts = '// GENERATED by scripts/build-themed-days.py from the app repo. Do not edit by hand.\n'
ts += 'export type ThemedQuestion = { kind: string; prompt: string; answer: string };\n'
ts += 'export type ThemedDay = { slug: string; label: string; questions: ThemedQuestion[] };\n\n'
ts += 'export const THEMED_DAYS: ThemedDay[] = ' + json.dumps(days, indent=2, ensure_ascii=False) + ';\n'
open(OUT, 'w').write(ts)
print(len(days), 'days written to', os.path.normpath(OUT))
