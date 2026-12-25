# Project Memory viewer

## Connect to an enabled project

From the Project Memory repository, run `pnpm run memory viewer`. Keep the companion running. In Brain, open **Project Memory**, enter the temporary key printed in that terminal and select **Connect**. Choose an enabled project. The key stays in this tab. **Disconnect** ends the pairing. Knowledge remains available separately.

Pairing lets you browse what the companion exposes. It does not enroll another checkout or start recording. If the project is missing, check that it is enabled in Project Memory, then select **Refresh**.

## Recorded activity and Saved tasks

Brain shows **Recorded activity** from the paired companion. The graph and timeline count records, so one task can contribute several records. A chat can appear in **Saved tasks** in the Project Memory Mac app without an activity record in Brain. The worktree and task picker is not a list of all saved chats.

If a chat is missing, check **Saved tasks** in the Mac app and confirm the project and folder. The app reads **Saved access** from the saved tasks folder and **Last activity** from the activity folder. The timestamp tells you when a record was made. It cannot tell you whether a client is connected now. **Refresh** in Brain checks for new records without importing past chats.

<a id="inspect-private-lesson-evidence"></a>

## Inspect task reports

Start in **Activity**. With an opted-in project and a compatible companion, open **Task reports** to request a list of checkouts. Choose one even if only one appears. The first picker identifies the project. The checkout picker shows the folder name and a short checkout identifier. **Back to Activity** clears the report view. **Refresh** clears the selection and checks access again. An unavailable list tells you nothing about the number of reports.

After switching to Knowledge, hiding the browser tab or losing access, return to Activity and open **Task reports** again. Restoring access alone does not request the checkout list.

Brain shows metadata for reports associated with saved tasks from the last 30 days in the paired folder. An independent check can support or dispute the reported fix. The commit label shows whether that evidence applies to the same revision. Repeated categories are observations only. Withheld reports do not contribute visible examples.

For the private problem, fix and reported check, open **Lessons → Reports** in Project Memory on your Mac. Confirm the saved folder and checkout before comparing totals. If two checkouts share the same short identifier, Brain shows extra characters. A matching prefix alone cannot confirm the checkout.

**Lessons → For review** holds suggestions. **Lessons → Saved** holds lessons you kept privately and shows their independent checks when available. Brain cannot see or count either list. A quiet Activity screen, an empty report list or a withheld report tells you nothing about those lists. An independently verified report does not establish that you saved or shared a lesson.

## Browse the project

- Use **Graph** to explore recorded work across worktrees. Select **Timeline** to browse individual records.
- Open the project baseline to see approved guidance and any sections that need checking. A project can have activity without an approved baseline.
- Choose a worktree and task to inspect its records. Use **Correct** on a checkpoint to save a correction. **Forget** permanently removes the selected record and its search entry after confirmation. Use **Project overview** to return.

## Differences between companions

The current companion supplies the explorer and baseline. Older versions may offer a different set of controls. Use **Set up** only when the project picker offers a checkout. Additional review actions, **Outcomes** and **How it works** appear only when the paired companion supports them. An absent option does not indicate that an upgrade is required.
