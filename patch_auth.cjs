const fs = require('fs');

let code = fs.readFileSync('src/components/AuthModal.tsx', 'utf8');

code = code.replace(
  'const [password, setPassword] = useState("")',
  'const [password, setPassword] = useState("")\n  const [confirmPassword, setConfirmPassword] = useState("")'
);

code = code.replace(
  'if (action === \'signup\' && !username) {\n      toast.error("Please enter a username");\n      return;\n    }',
  `if (action === 'signup' && !username) {\n      toast.error("Please enter a username");\n      return;\n    }\n    if (action === 'signup' && password !== confirmPassword) {\n      toast.error("Passwords do not match");\n      return;\n    }`
);

code = code.replace(
  `if (action === 'signup') {\n        const { error } = await supabase.auth.signUp(`,
  `if (action === 'signup') {\n        if (!IS_MOCK) {\n          const { data: existingUser } = await supabase.from('profiles').select('id').ilike('display_name', username).maybeSingle();\n          if (existingUser) {\n            toast.error("That username is taken!");\n            setIsLoading(false);\n            return;\n          }\n        }\n        const { error } = await supabase.auth.signUp(`
);

code = code.replace(
  `if (error) throw error\n        toast.success("Successfully signed up!")`,
  `if (error) {\n          if (error.message.toLowerCase().includes("already registered") || error.message.toLowerCase().includes("already exists")) {\n            throw new Error("That user already exists, sign in!");\n          }\n          throw error;\n        }\n        toast.success("Successfully signed up!")`
);

code = code.replace(
  `              <div className="space-y-2">\n                <Label htmlFor="password">Password</Label>\n                <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} />\n              </div>\n              <Button className="w-full mt-4" variant="premium" disabled={isLoading} onClick={() => handleAuth('signup')}>`,
  `              <div className="space-y-2">\n                <Label htmlFor="signup-password">Password</Label>\n                <Input id="signup-password" type="password" value={password} onChange={e => setPassword(e.target.value)} />\n              </div>\n              <div className="space-y-2">\n                <Label htmlFor="confirmPassword">Confirm Password</Label>\n                <Input id="confirmPassword" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />\n              </div>\n              <Button className="w-full mt-4" variant="premium" disabled={isLoading} onClick={() => handleAuth('signup')}>`
);

fs.writeFileSync('src/components/AuthModal.tsx', code);
console.log("AuthModal patched successfully!");
