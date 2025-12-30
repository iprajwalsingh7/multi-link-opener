
document.getElementById('openAll').addEventListener('click', function() {
    const urlsTextArea = document.getElementById('urls');
    const urls = urlsTextArea.value.split('\n').filter(url => url.trim() !== '');

    if (urls.length === 0) {
        alert('Please enter at least one URL.');
        return;
    }

    urls.forEach(url => {
        window.open(url.trim(), '_blank');
    });
});