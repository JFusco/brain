---
topics: [wiki-navigation]
issues: ['https://github.com/JFusco/brain/issues/464']
---

# Require a public plan archive source

A rejected nightly review found that an archived plan's `source` held the absolute path of a private plan file. The archive tool had copied the input path into `source` when `--source` was omitted.

Plan archives now refuse a `source` that contains a filesystem path (absolute, home-relative, parent-relative, drive-letter, UNC or `file:`, including inside quotes, backticks or brackets) or a path the repository ignores as private storage, such as `.state/`. This applies whether the source comes from the command line, the file argument or a discovery manifest. An unignored plan inside the repository defaults to its repository-relative path; a plan in ignored storage or outside the repository needs `--source` with a public reference, such as the delivery issue. Plan audits can supply a `source` per entry. The focused regression fails when the guard is removed. Existing archives are unchanged.

[Delivery issue](https://github.com/JFusco/brain/issues/464)
