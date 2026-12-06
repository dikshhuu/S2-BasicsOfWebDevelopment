
// S10: Contact Form and Submission History

const storageKey = 's10-contact-submissions';

const form = document.querySelector('#entry-form');
const tableRows = document.querySelector('#table-rows');

// Load saved submissions
function loadSubmissions() {
    return JSON.parse(localStorage.getItem(storageKey) || '[]');
}

// =================================
// CONTACT FORM PAGE
// =================================

if (form) {

    const formStatus = document.querySelector('#form-status');

    // Clear status when the user starts editing
    form.addEventListener('input', function () {
        formStatus.textContent = '';
    });

    form.addEventListener('submit', function (event) {

        event.preventDefault();

        // Collect form data, including hidden source
        const formData = new FormData(form);
        const rowData = Object.fromEntries(formData);

        // Add UTC timestamp
        rowData.submittedAt = new Date().toISOString();

        try {

            // Load existing submissions
            const submissions = loadSubmissions();

            // Add new submission
            submissions.push(rowData);

            // Save submissions
            localStorage.setItem(
                storageKey,
                JSON.stringify(submissions)
            );

        } catch (error) {

            formStatus.textContent =
                'Your message could not be saved in this browser!';

            return;
        }

        // Reset form
        form.reset();

        // Show thank-you message
        formStatus.textContent =
            'Thank you for your message!';

    });
}

// =================================
// CONTACTS PAGE
// =================================

if (tableRows) {

    const columns = tableRows.closest('table')
        .querySelectorAll('thead th[data-field]');

    const clearButton = document.querySelector('#clear-table');
    const tableStatus = document.querySelector('#table-status');

    // Display saved submissions
    function displaySubmissions() {

        tableRows.replaceChildren();

        try {

            const submissions = loadSubmissions();

            submissions.forEach(function (data) {

                const row = document.createElement('tr');

                columns.forEach(function (column) {

                    const fieldName = column.dataset.field;

                    const cell = document.createElement('td');

                    cell.textContent = data[fieldName] || '';

                    row.appendChild(cell);

                });

                tableRows.appendChild(row);

            });

            if (submissions.length === 0) {
                tableStatus.textContent = 'No submissions yet.';
            } else {
                tableStatus.textContent =
                    submissions.length + ' submission(s) saved.';
            }

        } catch (error) {

            tableStatus.textContent =
                'The saved submissions could not be loaded.';

        }
    }

    // Display entries when page loads
    displaySubmissions();

    // Clear saved submissions
    clearButton.addEventListener('click', function () {

        try {

            localStorage.removeItem(storageKey);

            tableRows.replaceChildren();

            tableStatus.textContent =
                'All submissions cleared.';

        } catch (error) {

            tableStatus.textContent =
                'The saved submissions could not be cleared.';

        }

    });

}
