const bcrypt = require('bcryptjs');

// Change this to your desired password
const password = 'admin123';

bcrypt.hash(password, 10).then(hash => {
    console.log('\n✅ Hashed Password:');
    console.log(hash);
    console.log('\nCopy this hash and use it in MongoDB Atlas!\n');
});
