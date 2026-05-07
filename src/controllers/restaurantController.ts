import { Request, Response } from 'express';
import { restaurantService } from '../services/restaurantService';

export const restaurantController = {
    /**
     * 메인 페이지 렌더링
     */
    async renderMainPage(req: Request, res: Response) {
        try {
            const restaurants = await restaurantService.getAllRestaurants();
            res.render('index', { 
                restaurants,
                kakaoKey: process.env.KAKAO_JAVASCRIPT_KEY 
            });
        } catch (error) {
            console.error(error);
            res.status(500).send('서버 오류 발생');
        }
    },

    /**
     * [GET] 맛집 리스트 조회 API
     */
    async getRestaurants(req: Request, res: Response) {
        try {
            const restaurants = await restaurantService.getAllRestaurants();
            res.json(restaurants);
        } catch (error) {
            res.status(500).json({ error: '맛집 리스트를 가져오는데 실패했습니다.' });
        }
    },

    /**
     * [POST] 맛집 등록 API
     */
    async registerRestaurant(req: Request, res: Response) {
        try {
            const { name, address, category, kakaoId } = req.body;
            const id = await restaurantService.addRestaurant({ name, address, category, kakaoId });
            res.status(201).json({ id, message: '맛집이 등록되었습니다!' });
        } catch (error) {
            res.status(500).json({ error: '맛집 등록에 실패했습니다.' });
        }
    },

    /**
     * [GET] 랜덤 점심 추천 API
     */
    async recommendLunch(req: Request, res: Response) {
        try {
            const restaurant = await restaurantService.getRandomRecommendation();
            if (!restaurant) {
                return res.status(404).json({ message: '등록된 맛집이 없습니다.' });
            }
            res.json(restaurant);
        } catch (error) {
            res.status(500).json({ error: '추천을 가져오는데 실패했습니다.' });
        }
    }
};
