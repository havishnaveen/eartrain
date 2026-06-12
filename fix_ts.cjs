const fs = require('fs');

let header = fs.readFileSync('src/components/mobile/MobileHeader.tsx', 'utf8');
header = header.replace(/import { Flame, Award, Headphones }/g, 'import { Flame, Award }');
fs.writeFileSync('src/components/mobile/MobileHeader.tsx', header);

let sv = fs.readFileSync('src/components/mobile/MobileSelectionView.tsx', 'utf8');
sv = sv.replace(/import { useState,  } from "react";/g, 'import { useState } from "react";');
sv = sv.replace(/import { motion,  } from "framer-motion";/g, 'import { motion } from "framer-motion";');
fs.writeFileSync('src/components/mobile/MobileSelectionView.tsx', sv);
