"""Rebuild files.json, the list behind the "Download the whole project" button on the Handoff tab.
Run from the project folder after adding or removing files:  python3 tools/update-file-list.py"""
import json, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
found = []
for folder, dirs, names in os.walk(root):
    dirs[:] = sorted(d for d in dirs if not d.startswith('.'))
    for n in sorted(names):
        if not n.startswith('.') and n != 'files.json':
            found.append(os.path.relpath(os.path.join(folder, n), root).replace(os.sep, '/'))
found = sorted(found + ['files.json'])
json.dump(found, open(os.path.join(root, 'files.json'), 'w'), indent=0)
print(len(found), 'files listed')
