# ChildCounter

Sets how many children are being enrolled, 1 to 6.

- A bordered row (`radius-lg`): the question on one side, a − / count / + group on the other. Buttons are 44px circles with `water` signs; the count is 22px bold.
- Adding a child adds a ChildForm; removing one drops the last form.
- Props: `label`, `value`, `min` (1), `max` (6), `onChange`. Built on shadcn Button.
