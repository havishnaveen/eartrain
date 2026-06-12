from PIL import Image
img = Image.open('public/long_musicstaff.png')
print("Image format:", img.format)
print("Image mode:", img.mode)
print("Image size:", img.size)

rgb = img.convert('RGBA')
bbox = rgb.getbbox()
print("Bounding box of non-zero pixels:", bbox)
