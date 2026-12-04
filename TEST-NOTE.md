# EdBytes FSD-02 — Test note

## What I changed
- Connected the task form to add trimmed, nonblank task text.
- Added a Delete button to every task.
- Kept and used the supplied `save()` helper to store the task array in `localStorage` after adding or deleting.
- Loaded saved tasks when the page starts and rendered them safely with `textContent`.
- Added a responsive layout and status messages.

## Tests performed / to verify in the browser
1. Ordinary case: Add `Finish Java practice`. Expected: the task appears, the count updates, and the task remains after refreshing the page.
2. Boundary case: Submit an empty field or spaces only. Expected: no task is added and a validation message appears.
3. Delete case: Delete the sample task. Expected: it disappears and stays deleted after refreshing.

## One thing I learned
`localStorage` lets a small browser app remember data between page visits. The app must save after each change and load the saved data when it starts.

All test entries are fictional practice data. The app stores data locally in the browser and does not send it to a server.
