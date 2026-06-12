const fs = require('fs');

// ExerciseList
let list = fs.readFileSync('src/components/ExerciseList.tsx', 'utf8');
list = list.replace('const EXERCISES = [', 'const EXERCISES: {id: string, stage: number, level?: number, name: string, desc: string, icon: any, isQuiz?: boolean}[] = [');
fs.writeFileSync('src/components/ExerciseList.tsx', list);

// ExerciseContainer
let ec = fs.readFileSync('src/components/ExerciseContainer.tsx', 'utf8');
ec = ec.replace('if (lastDate !== today && localLastStreakDate !== today) {', 'if (user && lastDate !== today && localLastStreakDate !== today) {');
fs.writeFileSync('src/components/ExerciseContainer.tsx', ec);

// StageQuiz
let sq = fs.readFileSync('src/components/StageQuizExercise.tsx', 'utf8');
sq = sq.replace('import toast from "react-hot-toast";', 'import { toast } from "sonner";');
fs.writeFileSync('src/components/StageQuizExercise.tsx', sq);

