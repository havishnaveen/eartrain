from PIL import Image
img = Image.open('public/musicstaff.jpg')
rgb_img = img.convert('RGB')

# sample pixels from 148 to 152 at x=500
r_sum = g_sum = b_sum = 0
count = 0
for y in range(148, 153):
    r, g, b = rgb_img.getpixel((500, y))
    r_sum += r; g_sum += g; b_sum += b
    count += 1

print(f"Color: rgb({r_sum//count}, {g_sum//count}, {b_sum//count})")
