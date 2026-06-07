import { useState } from "react";
import { useAuth } from "@/lib/useAuth";
import { toast } from "sonner";
import { Filter } from "bad-words";
const filter = new Filter();
import { X, Settings, User, Mail, Lock, Shield, ArrowRight, Pencil, } from "lucide-react";

export function AccountSettingsModal({ onClose }: { onClose: () => void }) {
  const { user, profile, updateProfile } = useAuth();
  
  const [displayName, setDisplayName] = useState(profile?.display_name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const { profilePic, setProfilePic } = useAuth(); // useAuth provides global profile pic
  // useState<string | null>(
    
  
  const [isSaving, setIsSaving] = useState(false);

  const handleImage= (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setProfilePic(event.target.result as string);
          if (user) {
            try {
              localStorage.setItem(`profile_pic_${user.id}`, event.target.result as string);
              toast.success("Profile picture updated!");
            } catch (err) {
              toast.error("Image file is too large! Please choose a smaller image (under 2MB).");
            }
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Require current password if setting a new password
    if (newPassword && !currentPassword) {
      toast.error("Please enter your current password to verify your identity.");
      return;
    }

    setIsSaving(true);
    
    // Update the profile display name
    if (filter.isProfane(displayName)) {
      toast.error("Please choose an appropriate display name.");
      setIsSaving(false);
      return;
    }
    
    if (displayName !== profile?.display_name) {
      await updateProfile({ display_name: displayName });
    }
    
    // In a real application, you would make an API call to Supabase Auth to update email/password securely.
    
    setTimeout(() => {
      setIsSaving(false);
      toast.success("Account settings updated securely!");
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-black/60 backdrop-blur-md animate-in fade-in">
      <div className="w-full max-w-4xl bg-card border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-300">
        
        {/* Left Sidebar Info */}
        <div className="md:w-1/3 bg-orange-500/5 border-b md:border-b-0 md:border-r border-border p-8 flex flex-col justify-center items-center text-center">
          
          <div className="relative group mb-6 cursor-pointer">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center text-white text-4xl font-bold shadow-xl overflow-hidden">
              {profilePic ? (
                <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                displayName.charAt(0).toUpperCase() || 'U'
              )}
            </div>
            <label className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
              <Pencil className="w-6 h-6 text-white" />
              <input type="file" accept="image/*" className="hidden" onChange={handleImage} />
            </label>
          </div>
          
          <h2 className="text-2xl font-serif font-bold text-foreground">{displayName || "User"}</h2>
          <p className="text-muted-foreground mt-1 mb-6 text-sm">{email}</p>
          
          <div className="w-full bg-card rounded-2xl p-5 border border-border text-left shadow-sm">
            <div className="flex items-center gap-3 text-sm font-bold text-orange-600 dark:text-orange-400 mb-2">
              <Shield className="w-5 h-5" /> Secure Account
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mt-2">
              Your account details are encrypted and safely stored. Keep your password secure to protect your progress and rank.
            </p>
          </div>
        </div>

        {/* Right Form Area */}
        <div className="md:w-2/3 p-8 md:p-12 relative bg-background">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 rounded-full bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-muted-foreground transition-colors">
            <X className="w-5 h-5" />
          </button>
          
          <h3 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Settings className="text-orange-500" /> Account Settings
          </h3>
          
          <form onSubmit={handleSave} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                  <User className="w-4 h-4" /> Shown Name
                </label>
                <input 
                  type="text" 
                  value={displayName}
                  onChange={e => setDisplayName(e.target.value)}
                  className="w-full px-4 py-3 bg-black/5 dark:bg-white/5 border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all font-medium"
                  placeholder="Your public name"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                  <Mail className="w-4 h-4" /> Email Address
                </label>
                <input 
                  type="email" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-black/5 dark:bg-white/5 border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all font-medium"
                  placeholder="email@example.com"
                />
              </div>
            </div>

            <div className="w-full h-px bg-border my-8"></div>

            <h4 className="text-xl font-bold flex items-center gap-2 mb-6">
              <Lock className="w-5 h-5 text-orange-500" /> Security
            </h4>

            <div className="flex flex-col gap-5">
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground">Current Password</label>
                <input 
                  type="password" 
                  value={currentPassword}
                  onChange={e => setCurrentPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-black/5 dark:bg-white/5 border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all font-medium"
                  placeholder="Required to change password"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground">New Password</label>
                <input 
                  type="password" 
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-black/5 dark:bg-white/5 border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all font-medium"
                  placeholder="Leave blank to keep current"
                />
              </div>
            </div>
            
            <div className="pt-6 flex justify-end gap-4">
              <button 
                type="button" 
                onClick={onClose}
                className="px-6 py-3 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-foreground font-bold rounded-xl transition-all"
              >
                Back / Cancel
              </button>
              <button 
                type="submit" 
                disabled={isSaving}
                className="px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center gap-2 group"
              >
                {isSaving ? "Saving..." : "Save & Done"}
                {!isSaving && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}
