import os
from PIL import Image, ImageDraw, ImageFont
import math

# Create a directory for the assets if it doesn't exist
assets_dir = "C:/Users/ymlt/Desktop/epcos/assets/images"
os.makedirs(assets_dir, exist_ok=True)

# Define the missing images that were referenced in the HTML files
missing_images = [
    "404-placeholder.jpg",
    "litong-logo.png",
    "epcos-home-hero.jpg",
    "epcos-components.jpg",
    "b43504-placeholder.jpg",
    "b43547-placeholder.jpg",
    "b43740-placeholder.jpg",
    "b43741-placeholder.jpg",
    "b57163-thermistor-placeholder.jpg",
    "b57330-placeholder.jpg",
    "b59400-placeholder.jpg",
    "b32671-placeholder.jpg",
    "b32672-placeholder.jpg",
    "b32673-placeholder.jpg",
    "b32652-placeholder.jpg",
    "b32669-placeholder.jpg",
    "b72200-placeholder.jpg",
    "b73200s-placeholder.jpg",
    "b78105-placeholder.jpg",
    "aluminum-electrolytic-placeholder.jpg",
    "film-capacitor-placeholder.jpg",
    "inductor-ferrite-placeholder.jpg",
    "protection-device-placeholder.jpg",
    "sensor-placeholder.jpg",
    "varistor-placeholder.jpg",
    "fuse-placeholder.jpg",
    "common-mode-choke-placeholder.jpg",
    "ceramic-capacitor-placeholder.jpg",
    "digital-sensor-placeholder.jpg",
    "gdt-placeholder.jpg",
    "pptc-placeholder.jpg",
    "tbu-placeholder.jpg",
    "epcos-components.jpg",
    "litong-logo.png"
]

def create_placeholder_image(filename, width=400, height=300, text=None):
    """Create a placeholder image with a gradient background and text"""
    if text is None:
        # Extract text from filename
        text = filename.replace('.jpg', '').replace('.png', '').replace('.svg', '').replace('-placeholder', '').replace('-', ' ').title()

    # Create a new image with a gradient background
    image = Image.new('RGB', (width, height), color=(255, 255, 255))
    draw = ImageDraw.Draw(image)

    # Draw a gradient background
    for y in range(height):
        r = int(240 + 15 * math.sin(y / height * math.pi))
        g = int(245 + 10 * math.cos(y / height * math.pi))
        b = int(250 + 5 * math.sin(y / height * math.pi))
        draw.line([(0, y), (width, y)], fill=(r, g, b))

    # Draw the text in the center
    try:
        # Try to use a default font
        font = ImageFont.truetype("arial.ttf", 20)
    except:
        try:
            # On some systems, fonts may be in different locations
            font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 20)
        except:
            # Fallback to default font
            font = ImageFont.load_default()

    # Calculate text size and position
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    x = (width - text_width) // 2
    y = (height - text_height) // 2

    # Draw text with outline for better visibility
    outline_color = (50, 50, 50)
    text_color = (255, 255, 255)

    # Draw outline
    for dx in [-1, 0, 1]:
        for dy in [-1, 0, 1]:
            if dx != 0 or dy != 0:
                draw.text((x + dx, y + dy), text, font=font, fill=outline_color)

    # Draw main text
    draw.text((x, y), text, font=font, fill=text_color)

    # Save the image
    filepath = os.path.join(assets_dir, filename)
    image.save(filepath)
    print(f"Created placeholder image: {filename}")

# Create all missing images
for img in missing_images:
    create_placeholder_image(img)

print("All missing placeholder images have been created!")