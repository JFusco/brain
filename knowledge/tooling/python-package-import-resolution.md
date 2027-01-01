---
title: "Check Python import resolution before introducing packages"
format: "playbook"
domain: "tooling"
aliases: ["Python import collision", "package shadows module", "module spec origin"]
evidence_date: "2027-01-01"
reviewed_at: "2027-01-01"
applicability: "Incremental package moves using CPython's standard filesystem finder. Source checked at tag v3.13.3. Verify the deployed interpreter and import paths."
provenance: "Python 3.13 import system reference and CPython v3.13.3 FileFinder source inspected 2027-01-01. The migration procedure is proposed."
status: "current"
versions: []
---

# Check Python import resolution before introducing packages

## When to use this

Use this when keeping a Python module's existing import path while moving new functionality into domain packages. Inventory importable names at each affected parent before creating directories.

## What to do

1. **Source observation:** CPython v3.13.3's [filesystem finder](https://github.com/python/cpython/blob/v3.13.3/Lib/importlib/_bootstrap_external.py#L1624-L1677) checks a same-named directory for a package initializer before testing regular module suffixes in that path entry. With the standard source loader, introducing `reports/__init__.py` beside `reports.py` can change what `import reports` resolves. The [Python import system reference](https://docs.python.org/3.13/reference/import.html) distinguishes regular and namespace packages and describes the module cache.
2. **Proposed:** choose a distinct parent package for new domains if old callers must continue resolving the same module. Keep initializers free of registrations, implicit re-exports and I/O unless the intended public interface requires them.
3. **Proposed:** compare the resolved module spec origin before and after the change in fresh interpreters launched like the deployed program. Verify both existing and new import paths. Check actual public entry points and expected side effects separately from finder-only inspection.

## Evidence and limits

The lookup order above is a source finding for the pinned CPython finder and one search-path entry. Search-path order, already loaded modules, namespace packages and custom import hooks can change the result. The proposal supplies no application import or migration result.
