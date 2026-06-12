const fs = require('fs');

let auth = fs.readFileSync('src/components/AuthModal.tsx', 'utf8');

auth = auth.replace(
  '  const [password, setPassword] = useState("")',
  `  const [password, setPassword] = useState("")
  const [username, setUsername] = useState("")`
);

auth = auth.replace(
  'if (!email) {',
  `if (!email) {
      toast.error("Please enter an email");
      return;
    }
    if (action === 'signup' && !username) {
      toast.error("Please enter a username");
      return;
    }`
);

auth = auth.replace(
  'mockSignUp(email);',
  'mockSignUp(email, username);'
);

auth = auth.replace(
  `          email,
          password,
        })`,
  `          email,
          password,
          options: {
            data: {
              display_name: username
            }
          }
        })`
);

auth = auth.replace(
  `            <TabsContent value="signup" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>`,
  `            <TabsContent value="signup" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input id="username" type="text" placeholder="Beethoven" value={username} onChange={e => setUsername(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>`
);

fs.writeFileSync('src/components/AuthModal.tsx', auth);
console.log("Patched AuthModal");
