# Image Recognition System

A web application for real-time image classification using a pretrained deep learning model.

## Features

✅ Drag-and-drop image upload
✅ Real-time object recognition
✅ Top-3 predictions with confidence scores
✅ Responsive, modern UI
✅ Fast inference (~100ms per image)

## Tech Stack

- **Backend**: Python Flask
- **Model**: TensorFlow/Keras (MobileNetV2 pretrained on ImageNet)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript

## Installation

### Prerequisites
- Python 3.8+
- pip

### Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

The first run will download the MobileNetV2 model (~90MB) automatically.

## Usage

1. Start the Flask development server:
```bash
python app.py
```

2. Open your browser and navigate to:
```
http://localhost:5000
```

3. Upload an image by:
   - Dragging & dropping onto the upload zone
   - Clicking to select from your device

4. Click "Analyze Image" to get predictions

## Project Structure

```
recognition/
├── app.py                 # Flask application & routes
├── model.py              # Model loading & inference
├── requirements.txt      # Python dependencies
├── README.md             # This file
├── static/
│   ├── css/
│   │   └── style.css     # Styling
│   └── js/
│       └── script.js     # Client-side logic
└── templates/
    └── index.html        # Main page
```

## How It Works

1. **Image Upload**: User selects/drops an image
2. **Preprocessing**: Image resized to 224×224 and normalized
3. **Inference**: MobileNetV2 model predicts object classes
4. **Results**: Top-3 predictions shown with confidence scores

## Model Details

- **Architecture**: MobileNetV2 (lightweight, efficient)
- **Training Data**: ImageNet (1000 object classes)
- **Input Size**: 224×224 pixels
- **Inference Time**: ~100ms per image
- **File Size**: ~90MB (downloaded on first run)

## Supported Image Formats

- PNG
- JPG/JPEG
- GIF
- WebP

## Limitations

- Single image predictions (no batch processing)
- Optimized for general object recognition
- 16MB maximum file size
- Requires internet for first model download

## Performance

- Inference: ~100-200ms
- Upload: Depends on file size
- UI Response: <50ms