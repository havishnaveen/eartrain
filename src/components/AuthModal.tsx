/// <reference types="vite/client" />
import { useState } from "react"
import { supabase } from "@/lib/supabase"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { toast } from "sonner"
import { UserCircle } from "lucide-react"
import { useAuth } from "@/lib/useAuth"

export function AuthModal({ customTrigger }: { customTrigger?: React.ReactNode }) {
  const { mockSignIn, mockSignUp } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const IS_MOCK = import.meta.env.VITE_SUPABASE_URL === undefined || import.meta.env.VITE_SUPABASE_URL === 'https://placeholder.supabase.co';

  const handleAuth = async (action: 'signin' | 'signup') => {
    if (!email) {
      toast.error("Please enter an email");
      return;
    }
    setIsLoading(true)
    try {
      if (IS_MOCK) {
        if (action === 'signup') {
          mockSignUp(email);
          toast.success("Successfully signed up (Local Sandbox)!");
        } else {
          mockSignIn(email);
          toast.success("Successfully signed in (Local Sandbox)!");
        }
        setIsOpen(false);
        return;
      }
      if (action === 'signup') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        })
        if (error) throw error
        toast.success("Check your email to confirm sign up!")
        setIsOpen(false)
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (error) throw error
        toast.success("Successfully signed in!")
        setIsOpen(false)
      }
    } catch (error: any) {
      toast.error(error.message || "Authentication failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {customTrigger || (
          <Button variant="outline" className="gap-2 rounded-full px-5">
            <UserCircle className="w-5 h-5 text-muted-foreground" />
            Sign In
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] p-0 border-border bg-card overflow-hidden">
        <div className="p-8 pb-4 bg-gradient-to-br from-brandPurple/10 to-transparent">
          <DialogHeader>
            <DialogTitle className="text-3xl mb-1">Welcome</DialogTitle>
            <DialogDescription>
              Sign in to track your progress and earn achievements.
            </DialogDescription>
          </DialogHeader>
        </div>
        <div className="p-8 pt-2">
          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="w-full grid grid-cols-2 mb-8">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            <TabsContent value="signin" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="m@example.com" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
              </div>
              <Button className="w-full mt-4" variant="premium" disabled={isLoading} onClick={() => handleAuth('signin')}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </TabsContent>
            <TabsContent value="signup" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="m@example.com" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
              </div>
              <Button className="w-full mt-4" variant="premium" disabled={isLoading} onClick={() => handleAuth('signup')}>
                {isLoading ? "Signing up..." : "Sign Up"}
              </Button>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  )
}
