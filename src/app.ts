import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import mainRoutes from './routes';

console.log('🚀 서버 프로세스가 시작되었습니다...');

try {
    dotenv.config();
    console.log('✅ 환경 변수 로드 완료');
} catch (e) {
    console.error('❌ dotenv 로드 중 에러:', e);
}


const app = express();
const PORT = process.env.PORT || 3000;

console.log('🛠 서버 설정 중...');

// View Engine Setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use('/', mainRoutes);

app.listen(PORT, () => {
    console.log(`🌸 Lunch Recommendation Server is running on http://localhost:${PORT} 🌸`);
});
