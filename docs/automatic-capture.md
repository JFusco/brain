# Automatic lesson delivery

A signed shadow request saves a private validation receipt. An explicit
live grant allows a producer to send a lesson to the private capture queue.
Neither mode publishes a note. Manual capture and its receipts remain
available independently.

## Permission

The default is off. For each authorized project and producer, use a distinct
Ed25519 signing key held by the producer, a fresh random lowercase UUID v4
as the grant ID, and an explicit destination and mode. A lesson draft,
receipt, private save or approval to read Brain grants no delivery access.

The local operator controls `.state/automatic-capture/grants.json` in the
destination checkout. Both directories must be owner-only (0700). Use a
regular owner-only file (0600) with no other links. The root object has
exactly these fields.

| Field | Required value |
| --- | --- |
| `version` | Number `1` |
| `enabled` | Boolean `true` while automatic delivery is enabled |
| `destinationSha256` | SHA-256 of the UTF-8 real path of the destination checkout |
| `grants` | Object keyed by distinct grant IDs. Each value has only `producer`, `mode`, `publicKey`. |

The producer is `harper`. The mode is `shadow` or
`live`. Encode the public key as unpadded base64url of its SPKI DER bytes.
A key can belong to only one grant. Brain never needs the private key.
Keep grants out of source control and separate from the local scanner
settings copied to nightly worktrees. The producer must bind its key to
the approved project and recheck source eligibility before transmission.
Brain verifies the signature. It cannot verify the source event itself.

Before upgrading, remove grants for retired producers. One unsupported
entry disables the entire grant file, including Harper submissions,
receipt queries and scheduled review. Keep each existing Harper grant ID
and public key unchanged so its pending submissions stay eligible.

Set `enabled` to false to pause all grants, or remove one entry to revoke
that sender. Revocation blocks new submissions and receipt queries. It
preserves the private audit history and cannot retract published material.
Use an atomic file replacement under the same mutation lock as intake when
changing grants. Use fresh IDs and keys for a new enrollment. Never promote
shadow receipts into the live inbox.

Version 1 signatures have no independent expiry. A recorded request remains
valid while its original grant is active. A pause suspends that authority.
Removing an enrollment and permanently retiring its key and ID ends it.
Restoring the exact old grant would also restore its signed requests. Rotate
grants at the end of each approved window and never reuse a retired grant.

## Wire format

Automated producers use a [pinned receiver](receiver-installation.md).
For local tests, use `node scripts/brain.mjs capture submit --stdin` to deliver and
`node scripts/brain.mjs capture status --stdin` to reconcile. Supply the
envelope on standard input only. Use compact UTF-8 `JSON.stringify` with
keys in the order shown below and no trailing newline. Maximum envelope
size is 2,560 bytes. Use lowercase hexadecimal SHA-256 digests throughout.

The `lesson` object must match [candidate validation](office-interfaces.md#validate-a-lesson-candidate).
Its producer must match the grant. Compute `lessonSha256` over the compact
encoding of the lesson. Generate a fresh random lowercase UUID v4 for
`requestId` once per intent. The caller signs the following object with
Ed25519. Set `command` to `submit` or `status` for the corresponding command.

```js
const message = JSON.stringify({
  purpose: 'brain-automatic-capture',
  version: 1,
  command,
  producer,
  grantId,
  requestId,
  mode,
  lessonSha256,
  destinationSha256,
});
const signature = sign(null, Buffer.from(message), privateKey).toString('base64url');
const envelope = { version: 1, producer, grantId, signature, requestId, mode };
const input = JSON.stringify(command === 'submit'
  ? { ...envelope, lesson }
  : { ...envelope, lessonSha256 });
```

The [synthetic sender](../tests/automatic-sender.mjs) uses Node's
`node:crypto` API. Each command requires its own signature. Never send
signed requests to the manual capture command. Keep signatures, grant
identifiers, request IDs and evidence out of public logs and notes.

## Receipts and recovery

A successful response has `version: 1`, `requestId`, `mode`, `lessonSha256`
and `status`. Match the request ID, mode and digest before applying it.
No response contains a candidate body, source details, aliases or review
rationale. A nonzero exit or missing response leaves the outcome uncertain.
An invalid envelope or failed authorization returns a generic refusal.

| Status | Meaning |
| --- | --- |
| `absent` | No matching receipt at read time. Only a status query can return this. |
| `shadow` | A private validation receipt exists. There is no candidate. |
| `pending` or `quarantined` | A live candidate has the indicated privacy status and no disposition. |
| `accepted`, `rejected` or `superseded` | The current recorded disposition of a live candidate. |

After an interrupted dispatch, read back the same intent. An absent receipt
cannot prove the original process never dispatched. Never automatically
resend an uncertain write. Identical requests replay their current status.
Changing the grant, mode, key, producer, lesson or domain under an existing
request ID fails. Automatic receipts stay separate from manual aliases.

Live admission pauses at twelve eligible automatic candidates. An alias
of an eligible item consumes no additional slot. A corresponding
manual capture keeps manual priority in either arrival order. Existing
[review and publication rules](../README.md#curation-and-publication)
apply to every candidate. A validated signature gives no permission to
treat a proposal as verified guidance.

## Capacity and rollback

Each grant can record 256 intents. The whole private index can hold 4,096
automatic receipts across all grants. Both limits include shadow and live
submissions, duplicate aliases, resolved lessons and retired grants. The
receiver refuses new intents before scanning when either limit is reached.
Existing authorized status queries and exact replays still work. No limit
prunes history or changes ordinary manual captures.

Monitor aggregate counts privately and alert before a limit is reached.
Pause new sends, reconcile outstanding work and rotate a full grant under
a fresh authorization. Rotation never frees global capacity. At the global
limit, leave automatic delivery paused pending a reviewed capacity change
or history-preserving migration. Never erase receipts to resume delivery.
For rollback, stop senders and pause grants before reverting code. Retain
the private index for recovery.

## Scheduled review

The existing Office dispatch owns this work. Once reference refresh, stale
note review and relationship review finish, the scheduled agent uses the
active run ID in the primary checkout. As with other nightly gates, the
trusted local agent reports the trigger. A scheduled claim records that
assertion and provides no independent proof of dispatcher identity. Never
claim a scheduled run for a manual invocation.

```sh
node scripts/nightly.mjs captures --run-id <id>
node scripts/nightly.mjs captures --run-id <id> --candidate <selected-id>
```

The first command returns private queue totals and selected metadata.
Each scheduled date has at most twelve slots. Up to four go to eligible
automatic items, rotating domains. Manual work fills the
remaining slots. A retry keeps that date's original selection. A revoked,
changed, resolved, quarantined or stale-policy record cannot be read.
Handle older policies with the existing privacy rescan. Keep all capture
IDs and content out of logs, review requests, public commits and PRs.
Manual review and manual reruns use the ordinary inbox commands. Those
commands exclude automatic submissions from listing and display.

If the scheduled agent reads any automatic items, the author supplies a
separate owner-only file (0600) with a JSON array. Pass its path as
`--automatic-captures <private-file>` to knowledge `nightly.mjs prepare`.
Keep this file private. The independent content reviewer sees only the
public change. Account for **each** automatic read exactly once.

- Use `{"id":"<id>","action":"used"}` when the publication accounts for
  the item, including overlap with existing guidance and supported
  exclusions under the [coverage rules](../README.md#curation-and-publication).
- For an item outside the publication use
  `{"id":"<id>","action":"excluded","reason":"withheld"}`. Choose the
  actual reason from `withheld`, `incomplete`, `unrelated`, `rejected` or
  `superseded`. Keep the specific justification in private coverage records.
  An exclusion here leaves disposition unchanged.

Every read must precede the review. Preparation, the push gate, guarded
merge and acceptance recheck permissions, policy and pending bytes for used
items in the primary checkout. If permission lapses, remove affected
material and repeat review before preparing a narrower change. Only items
used in that knowledge PR's approval and guarded merge qualify for
acceptance after successful verification and completion for its exact head
and merge commit. Later reads cannot qualify. Use the usual publication
mappings. Keep unresolved items pending. For a fully reviewed rejection
or replacement, record its disposition during the active scheduled review.

For an interrupted guarded merge, preserve the original claim. Reconcile
and complete that same run with the original merge evidence and fresh
final verification. A completed merge needs no new prepublication
approval. An open or uncertain automatic merge prevents clearing the
claim with `failed` or omitting the PR during completion. A confirmed
closure without merging allows failure recovery. If permission lapses
after merge, leave the item pending and retain its publication receipt.

## Private queue limits

The private `queue` report gives total automatic pending, eligible and
withheld counts. `oldestDays` measures whole days since the oldest eligible
pending item was created. `paused` blocks new admissions at seven days or
when `full` reaches twelve eligible items. Revoked grants, missing request
bindings and stale privacy policies withhold items from selection and
exclude them from both thresholds. Receipts remain subject to the
[separate storage limits](#capacity-and-rollback).

Scheduled review continues to drain eligible items. A temporary suspension
can end under the original authorization. A fresh authorized submission
of identical content may restore a withheld item under a new receipt if
capacity permits. Preserve the original receipt. Never restore a retired
grant, invent a missing mapping or replay an uncertain write. If restored
permissions put the queue above capacity, new admissions pause while
eligible items drain. Manual capture remains available. No limit deletes
items or changes dispositions.

Use `inbox rescan` for older policies. A record without current permission
stays withheld and contributes to the rescan's `withheld` count. Quarantined
records stay unread, including during manual display and disposition.
Earlier commands could read a quarantined file before refusing display
or recording a rejection. Both operations now refuse before body access.

On a privacy incident disable enrollment immediately, preserve receipts and
reconcile in-flight work. A pause or grant removal also withholds pending
items from scheduled review and blocks affected publication approvals.
Reconcile prior publications through the existing correction process.
