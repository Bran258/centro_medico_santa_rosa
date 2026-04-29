from PIL import Image, ImageDraw

def process_logo(input_path, output_path):
    try:
        img = Image.open(input_path).convert("RGBA")
        data = img.getdata()
        
        # Find bounds of the non-white area
        min_x, min_y = img.width, img.height
        max_x, max_y = 0, 0
        
        for y in range(img.height):
            for x in range(img.width):
                item = data[y * img.width + x]
                if item[0] > 240 and item[1] > 240 and item[2] > 240:
                    pass
                else:
                    if x < min_x: min_x = x
                    if x > max_x: max_x = x
                    if y < min_y: min_y = y
                    if y > max_y: max_y = y

        # Crop to the bounds
        padding = 0
        box = (max(0, min_x - padding), max(0, min_y - padding), 
               min(img.width, max_x + 1 + padding), min(img.height, max_y + 1 + padding))
        
        cropped = img.crop(box)
        
        # Create a perfect circular mask
        mask = Image.new('L', cropped.size, 0)
        draw = ImageDraw.Draw(mask)
        draw.ellipse((0, 0, cropped.width, cropped.height), fill=255)
        
        # Apply the mask to the cropped image
        result = cropped.copy()
        result.putalpha(mask)
        
        # Also clean up any lingering white pixels outside the exact circle due to antialiasing
        result_data = result.getdata()
        new_data = []
        for item in result_data:
            if item[3] == 0:
                new_data.append(item)
            else:
                new_data.append(item)
                
        result.save(output_path, "PNG")
        print("SUCCESS")
    except Exception as e:
        print(f"ERROR: {e}")

process_logo(r"c:\Users\josea\OneDrive\Documentos\GitHub\centro_medico_santa_rosa\public\logo-raw.png", 
             r"c:\Users\josea\OneDrive\Documentos\GitHub\centro_medico_santa_rosa\public\logo.png")
