const fs = require('fs');

// 1. ExerciseList.tsx
let el = fs.readFileSync('src/components/ExerciseList.tsx', 'utf8');

// Export EXERCISES so StageQuizExercise can use it
el = el.replace('const EXERCISES:', 'export const EXERCISES:');

// Replace ALL_EXERCISES logic
const allExMatch = /const ALL_EXERCISES = \[\s*\.\.\.\[1, 2, 3, 4\]\.map\(stage => \(\{\s*id: "stage-quiz",\s*stage,\s*name: `Stage \$\{stage\} Quiz`,\s*desc: "Test your mastery of all topics in this stage! 20 questions, XP rewards.",\s*icon: Target,\s*isQuiz: true,\s*\}\)\),\s*\.\.\.EXERCISES\s*\];/;

const newAllEx = `const STAGE_1_2_4_QUIZZES = [1, 2, 4].map(stage => ({
    id: \`stage-\${stage}-quiz\`,
    stage,
    name: \`Stage \${stage} Quiz\`,
    desc: "Test your mastery of all topics in this stage! 20 questions, XP rewards.",
    icon: Target,
    isQuiz: true,
}));

const STAGE_3_QUIZZES = [6, 7, 8, 9, 10].map(level => ({
    id: \`stage-3-level-\${level}-quiz\`,
    stage: 3,
    level,
    name: \`Level \${level} Quiz\`,
    desc: \`Test your mastery of all Level \${level} topics! 20 questions, XP rewards.\`,
    icon: Target,
    isQuiz: true,
}));

const ALL_EXERCISES = [
  ...STAGE_1_2_4_QUIZZES,
  ...STAGE_3_QUIZZES,
  ...EXERCISES
];`;
el = el.replace(allExMatch, newAllEx);
fs.writeFileSync('src/components/ExerciseList.tsx', el);

// 2. ActiveExerciseRouter.tsx
let aer = fs.readFileSync('src/components/ActiveExerciseRouter.tsx', 'utf8');
aer = aer.replace(
  'if (activeExercise === "stage-quiz") {',
  `if (activeExercise.endsWith("-quiz")) {
    const isStage3 = activeExercise.includes("-level-");
    const quizLevel = isStage3 ? parseInt(activeExercise.split("-level-")[1].replace("-quiz", "")) : undefined;
    return <StageQuizExercise stage={stage} level={quizLevel} onExit={onExit} />;
  }
  // DEPRECATED fallback:`
);
fs.writeFileSync('src/components/ActiveExerciseRouter.tsx', aer);

// 3. StageQuizExercise.tsx
let sqe = fs.readFileSync('src/components/StageQuizExercise.tsx', 'utf8');

sqe = sqe.replace('type StageQuizExerciseProps = {', `import { EXERCISES } from "./ExerciseList";\n\ntype StageQuizExerciseProps = {\n  level?: number;`);
sqe = sqe.replace('export function StageQuizExercise({ stage, onExit }: StageQuizExerciseProps) {', 'export function StageQuizExercise({ stage, level, onExit }: StageQuizExerciseProps) {');

const stgExMatch = /const STAGE_EXERCISES: Record<number, string\[\]> = \{[\s\S]*?\};/;
sqe = sqe.replace(stgExMatch, ''); // Remove STAGE_EXERCISES entirely

const effMatch = /const available = STAGE_EXERCISES\[stage\] \|\| \[\];\s*if \(available\.length === 0\) return;\s*const qs: string\[\] = \[\];\s*for \(let i = 0; i < 20; i\+\+\) \{\s*qs\.push\(available\[Math\.floor\(Math\.random\(\) \* available\.length\)\]\);\s*\}/;

const newEff = `let available: string[] = [];
    if (stage === 3 && level) {
      available = EXERCISES.filter(ex => ex.stage === 3 && ex.level && ex.level <= level).map(ex => ex.id);
    } else {
      available = EXERCISES.filter(ex => ex.stage === stage).map(ex => ex.id);
    }
    if (available.length === 0) return;
    
    const qs: string[] = [];
    for (let i = 0; i < 20; i++) {
      let choice;
      do {
        choice = available[Math.floor(Math.random() * available.length)];
      } while (qs.length >= 2 && qs[qs.length - 1] === choice && qs[qs.length - 2] === choice);
      qs.push(choice);
    }`;
sqe = sqe.replace(effMatch, newEff);

// Make the overlay pointer-events-none but content pointer-events-auto so we don't trap the user
const handleNextMatch = /setTimeout\(\(\) => \{\n\s*handleNext\(\);\n\s*\}, 2500\); \/\/ Wait 2\.5s to let them read the explanation, then auto-advance/;
sqe = sqe.replace(handleNextMatch, ''); // Remove the auto-advance!

const overlayMatch = /\{\/\* Prevent answering twice if feedback is showing \*\/\}\n\s*\{feedback && \(\n\s*<div className="absolute inset-0 z-\[40\] bg-transparent cursor-not-allowed"><\/div>\n\s*\)\}/;

const newOverlay = `{/* Prevent answering twice if feedback is showing */}
            {feedback && (
                <div className="absolute inset-0 z-[40] bg-transparent cursor-not-allowed flex flex-col items-center justify-end pb-12">
                   {feedback.type === 'incorrect' && (
                       <Button size="lg" className="text-xl px-8 py-6 bg-red-500 hover:bg-red-600 text-white font-bold rounded-2xl shadow-xl shadow-red-500/20 pointer-events-auto" onClick={handleNext}>
                           Continue
                       </Button>
                   )}
                </div>
            )}`;
sqe = sqe.replace(overlayMatch, newOverlay);

fs.writeFileSync('src/components/StageQuizExercise.tsx', sqe);

