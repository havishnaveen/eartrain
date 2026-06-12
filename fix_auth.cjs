const fs = require('fs');

let auth = fs.readFileSync('src/components/AuthModal.tsx', 'utf8');

// Update Email validation
const emailValidation = `
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
`;

auth = auth.replace(/    if \(!email\) {\n      toast.error\("Please enter an email"\);\n      return;\n    }/, emailValidation);

// Update Button styling
auth = auth.replace(/variant="premium"/g, 'className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white shadow-md dark:bg-orange-600 dark:hover:bg-orange-700"');
auth = auth.replace(/className="w-full mt-4" className="w-full mt-4/g, 'className="w-full mt-4');

fs.writeFileSync('src/components/AuthModal.tsx', auth);
