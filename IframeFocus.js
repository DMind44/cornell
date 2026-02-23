const iframe = document.getElementById('minesweeper');

iframe.addEventListener('load', () => {
    try {
        const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

        // Hide all body children
        const allElements = iframeDoc.body.children;
        for (let i = 0; i < allElements.length; i++) {
            allElements[i].style.display = 'none';
        }

        // Display only the specific element (e.g., with ID 'targetDiv')
        const specificElement = iframeDoc.getElementById('board');
        if (specificElement) {
            specificElement.style.display = 'block'; // Or 'initial', 'flex', etc.
        }

    } catch (e) {
        console.error('Could not access iframe content due to cross-origin restrictions or other errors:', e);
    }
});
