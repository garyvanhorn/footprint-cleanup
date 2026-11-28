#!/bin/sh
# Fails if tracked files look like they contain real personal data.
# Allowed emails: example.com/net/org and *.example domains.
cd "$(dirname "$0")/.." || exit 1
files=$(git ls-files 2>/dev/null || find . -type f -not -path './.git/*')
[ -z "$files" ] && files=$(find . -type f -not -path './.git/*')
fail=0

emails=$(grep -EhoI '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}' $files 2>/dev/null \
  | grep -Ev '@(example\.(com|net|org)|[A-Za-z0-9.-]+\.example)$' \
  | grep -Ev '^noreply@anthropic\.com$' | sort -u)
if [ -n "$emails" ]; then echo "Email addresses outside example domains:"; echo "$emails"; fail=1; fi

ssn=$(grep -EnI '\b[0-9]{3}-[0-9]{2}-[0-9]{4}\b' $files 2>/dev/null)
if [ -n "$ssn" ]; then echo "SSN-like numbers:"; echo "$ssn"; fail=1; fi

phones=$(grep -EnI '\(?\b[2-9][0-9]{2}\)?[-. ][0-9]{3}[-. ][0-9]{4}\b' $files 2>/dev/null | grep -Ev '555[-. ]01[0-9]{2}')
if [ -n "$phones" ]; then echo "Phone-like numbers (use 555-01xx for examples):"; echo "$phones"; fail=1; fi

cards=$(grep -EnI '\b[0-9]{4}[ -]?[0-9]{4}[ -]?[0-9]{4}[ -]?[0-9]{4}\b' $files 2>/dev/null)
if [ -n "$cards" ]; then echo "Card-like numbers:"; echo "$cards"; fail=1; fi

[ "$fail" -eq 0 ] && echo "privacy scan: clean"
exit $fail
