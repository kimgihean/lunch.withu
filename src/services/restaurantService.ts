import { db } from '../config/firebase';

export interface Restaurant {
    id?: string;
    name: string;
    address: string;
    category: string;
    kakaoId: string;
    createdAt: Date;
}

const COLLECTION_NAME = 'restaurants';

export const restaurantService = {
    /**
     * 맛집 리스트 조회
     */
    async getAllRestaurants(): Promise<Restaurant[]> {
        const snapshot = await db.collection(COLLECTION_NAME).orderBy('createdAt', 'desc').get();
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Restaurant));
    },

    /**
     * 맛집 등록
     */
    async addRestaurant(data: Omit<Restaurant, 'id' | 'createdAt'>): Promise<string> {
        const docRef = await db.collection(COLLECTION_NAME).add({
            ...data,
            createdAt: new Date()
        });
        return docRef.id;
    },

    /**
     * 오늘 점심 랜덤 추천
     */
    async getRandomRecommendation(): Promise<Restaurant | null> {
        const restaurants = await this.getAllRestaurants();
        if (restaurants.length === 0) return null;
        const randomIndex = Math.floor(Math.random() * restaurants.length);
        return restaurants[randomIndex];
    }
};
