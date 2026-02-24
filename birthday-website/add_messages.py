from PIL import Image, ImageDraw, ImageFont
import os
from pathlib import Path

# Romantic messages
romantic_messages = [
    "You are my everything 💕",
    "Forever with you",
    "You make me smile 😊",
    "My heart belongs to you",
    "You're my greatest blessing",
    "Every day with you is perfect",
    "I love you more each day",
    "You're my dream come true",
    "My soul loves yours",
    "You complete me",
    "You're my forever",
    "I fall for you more & more",
    "You're simply amazing",
    "My love for you is endless",
    "You're my favorite person",
    "You make my heart race",
    "With you, I'm home",
    "You're worth it all",
    "I choose you always",
    "You're my greatest adventure"
]

# Get images folder path
images_folder = 'assets/images'
output_folder = 'assets/images'

# Get all JPEG files
image_files = sorted([f for f in os.listdir(images_folder) if f.lower().endswith('.jpeg')])

print(f"Found {len(image_files)} images to process...")

for idx, image_file in enumerate(image_files):
    try:
        image_path = os.path.join(images_folder, image_file)
        
        # Open image
        img = Image.open(image_path)
        width, height = img.size
        
        # Create a copy to work with
        img_with_text = img.copy()
        draw = ImageDraw.Draw(img_with_text)
        
        # Calculate font size based on image width
        font_size = max(int(width * 0.08), 20)
        
        # Try to load a nice font, fall back to default
        try:
            font = ImageFont.truetype("arial.ttf", font_size)
        except:
            try:
                font = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", font_size)
            except:
                font = ImageFont.load_default()
        
        # Get the message for this image
        message = romantic_messages[idx % len(romantic_messages)]
        
        # Add semi-transparent background for text readability
        # Create a new image for the overlay
        overlay = Image.new('RGBA', img_with_text.size, (0, 0, 0, 0))
        overlay_draw = ImageDraw.Draw(overlay)
        
        # Get text bounding box
        bbox = overlay_draw.textbbox((0, 0), message, font=font)
        text_width = bbox[2] - bbox[0]
        text_height = bbox[3] - bbox[1]
        
        # Position text at bottom center
        x = (width - text_width) // 2
        y = height - text_height - int(height * 0.08)
        
        # Add semi-transparent dark background
        padding = 20
        bg_bbox = [x - padding, y - padding, x + text_width + padding, y + text_height + padding]
        overlay_draw.rectangle(bg_bbox, fill=(0, 0, 0, 180))
        
        # Draw the text
        overlay_draw.text((x, y), message, font=font, fill=(255, 105, 180, 255))  # Hot pink color
        
        # Convert original image to RGBA if needed
        if img_with_text.mode != 'RGBA':
            img_with_text = img_with_text.convert('RGBA')
        
        # Composite the overlay
        img_with_text = Image.alpha_composite(img_with_text, overlay)
        
        # Convert back to RGB for JPEG
        img_with_text = img_with_text.convert('RGB')
        
        # Save the image
        output_path = os.path.join(output_folder, image_file)
        img_with_text.save(output_path, quality=95)
        
        print(f"✓ {idx + 1}/{len(image_files)} - {image_file}")
        print(f"  Message: '{message}'")
        
    except Exception as e:
        print(f"✗ Error processing {image_file}: {str(e)}")

print("\n✨ All images have been enhanced with romantic messages!")
