// Script to create initial admin user
// Run with: node scripts/createAdmin.js

const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error('❌ MONGODB_URI not found in .env.local');
    process.exit(1);
}

// Admin User Schema (inline)
const adminUserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: 'admin', enum: ['admin', 'superadmin'] },
    isActive: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now },
});

const AdminUser = mongoose.models.AdminUser || mongoose.model('AdminUser', adminUserSchema);

async function createAdmin() {
    try {
        // Connect to MongoDB
        console.log('🔌 Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Admin credentials
        const adminData = {
            name: 'Admin User',
            email: 'admin-paminducostabinance@gmail.com',
            password: 'admin123',
            role: 'admin',
            isActive: true,
        };

        // Check if admin already exists
        const existingAdmin = await AdminUser.findOne({ email: adminData.email });

        if (existingAdmin) {
            console.log('⚠️  Admin user already exists with this email');
            console.log('📧 Email:', adminData.email);
            console.log('');
            console.log('Updating password...');

            // Update password
            const hashedPassword = await bcrypt.hash(adminData.password, 10);
            existingAdmin.password = hashedPassword;
            await existingAdmin.save();

            console.log('✅ Password updated successfully!');
        } else {
            // Hash password
            console.log('🔐 Hashing password...');
            const hashedPassword = await bcrypt.hash(adminData.password, 10);

            // Create admin user
            console.log('👤 Creating admin user...');
            const admin = await AdminUser.create({
                ...adminData,
                password: hashedPassword,
            });

            console.log('✅ Admin user created successfully!');
            console.log('');
            console.log('📧 Email:', adminData.email);
            console.log('🔑 Password:', adminData.password);
        }

        console.log('');
        console.log('🚀 You can now login at: http://localhost:3000/admin-login');

    } catch (error) {
        console.error('❌ Error:', error.message);
    } finally {
        await mongoose.disconnect();
        console.log('');
        console.log('👋 Disconnected from MongoDB');
    }
}

createAdmin();
