from flask import Flask, request, jsonify
from diffusers import DiffusionPipeline
import torch

app = Flask(__name__)

# Load the pre-trained model from Hugging Face
pipe = DiffusionPipeline.from_pretrained("stabilityai/stable-diffusion-3.5-large", torch_dtype=torch.float32)
pipe.to("cuda")

@app.route('/api/generate-image', methods=['POST'])
def generate_image():
    data = request.get_json()

    if 'prompt' not in data:
        return jsonify({'error': 'Prompt is required'}), 400

    prompt = data['prompt']
    try:
        # Generate the image using the provided prompt
        image = pipe(prompt).images[0]

        # Save the image to a file
        image.save("generated_image.png")

        # Return the image as a base64 encoded string
        with open("generated_image.png", "rb") as img_file:
            encoded_image = img_file.read().encode("base64")

        return jsonify({"image": f"data:image/png;base64,{encoded_image}"}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
