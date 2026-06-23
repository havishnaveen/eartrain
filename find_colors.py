import os
import re

d = "/Users/havish/.gemini/antigravity/scratch/eartrain/src"
bad_colors = ["blue", "cyan", "indigo", "purple", "violet", "fuchsia", "pink", "rose", "green", "teal", "sky", "red", "yellow"]

results = []
for root, _, files in os.walk(d):
    for f in files:
        if f.endswith(".tsx") or f.endswith(".ts"):
            path = os.path.join(root, f)
            with open(path, "r") as file:
                content = file.read()
                matches = re.findall(r"\b(bg|text|border|from|to|via)-(blue|cyan|indigo|purple|violet|fuchsia|pink|rose|green|teal|sky|red)\b", content)
                
                # Also find text-white that is NOT dark:text-white and NOT with bg-
                white_matches = re.findall(r"className=[\"'\`]([^\"'\`]*text-white[^\"'\`]*)[\"'\`]", content)
                bad_whites = []
                for w in white_matches:
                    # if it's text-white but no bg-* class, it might be white on light!
                    if "bg-" not in w and "dark:text-white" not in w:
                        bad_whites.append(w)
                
                if matches or bad_whites:
                    results.append({"file": path, "colors": matches, "whites": bad_whites})

for r in results:
    print("FILE:", r["file"])
    if r["colors"]: print("Colors:", set(r["colors"]))
    if r["whites"]: print("Whites:", set(r["whites"]))
