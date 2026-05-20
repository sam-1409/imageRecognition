import tensorflow as tf
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input, decode_predictions
from tensorflow.keras.preprocessing import image
import numpy as np
from PIL import Image
import io

class ImageClassifier:
    def __init__(self):
        self.model = MobileNetV2(weights='imagenet')
        self.target_size = (224, 224)

    def preprocess_image(self, img):
        if isinstance(img, bytes):
            img = Image.open(io.BytesIO(img))

        if img.mode != 'RGB':
            img = img.convert('RGB')

        img = img.resize(self.target_size, Image.Resampling.LANCZOS)
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0)
        img_array = preprocess_input(img_array)

        return img_array

    def predict(self, img_bytes):
        try:
            img_array = self.preprocess_image(img_bytes)
            predictions = self.model.predict(img_array, verbose=0)
            decoded = decode_predictions(predictions, top=3)[0]

            results = [
                {
                    'class': label,
                    'confidence': float(confidence * 100)
                }
                for (code, label, confidence) in decoded
            ]
            return results
        except Exception as e:
            return {'error': str(e)}

classifier = ImageClassifier()