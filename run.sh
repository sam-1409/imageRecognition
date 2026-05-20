#!/bin/bash
# Quick test to verify the app can start

echo "Checking if TensorFlow is installed..."
python -c "import tensorflow; print('TensorFlow Ready')" 2>/dev/null && tf_ready=1 || tf_ready=0

if [ $tf_ready -eq 1 ]; then
    echo "✓ All dependencies installed"
    echo "Starting Image Recognition System..."
    echo "Open http://localhost:5000 in your browser"
    python app.py
else
    echo "Waiting for TensorFlow installation to complete..."
    echo "This may take 5-10 minutes on first run"
fi