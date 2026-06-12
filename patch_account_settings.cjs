const fs = require('fs');
let code = fs.readFileSync('src/components/AccountSettingsModal.tsx', 'utf8');

code = code.replace(
  `      reader.onload = (event) => {
        if (event.target?.result) {
          setProfilePic(event.target.result as string);
          if (user) {
            try {
              localStorage.setItem(\`profile_pic_\${user.id}\`, event.target.result as string);
              toast.success("Profile picture updated!");
            } catch (err) {
              toast.error("Image file is too large! Please choose a smaller image (under 2MB).");
            }
          }
        }
      };
      reader.readAsDataURL(file);`,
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
      reader.readAsDataURL(file);`
);

fs.writeFileSync('src/components/AccountSettingsModal.tsx', code);
console.log("Patched AccountSettingsModal");
