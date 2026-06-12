from PIL import Image
img = Image.open('public/musicstaff.jpg')
rgb_img = img.convert('RGB')
w, h = rgb_img.size

lines = []
for y in range(h):
    r, g, b = rgb_img.getpixel((500, y))
    # if it's dark
    if r < 150 and g < 150 and b < 150:
        lines.append(y)

groups = []
curr = []
for y in lines:
    if not curr or y == curr[-1] + 1:
        curr.append(y)
    else:
        groups.append(curr)
        curr = [y]
if curr:
    groups.append(curr)

for g in groups:
    print(f"Line from {g[0]} to {g[-1]}, center: {sum(g)/len(g)}")
