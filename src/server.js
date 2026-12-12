
const express = require('express');
const prisma = require('./prisma');

const app = express();

app.use(express.json());

// 1. Create Student
app.post('/students', async (req, res) => {
    try {
        const { name, email, course } = req.body;

        const student = await prisma.student.create({
            data: { name, email, course }
        });

        res.status(201).json({
            message: 'Student created successfully',
            student
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 2. View All Students
app.get('/students', async (req, res) => {
    try {
        const students = await prisma.student.findMany();

        res.json(students);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 3. View Student by ID
app.get('/students/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'Invalid student ID'
            });
        }

        const student = await prisma.student.findUnique({
            where: { id }
        });

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json(student);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4. Update Student
app.put('/students/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { name, email, course } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'Invalid student ID'
            });
        }

        const student = await prisma.student.update({
            where: { id },
            data: { name, email, course }
        });

        res.json({
            message: 'Student updated successfully',
            student
        });

    } catch (error) {
        res.status(error.code === 'P2025' ? 404 : 500).json({
            message: error.code === 'P2025'
                ? 'Student not found'
                : error.message
        });
    }
});

// 5. Delete Student
app.delete('/students/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'Invalid student ID'
            });
        }

        await prisma.student.delete({
            where: { id }
        });

        res.json({
            message: 'Student deleted successfully'
        });

    } catch (error) {
        res.status(error.code === 'P2025' ? 404 : 500).json({
            message: error.code === 'P2025'
                ? 'Student not found'
                : error.message
        });
    }
});

// Database Connection Test
app.get('/', async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;

        res.json({
            message: 'Student Management API is running',
            database: 'Connected successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Database connection failed'
        });
    }
});

// Start Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
