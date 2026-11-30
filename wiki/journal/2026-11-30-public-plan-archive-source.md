---
topics: [wiki-navigation]
issues: ['https://github.com/JFusco/brain/issues/464']
---

# Require a public plan archive source

A rejected nightly review found that an archived plan's `source` held the absolute path of a private plan file. The archive tool had copied the input path into `source` when `--source` was omitted.

Plan archives now refuse a `source` that contains a filesystem path (absolute, home-relative, drive-letter or `file:`), whether it comes from the command line, the file argument or a discovery manifest. A plan inside the repository defaults to its repository-relative path; a plan stored elsewhere needs `--source` with a public reference, such as the delivery issue. Plan audits can supply a `source` per entry. The focused regression fails when the guard is removed. Existing archives are unchanged.

[Delivery issue](https://github.com/JFusco/brain/issues/464)
