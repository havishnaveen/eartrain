const fs = require('fs');

let code = fs.readFileSync('src/components/AuthModal.tsx', 'utf8');

code = code.replace(
  `        toast.error("Please choose a clean username.");
        setIsLoading(false)
        return;
      }`,
  `        toast.error("Please choose a clean username.");
        setIsLoading(false)
        return;
      }

      if (!IS_MOCK) {
        const { data: existingUser } = await supabase.from('profiles').select('id').ilike('display_name', username).single();
        if (existingUser) {
          toast.error("Username is already taken!");
          setIsLoading(false);
          return;
        }
      }`
);

fs.writeFileSync('src/components/AuthModal.tsx', code);
console.log("Patched AuthModal unique username check");
