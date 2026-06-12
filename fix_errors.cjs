const fs = require('fs');

// ExerciseContainer
let ec = fs.readFileSync('src/components/ExerciseContainer.tsx', 'utf8');
ec = ec.replace('const localStreakKey = `eartrain_last_streak_date_${user.id}`;', 'const localStreakKey = `eartrain_last_streak_date_${user?.id || "guest"}`;');
fs.writeFileSync('src/components/ExerciseContainer.tsx', ec);

// ExerciseList
let el = fs.readFileSync('src/components/ExerciseList.tsx', 'utf8');
el = el.replace('if (stage === 3 && ex.level && ex.level > level) return false;', 'if (stage === 3 && (ex as any).level && (ex as any).level > level) return false;');
el = el.replace('}).sort((a, b) => (b.level || 0) - (a.level || 0));', '}).sort((a: any, b: any) => (b.level || 0) - (a.level || 0));');
el = el.replace('{ex.level && (', '{(ex as any).level && (');
el = el.replace('Level {ex.level}', 'Level {(ex as any).level}');
fs.writeFileSync('src/components/ExerciseList.tsx', el);

// NoteDirectionLesson
let ndir = fs.readFileSync('src/components/lessons/NoteDirectionLesson.tsx', 'utf8');
ndir = ndir.replace('generateQuiz();', 'generateNotes();');
fs.writeFileSync('src/components/lessons/NoteDirectionLesson.tsx', ndir);

// NoteDurationLesson
let ndur = fs.readFileSync('src/components/lessons/NoteDurationLesson.tsx', 'utf8');
ndur = ndur.replace('generateQuiz();', 'generateQuestion();');
fs.writeFileSync('src/components/lessons/NoteDurationLesson.tsx', ndur);

