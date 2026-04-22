const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS so the XAMPP frontend (port 80/443) can fetch from Node.js (port 3000)
app.use(cors());
app.use(express.json());

// Същите данни за ученици като преди
const students = [
    {
        id: 1,
        name: "Иван Иванов",
        grade: "11A",
        averageScore: 5.50,
        status: "Отличен",
        avatar: "https://i.pravatar.cc/150?u=ivan"
    },
    {
        id: 2,
        name: "Мария Петрова",
        grade: "11Б",
        averageScore: 4.80,
        status: "Много добър",
        avatar: "https://i.pravatar.cc/150?u=maria"
    },
    {
        id: 3,
        name: "Георги Димитров",
        grade: "11A",
        averageScore: 6.00,
        status: "Отличен",
        avatar: "https://i.pravatar.cc/150?u=georgi"
    },
    {
        id: 4,
        name: "Елена Василева",
        grade: "10В",
        averageScore: 3.40,
        status: "Среден",
        avatar: "https://i.pravatar.cc/150?u=elena"
    },
    {
        id: 5,
        name: "Стефан Николов",
        grade: "12А",
        averageScore: 5.20,
        status: "Много добър",
        avatar: "https://i.pravatar.cc/150?u=stefan"
    },
    {
        id: 6,
        name: "Виктория Илиева",
        grade: "9Б",
        averageScore: 4.10,
        status: "Добър",
        avatar: "https://i.pravatar.cc/150?u=viktoria"
    }
];

// GET маршрут за връщане на учениците
app.get('/api/students', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Учениците са заредени успешно от NodeJS API.",
        data: students
    });
});

// Стартиране на сървъра
app.listen(PORT, () => {
    console.log(`🚀 NodeJS API сървърът работи на http://localhost:${PORT}`);
    console.log(`Отворете frontend-а през XAMPP (http://localhost/API_RESTAPI/) за да тествате.`);
});
