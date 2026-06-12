const fs = require('fs');

let code = fs.readFileSync('src/components/AccountSettingsModal.tsx', 'utf8');

// Add supabase import if not there
if (!code.includes("import { supabase }")) {
  code = code.replace(
    `import { useAuth } from "@/lib/useAuth";`,
    `import { useAuth } from "@/lib/useAuth";\nimport { supabase } from "@/lib/supabase";`
  );
}

// Replace the reader block with supabase storage upload
code = code.replace(
  `      reader.onload = (event) => {
        if (event.target?.result) {
          const img = new Image();
          img.onload = async () => {
            const canvas = document.createElement('canvas');
            const MAX_WIDTH = 200;
            const MAX_HEIGHT = 200;
            let width = img.width;
            let height = img.height;
            if (width > height) {
              if (width > MAX_WIDTH) {
                height *= MAX_WIDTH / width;
                width = MAX_WIDTH;
              }
            } else {
              if (height > MAX_HEIGHT) {
                width *= MAX_HEIGHT / height;
                height = MAX_HEIGHT;
              }
            }
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx?.drawImage(img, 0, 0, width, height);
            const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
            
            setProfilePic(compressedBase64);
            if (user) {
              try {
                await updateProfile({ avatar_url: compressedBase64 });
                toast.success("Profile picture updated securely!");
              } catch (err) {
                toast.error("Image processing failed.");
              }
            }
          };
          img.src = event.target.result as string;
        }
      };
      reader.readAsDataURL(file);`,
  `      if (file.size > 5 * 1024 * 1024) {
        toast.error("File is too large! Maximum size is 5MB.");
        return;
      }
      
      if (!user) return;
      
      const fileExt = file.name.split('.').pop();
      const fileName = \`\${user.id}-\${Math.random()}.\${fileExt}\`;
      
      try {
        toast.loading("Uploading picture...", { id: "upload" });
        
        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(fileName, file, { upsert: true });

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
          .from('avatars')
          .getPublicUrl(fileName);

        await updateProfile({ avatar_url: data.publicUrl });
        setProfilePic(data.publicUrl);
        toast.success("Profile picture updated securely!", { id: "upload" });
      } catch (err: any) {
        console.error(err);
        toast.error("Failed to upload image. Did you create the storage bucket?", { id: "upload" });
      }`
);

fs.writeFileSync('src/components/AccountSettingsModal.tsx', code);
console.log("Patched AccountSettingsModal for Storage");
