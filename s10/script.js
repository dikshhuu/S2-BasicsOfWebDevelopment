
// S10: Contact form and submission history

const storageKey = 's10-contact-submissions';

const form = document.querySelector('#entry-form');
const tableRows = document.querySelector('#table-rows');

// Load saved submissions
function loadSubmissions() {
    return JSON.parse(localStorage.getItem(storageKey) ?? '[]');
}


// FORM PAGE
if (form) {

    const formStatus = document.querySelector('#form-status');

    // Hide the thank-you message when the user starts typing again
    form.addEventListener('input', () => {
        formStatus.textContent = '';
    });

    // Save a valid form submission
    form.addEventListener('submit', (event) => {

        event.preventDefault();

        // Collect form data
        const rowData = Object.fromEntries(new FormData(form));

        // Add UTC timestamp
        rowData.submittedAt = new Date().toISOString();

        try {

            // Load existing entries
            const submissions = loadSubmissions();

            // Add the new entry
            submissions.push(rowData);

            // Save entries in Local Storage
            localStorage.setItem(
                storageKey,
                JSON.stringify(submissions)
            );

        } catch {

            formStatus.textContent =
                'Your message could not be saved in this browser!';

            return;
        }

        // Reset the form
        form.reset();

        // Show thank-you message
        formStatus.textContent =
            'Thank you for your message!';

    });
}


// SUBMISSIONS PAGE
if (tableRows) {

    const columns = tableRows.closest('table')
        .querySelectorAll('thead th[data-field]');

    const clearButton = document.querySelector('#clear-table');
    const tableStatus = document.querySelector('#table-status');

    // Display saved entries
    function displaySubmissions() {

        tableRows.replaceChildren();

        try {

            const submissions = loadSubmissions();

            for (const submission of submissions) {

                const row = tableRows.insertRow();

                for (const column of columns) {

                    const cell = row.insertCell();

                    // Match table column with saved data
                    cell.textContent =
                        submission[column.dataset.field] ?? '';

                }
            }

            if (submissions.length === 0) {
                tableStatus.textContent = 'No submissions yet.';
            } else {
                tableStatus.textContent = '';
            }

        } catch {

            tableStatus.textContent =
                'The saved submissions could not be loaded.';

        }
    }

    // Load entries when the page opens
    displaySubmissions();

    // Clear saved entries
    clearButton.addEventListener('click', () => {

        try {

            localStorage.removeItem(storageKey);

            // Empty the table
            tableRows.replaceChildren();

            tableStatus.textContent = 'All submissions cleared.';

        } catch {

            tableStatus.textContent =
                'The saved submissions could not be cleared.';

        }

    });

}
