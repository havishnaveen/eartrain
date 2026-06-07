#!/bin/bash
for file in src/components/exercises/*.tsx; do
  sed -i '' 's/await new Promise(r => setTimeout(r, \([0-9]*\)))/const ok = await waitAudio(\1); if (!ok) return/g' "$file"
  
  if grep -q "waitAudio" "$file"; then
    if ! grep -q "waitAudio" "$file"; then
      # Wait, I just need to add waitAudio to the import from "@/lib/audio"
      sed -i '' 's/from "@/lib/audio"/, waitAudio from "&\/lib\/audio"/g' "$file"
      # Actually doing this robustly is tricky with sed.
    fi
  fi
done
