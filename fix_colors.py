import os
import re

d = "/Users/havish/.gemini/antigravity/scratch/eartrain/src"

color_map = {
    "blue": "orange",
    "cyan": "orange",
    "indigo": "orange",
    "purple": "orange",
    "violet": "orange",
    "fuchsia": "orange",
    "pink": "amber",
    "rose": "amber",
    "sky": "amber",
    "teal": "emerald" # teal is cool, change to emerald if success, or orange if general. Let's make it orange.
}

def replace_color(match):
    prefix = match.group(1)
    color = match.group(2)
    suffix = match.group(3)
    new_color = color_map.get(color, "orange")
    return f"{prefix}-{new_color}{suffix}"

def replace_prose(match):
    prefix = match.group(1)
    color = match.group(2)
    new_color = color_map.get(color, "orange")
    return f"{prefix}-{new_color}"

for root, _, files in os.walk(d):
    for f in files:
        if f.endswith(".tsx") or f.endswith(".ts"):
            path = os.path.join(root, f)
            with open(path, "r") as file:
                content = file.read()
            
            # Replace bg-blue-500, text-cyan-400, border-indigo-900/50, etc.
            pattern = r"\b(bg|text|border|from|to|via|shadow)-(blue|cyan|indigo|purple|violet|fuchsia|pink|rose|sky|teal)(-?\d{0,3}(?:/\d+)?)\b"
            
            new_content = re.sub(pattern, replace_color, content)
            
            # Replace prose-blue, prose-indigo, etc.
            prose_pattern = r"\b(prose)-(blue|cyan|indigo|purple|violet|fuchsia|pink|rose|sky|teal)\b"
            new_content = re.sub(prose_pattern, replace_prose, new_content)
            
            if new_content != content:
                with open(path, "w") as file:
                    file.write(new_content)
                print("Updated:", path)

