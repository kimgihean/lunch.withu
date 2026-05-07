import { Router } from 'express';
import { restaurantController } from '../controllers/restaurantController';

const router = Router();

// 메인 페이지
router.get('/', restaurantController.renderMainPage);

/**
 * API 엔드포인트
 */

// 맛집 리스트 조회
router.get('/api/restaurants', restaurantController.getRestaurants);

// 맛집 등록
router.post('/api/restaurants', restaurantController.registerRestaurant);

// 랜덤 점심 추천
router.get('/api/recommend', restaurantController.recommendLunch);

export default router;
