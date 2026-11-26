# Manual testing checklist

Run `index.html` in a modern browser and verify:

- [ ] Six starter subjects appear on first launch.
- [ ] Pending subjects do not affect the overall percentage.
- [ ] Saving marks updates the subject grade and summary cards.
- [ ] Marks equal to the maximum are accepted.
- [ ] Negative marks are rejected.
- [ ] Obtained marks greater than maximum are rejected.
- [ ] A zero or negative maximum is rejected.
- [ ] Duplicate subject names are rejected (case-insensitive).
- [ ] A subject can be edited and removed.
- [ ] Reset restores the starter subject list.
- [ ] Refreshing the page retains saved subjects.
- [ ] Theme preference remains after refresh.
- [ ] The layout remains usable on a narrow mobile viewport.

These are manual checks; an automated test runner is not currently included.
