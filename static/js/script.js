document.addEventListener('DOMContentLoaded', function() {
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const imagePreview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    const uploadBtn = document.getElementById('uploadBtn');
    const clearBtn = document.getElementById('clearBtn');
    const loading = document.getElementById('loading');
    const resultsSection = document.getElementById('resultsSection');
    const predictions = document.getElementById('predictions');
    const errorDiv = document.getElementById('error');

    let selectedFile = null;

    dropZone.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', handleFileSelect);

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drag-over');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('drag-over');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            fileInput.files = files;
            handleFileSelect();
        }
    });

    uploadBtn.addEventListener('click', analyzeImage);
    clearBtn.addEventListener('click', clearSelection);

    function handleFileSelect() {
        selectedFile = fileInput.files[0];
        if (!selectedFile) return;

        if (!selectedFile.type.startsWith('image/')) {
            showError('Please select a valid image file');
            return;
        }

        const reader = new FileReader();
        reader.onload = function(e) {
            previewImg.src = e.target.result;
            imagePreview.style.display = 'block';
            uploadBtn.style.display = 'inline-block';
            clearBtn.style.display = 'inline-block';
            dropZone.style.display = 'none';
            hideError();
        };
        reader.readAsDataURL(selectedFile);
    }

    function analyzeImage() {
        if (!selectedFile) return;

        loading.style.display = 'block';
        resultsSection.style.display = 'none';
        hideError();

        const formData = new FormData();
        formData.append('image', selectedFile);

        fetch('/predict', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            loading.style.display = 'none';

            if (data.error) {
                showError('Error: ' + data.error);
            } else {
                displayResults(data.predictions);
            }
        })
        .catch(error => {
            loading.style.display = 'none';
            showError('Network error: ' + error.message);
        });
    }

    function displayResults(predictionsList) {
        predictions.innerHTML = '';

        predictionsList.forEach((pred, index) => {
            const item = document.createElement('div');
            item.className = 'prediction-item';

            const confidence = pred.confidence;
            const label = pred.class.replace(/_/g, ' ');

            item.innerHTML = `
                <div class="prediction-label">${(index + 1)}. ${label}</div>
                <div class="prediction-confidence">
                    <div class="confidence-bar">
                        <div class="confidence-fill" style="width: ${confidence}%; animation-delay: ${index * 0.1}s;"></div>
                    </div>
                    <div class="confidence-text">${confidence.toFixed(1)}%</div>
                </div>
            `;

            predictions.appendChild(item);
        });

        resultsSection.style.display = 'block';
    }

    function clearSelection() {
        selectedFile = null;
        fileInput.value = '';
        imagePreview.style.display = 'none';
        uploadBtn.style.display = 'none';
        clearBtn.style.display = 'none';
        dropZone.style.display = 'block';
        resultsSection.style.display = 'none';
        hideError();
    }

    function showError(message) {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
    }

    function hideError() {
        errorDiv.style.display = 'none';
    }
});