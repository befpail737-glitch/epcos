import os
from PIL import Image, ImageDraw, ImageFont
import math

# Create a directory for the assets if it doesn't exist
assets_dir = "C:/Users/ymlt/Desktop/epcos/assets/images"
os.makedirs(assets_dir, exist_ok=True)

# Define the most important missing images that were referenced in the HTML files
important_missing_images = [
    # Product series images
    "b43504-placeholder.jpg",
    "b43547-placeholder.jpg",
    "b43740-placeholder.jpg",
    "b43741-placeholder.jpg",
    "b32671-placeholder.jpg",
    "b32672-placeholder.jpg",
    "b32673-placeholder.jpg",
    "b32652-placeholder.jpg",
    "b32669-placeholder.jpg",
    "b57163-thermistor-placeholder.jpg",
    "b57330-placeholder.jpg",
    "b59400-placeholder.jpg",
    "b72200-placeholder.jpg",
    "b72220s-placeholder.jpg",
    "b73200s-placeholder.jpg",
    "b78105-placeholder.jpg",
    
    # Category images
    "aluminum-electrolytic-placeholder.jpg",
    "film-capacitor-placeholder.jpg",
    "inductor-ferrite-placeholder.jpg",
    "protection-device-placeholder.jpg",
    "sensor-placeholder.jpg",
    
    # Application and solution images
    "automotive-application-placeholder.jpg",
    "industrial-application-placeholder.jpg",
    "telecom-application-placeholder.jpg",
    "home-appliance-solution-placeholder.jpg",
    "automotive-obc-solution-placeholder.jpg",
    "industrial-drive-solution-placeholder.jpg",
    "telecom-protection-solution-placeholder.jpg",
    "pv-inverter-solution-placeholder.jpg",
    "5g-base-station-placeholder.jpg",
    
    # General images
    "trusted-partner-placeholder.jpg",
    "latest-news-placeholder.jpg",
    "technical-resource-placeholder.jpg",
    "news-article-placeholder.jpg",
    "industry-update-placeholder.jpg",
    "technical-insight-placeholder.jpg",
    "blog-post-placeholder.jpg",
    "technical-blog-placeholder.jpg",
    "products-overview-placeholder.jpg",
    "company-overview-placeholder.jpg",
    "epcos-partnership-placeholder.jpg",
    "team-placeholder.jpg",
    "global-offices-map-placeholder.jpg"
]

def create_modern_placeholder_image(filename, width=400, height=300, text=None):
    """Create a modern placeholder image with a gradient background and text"""
    if text is None:
        # Extract text from filename
        text = filename.replace('.jpg', '').replace('.png', '').replace('.svg', '').replace('-placeholder', '').replace('-', ' ').title()
        if text.startswith('B ') and len(text) <= 4:  # For component codes like "B 43504"
            text = text.replace(' ', '')

    # Create a new image with a gradient background
    image = Image.new('RGB', (width, height), color=(255, 255, 255))
    draw = ImageDraw.Draw(image)

    # Draw a diagonal gradient background
    for y in range(height):
        for x in range(width):
            # Calculate gradient based on position
            r = int(240 + 15 * math.sin((x + y) / (width + height) * math.pi))
            g = int(245 + 10 * math.cos((x + y) / (width + height) * math.pi))
            b = int(250 + 5 * math.sin((x + y) / (width + height) * math.pi))
            image.putpixel((x, y), (r, g, b))

    # Draw a subtle pattern overlay
    for y in range(0, height, 20):
        for x in range(0, width, 20):
            if (x + y) % 40 == 0:
                draw.rectangle([x, y, x+5, y+5], fill=(255, 255, 255, 128))

    # Try to use a default font
    try:
        # Try to use a common font
        font = ImageFont.truetype("arial.ttf", 30)
    except:
        try:
            # On some systems, fonts may be in different locations
            font = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 30)
        except:
            # Fallback to default font
            font = ImageFont.load_default()

    # Calculate text size and position
    try:
        bbox = draw.textbbox((0, 0), text, font=font)
        text_width = bbox[2] - bbox[0]
        text_height = bbox[3] - bbox[1]
    except:
        # Fallback for older PIL versions
        text_width = len(text) * 15  # Approximate
        text_height = 30

    x = (width - text_width) // 2
    y = (height - text_height) // 2

    # Draw text with outline for better visibility
    outline_color = (50, 50, 50)
    text_color = (255, 255, 255)

    # Draw outline
    for dx in [-2, -1, 0, 1, 2]:
        for dy in [-2, -1, 0, 1, 2]:
            if dx != 0 or dy != 0:
                draw.text((x + dx, y + dy), text, font=font, fill=outline_color)

    # Draw main text
    draw.text((x, y), text, font=font, fill=text_color)

    # Save the image
    filepath = os.path.join(assets_dir, filename)
    image.save(filepath)
    print(f"Created modern placeholder image: {filename}")

# Create all important missing images
for img in important_missing_images:
    create_modern_placeholder_image(img)

print("All important missing placeholder images have been created with modern design!")