import fs from 'fs';
import path from 'path';

// 1. Fix ActiveLessonRouter to pass onExit and onComplete
const routerPath = 'src/components/ActiveLessonRouter.tsx';
let routerContent = fs.readFileSync(routerPath, 'utf8');
routerContent = routerContent.replace(/<MelodicContourLesson \/>/g, '<MelodicContourLesson onExit={onExit} onComplete={onExit} />');
routerContent = routerContent.replace(/<SingleOrChordLesson \/>/g, '<SingleOrChordLesson onExit={onExit} onComplete={onExit} />');
routerContent = routerContent.replace(/<PitchMemoryLesson \/>/g, '<PitchMemoryLesson onExit={onExit} onComplete={onExit} />');
routerContent = routerContent.replace(/<ConsonanceDissonanceLesson \/>/g, '<ConsonanceDissonanceLesson onExit={onExit} onComplete={onExit} />');
routerContent = routerContent.replace(/<TuningLesson \/>/g, '<TuningLesson onExit={onExit} onComplete={onExit} />');
fs.writeFileSync(routerPath, routerContent);

// 2. Remove redundant "Back to Dashboard" buttons from the 5 new lessons
const files = [
  'ConsonanceDissonanceLesson.tsx',
  'PitchMemoryLesson.tsx',
  'SingleOrChordLesson.tsx',
  'TuningLesson.tsx',
  'MelodicContourLesson.tsx'
].map(f => path.join('src/components/lessons', f));

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/<Button variant="ghost" onClick=\{onExit\}.*?>\s*<ArrowLeft className="w-4 h-4 mr-2" \/> Back to Dashboard\s*<\/Button>/g, '');
  fs.writeFileSync(file, content);
}
console.log("Fixed routers and lessons");
