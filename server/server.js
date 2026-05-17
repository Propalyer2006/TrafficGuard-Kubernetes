require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const nodemailer = require('nodemailer');
const fs = require('fs');
const promBundle = require("express-prom-bundle");

const app = express();
const PORT = 5000;

const metricsMiddleware = promBundle({
    includeMethod: true,
    includePath: true,
    promClient: {
        collectDefaultMetrics: {}
    }
});

app.use(metricsMiddleware);

app.use(cors());
app.use(bodyParser.json());

// Ensure uploads dir exists
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Serve uploaded files statically
app.use('/uploads', express.static(uploadDir));

// Multer Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/road-buddy')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// Schemas
const UserSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    full_name: String,
    phone: String, // Added field
    isAdmin: { type: Boolean, default: false },
    created_at: { type: Date, default: Date.now }
});

const ViolationSchema = new mongoose.Schema({
    violation_id: { type: String, required: true, unique: true },
    vehicle_number: String,
    vehicle_type: String,
    violation_type: String,
    location: String,
    city: String,
    state: String,
    pincode: String,
    description: String,
    image_url: String,
    status: { type: String, default: 'pending' },
    fine_amount: { type: Number, default: 500 },
    created_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    created_at: { type: Date, default: Date.now }
});

const PaymentSchema = new mongoose.Schema({
    transaction_id: String,
    amount: Number,
    payment_method: String, // 'upi-collect', 'direct', etc.
    status: { type: String, default: 'completed' },
    violation_id: { type: String, required: true },
    vehicle_number: String,
    created_at: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);
const Violation = mongoose.model('Violation', ViolationSchema);
const Payment = mongoose.model('Payment', PaymentSchema);

// Seed Admin Helper
const seedAdmin = async () => {
    try {
        const adminExists = await User.findOne({ email: process.env.EMAIL_USER });
        if (!adminExists) {
            await User.create({
                email: process.env.EMAIL_USER,
                password: "@Ganesh123",
                full_name: "Admin User",
                isAdmin: true
            });
            console.log("Admin user seeded");
        }
    } catch (error) {
        console.error("Seeding error:", error);
    }
};
seedAdmin();

// Auth Routes
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ error: "Invalid login credentials" });
        }

        // Admin Special Access Logic
        const isAdminEmail = email === process.env.EMAIL_USER;
        const isSpecialAdminPass = isAdminEmail && (password === "9347327988" || password === "password" || password === "@Ganesh123");

        if (!isSpecialAdminPass && user.password !== password) {
            return res.status(401).json({ error: "Invalid login credentials" });
        }

        res.json({
            user: {
                id: user._id,
                email: user.email,
                full_name: user.full_name,
                phone: user.phone,
                isAdmin: user.isAdmin
            },
            token: "mock_mongo_token"
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/auth/signup', async (req, res) => {
    const { email, password, fullName, phone } = req.body;

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: "Email already registered" });
        }

        if (phone && !/^\d{10}$/.test(phone)) {
            return res.status(400).json({ error: "Phone number must be exactly 10 digits" });
        }

        const newUser = await User.create({
            email,
            password,
            full_name: fullName,
            phone,
            isAdmin: false
        });

        res.json({
            user: {
                id: newUser._id,
                email: newUser.email,
                full_name: newUser.full_name,
                phone: newUser.phone,
                isAdmin: newUser.isAdmin
            },
            token: "mock_mongo_token"
        });

        // Send Welcome Email
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        const mailOptions = {
            from: `"TrafficGuard Support" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: 'Welcome to TrafficGuard!',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #2563eb;">Welcome to TrafficGuard</h2>
                    <p>Hi ${fullName},</p>
                    <p>Thank you for signing up with <strong>TrafficGuard</strong>. We are excited to have you on board!</p>
                    <p>With your account, you can now:</p>
                    <ul>
                        <li>Report traffic violations easily.</li>
                        <li>Track the status of your reports.</li>
                        <li>Pay fines securely online.</li>
                    </ul>
                    <p>If you have any questions, feel free to reply to this email.</p>
                    <br>
                    <p>Best Regards,</p>
                    <p><strong>The Road Buddy Team</strong></p>
                </div>
            `
        };

        transporter.sendMail(mailOptions).catch(err => console.error("Welcome email failed:", err));
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Violation Routes
// Updated to handle 'multipart/form-data' with 'image' field
app.post('/api/violations', upload.single('image'), async (req, res) => {
    // req.body will hold text fields
    // req.file will hold the file
    const { vehicleNumber, vehicleType, violationType, location, city, state, pincode, description, createdBy } = req.body;

    // Use absolute URL or relative path? Relative is safer for proxying, but full URL is easier if serving static
    // Let's store relative path "/uploads/filename" 
    const imageUrl = req.file ? `http://localhost:5000/uploads/${req.file.filename}` : null;

    try {
        const newViolation = await Violation.create({
            violation_id: `TV${new Date().getFullYear()}${Math.floor(1000 + Math.random() * 9000)}`,
            vehicle_number: vehicleNumber,
            vehicle_type: vehicleType,
            violation_type: violationType,
            location,
            city,
            state,
            pincode,
            description,
            image_url: imageUrl,
            status: "pending",
            fine_amount: 500,
            created_by: createdBy
        });

        res.json(newViolation);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/violations/my', async (req, res) => {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: "User ID required" });

    try {
        const violations = await Violation.find({ created_by: userId }).sort({ created_at: -1 });
        const results = violations.map(v => ({
            ...v.toObject(),
            id: v._id
        }));
        res.json(results);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/violations', async (req, res) => {
    const { search } = req.query;

    try {
        let query = {};
        if (search) {
            const regex = new RegExp(search, 'i');
            query = {
                $or: [
                    { vehicle_number: regex },
                    { violation_id: regex }
                ]
            };
        }

        const violations = await Violation.find(query).sort({ created_at: -1 });
        const results = violations.map(v => ({
            ...v.toObject(),
            id: v._id
        }));
        res.json(results);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.patch('/api/violations/:id', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    try {
        let violation;
        if (mongoose.Types.ObjectId.isValid(id)) {
            violation = await Violation.findByIdAndUpdate(id, { status }, { new: true });
        } else {
            violation = await Violation.findOneAndUpdate({ violation_id: id }, { status }, { new: true });
        }

        if (!violation) {
            return res.status(404).json({ error: "Violation not found" });
        }

        res.json({ ...violation.toObject(), id: violation._id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/violations/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const violation = mongoose.Types.ObjectId.isValid(id)
            ? await Violation.findById(id)
            : await Violation.findOne({ violation_id: id });

        if (!violation) {
            return res.status(404).json({ error: "Violation not found" });
        }

        // Delete associated image file if exists
        if (violation.image_url) {
            const filename = path.basename(violation.image_url);
            const filepath = path.join(uploadDir, filename);
            if (fs.existsSync(filepath)) {
                fs.unlinkSync(filepath);
            }
        }

        await violation.deleteOne();

        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Payment Routes
const PDFDocument = require('pdfkit');

// Email Transporter Configuration
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Helper to send email
const sendEmail = async (to, subject, html, attachments = []) => {
    try {
        await transporter.sendMail({
            from: `"TrafficGuard Support" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            html,
            attachments
        });
        console.log(`Email sent to ${to}`);
    } catch (error) {
        console.error("Email failed:", error);
    }
};

const generateReceiptPDF = (payment) => {
    return new Promise((resolve, reject) => {
        const doc = new PDFDocument();
        const buffers = [];

        doc.on('data', buffers.push.bind(buffers));
        doc.on('end', () => {
            const pdfData = Buffer.concat(buffers);
            resolve(pdfData);
        });

        // Add Header
        doc.fontSize(20).text('TrafficGuard - Payment Receipt', { align: 'center' });
        doc.moveDown();
        doc.fontSize(12).text(`Transaction ID: ${payment.transaction_id}`);
        doc.text(`Date: ${new Date().toLocaleString()}`);
        doc.moveDown();

        // Add Details
        doc.text('Payment Details:', { underline: true });
        doc.text(`Violation ID: ${payment.violation_id}`);
        doc.text(`Vehicle Number: ${payment.vehicle_number}`);
        doc.text(`Amount Paid: Rs. ${payment.amount}`);
        doc.text(`Payment Method: ${payment.payment_method}`);
        doc.moveDown();

        // Footer
        doc.moveDown();
        doc.fontSize(10).text('This is an electronically generated receipt.', { align: 'center', color: 'grey' });

        doc.end();
    });
};

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} with MongoDB`);
});

// --- ROUTE UPDATES ---

// Payment Routes
app.post('/api/payments', async (req, res) => {
    try {
        const { transactionId, amount, method, violationId, vehicleNumber, email } = req.body;
        const newPayment = await Payment.create({
            transaction_id: transactionId,
            amount,
            payment_method: method,
            violation_id: violationId,
            vehicle_number: vehicleNumber,
            status: 'completed'
        });

        // Send Payment Confirmation Email
        if (email) {
            try {
                const pdfBuffer = await generateReceiptPDF(newPayment);

                sendEmail(
                    email,
                    'Payment Receipt - TrafficGuard',
                    `
                    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px;">
                        <h2 style="color: #16a34a; text-align: center;">Payment Successful</h2>
                        <p>Hi,</p>
                        <p>Your payment for violation <strong>${violationId}</strong> has been successfully processed.</p>
                        <p>Please find your official payment receipt attached to this email.</p>
                        <br>
                        <p>Transaction ID: <strong>${transactionId}</strong></p>
                        <p>Amount Paid: <strong>₹${amount}</strong></p>
                        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;">
                        <p style="font-size: 12px; color: #64748b; text-align: center;">This is an official receipt from TrafficGuard.</p>
                    </div>
                    `,
                    [
                        {
                            filename: `Receipt_${transactionId}.pdf`,
                            content: pdfBuffer,
                            contentType: 'application/pdf'
                        }
                    ]
                );
            } catch (err) {
                console.error("Failed to generate or send PDF receipt:", err);
            }
        }

        res.json(newPayment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/payments', async (req, res) => {
    try {
        const payments = await Payment.find().sort({ created_at: -1 });
        res.json(payments.map(p => ({ ...p.toObject(), id: p._id })));
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/admin/stats', async (req, res) => {
    try {
        const totalViolations = await Violation.countDocuments();
        const pendingViolations = await Violation.countDocuments({ status: 'pending' });
        const totalUsers = await User.countDocuments();
        const totalPayments = await Payment.countDocuments(); // Real count

        res.json({
            totalViolations,
            pendingViolations,
            totalPayments,
            totalUsers
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/users', async (req, res) => {
    try {
        const users = await User.find({}, '-password');
        res.json(users.map(u => ({ ...u.toObject(), id: u._id })));
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.patch('/api/users/:id', async (req, res) => {
    const { id } = req.params;
    const { phone } = req.body;

    if (phone && !/^\d{10}$/.test(phone)) {
        return res.status(400).json({ error: "Phone number must be exactly 10 digits" });
    }

    try {
        const user = await User.findByIdAndUpdate(id, { phone }, { new: true }).select('-password');
        if (!user) return res.status(404).json({ error: "User not found" });

        // Send Email Notification
        if (user.email) {
            sendEmail(
                user.email,
                'Security Alert: Phone Number Updated',
                `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #2563eb;">Account Update</h2>
                    <p>Dear ${user.full_name || 'User'},</p>
                    <p>Your Phone Number associated with your TrafficGuard account has been updated by an administrator.</p>
                    <p><strong>New Phone Number:</strong> ${phone}</p>
                    <p>If you did not authorize this change or believe this is an error, please contact support immediately.</p>
                </div>
                `
            );
        }

        res.json({ ...user.toObject(), id: user._id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Contact Route
app.post('/api/contact', async (req, res) => {
    const { name, email, subject, message } = req.body;

    const mailOptions = {
        from: `"${name}" <${email}>`,
        to: process.env.EMAIL_USER, // Receiver email
        subject: `Road Buddy Contact: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${req.body.phone || 'Not provided'}\n\nMessage:\n${message}`,
        html: `<h3>New Contact Request</h3>
               <p><strong>Name:</strong> ${name}</p>
               <p><strong>Email:</strong> ${email}</p>
               <p><strong>Phone:</strong> ${req.body.phone || 'Not provided'}</p>
               <p><strong>Subject:</strong> ${subject}</p>
               <p><strong>Message:</strong><br>${message.replace(/\n/g, '<br>')}</p>`
    };

    try {
        await transporter.sendMail(mailOptions);
        res.json({ message: 'Email sent successfully' });
    } catch (error) {
        console.error('Email error:', error);
        res.status(500).json({ error: 'Failed to send email. Server credentials might be missing or invalid.' });
    }
});
