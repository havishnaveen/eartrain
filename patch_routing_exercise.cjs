const fs = require('fs');
let code = fs.readFileSync('src/components/SelectionView.tsx', 'utf8');

code = code.replace(
  `  const [activeExercise, setActiveExercise] = useState<{id: string, name: string} | null>(null);`,
  `  const [activeExercise, setActiveExercise] = useState<{id: string, name: string} | null>(() => {
    const hash = window.location.hash.replace('#/', '').replace('#', '');
    if (hash.startsWith('exercise/')) {
      const id = hash.replace('exercise/', '');
      return { id, name: id.replace(/-/g, ' ').replace(/\\b\\w/g, l => l.toUpperCase()) };
    }
    return null;
  });`
);

code = code.replace(
  `      if (['exercises', 'tips', 'progress'].includes(hash)) {
        setActiveTab(hash);
        setActiveExercise(null);
      } else if (hash.startsWith('exercise/')) {
        const id = hash.replace('exercise/', '');
        setActiveExercise({ id, name: id.replace(/-/g, ' ').replace(/\\b\\w/g, l => l.toUpperCase()) });
      } else {
        setActiveExercise(null);
      }`,
  `      if (['exercises', 'tips', 'progress'].includes(hash)) {
        setActiveTab(hash);
        setActiveExercise(null);
      } else if (hash.startsWith('exercise/')) {
        const id = hash.replace('exercise/', '');
        setActiveExercise({ id, name: id.replace(/-/g, ' ').replace(/\\b\\w/g, l => l.toUpperCase()) });
      } else {
        setActiveExercise(null);
      }`
);

// Actually, I need to make sure the replacement is exact. Let me rewrite the useEffect block.
code = code.replace(
  `  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '') || 'exercises';
      if (['exercises', 'tips', 'progress'].includes(hash)) {
        setActiveTab(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);`,
  `  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '') || 'exercises';
      if (['exercises', 'tips', 'progress'].includes(hash)) {
        setActiveTab(hash);
        setActiveExercise(null);
      } else if (hash.startsWith('exercise/')) {
        const id = hash.replace('exercise/', '');
        setActiveExercise({ id, name: id.replace(/-/g, ' ').replace(/\\b\\w/g, l => l.toUpperCase()) });
      } else {
        setActiveExercise(null);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);`
);

code = code.replace(
  `<ExerciseList stage={activeStage} level={activeLevel} onSelectExercise={(id, name) => setActiveExercise({id, name})} />`,
  `<ExerciseList stage={activeStage} level={activeLevel} onSelectExercise={(id, name) => { window.location.hash = '/exercise/' + id; setActiveExercise({id, name}); }} />`
);

code = code.replace(
  `onExit={() => setActiveExercise(null)}`,
  `onExit={() => { window.location.hash = '/exercises'; setActiveExercise(null); }}`
);

fs.writeFileSync('src/components/SelectionView.tsx', code);
console.log("Patched exercise routing in SelectionView.tsx");
