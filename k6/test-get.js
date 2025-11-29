import http from 'k6/http';
import { sleep } from 'k6';
import { BASE_URL, CACHE_MODE } from './config.js';
import { generateRandomIds, randomChoice } from './k6_utils.js';

// Генерируем ID в диапазоне ваших реальных продуктов
const MIN_ID = 39489480;
const MAX_ID = 79489479; // или узнайте максимальный ID из БД

const popularIds = generateRandomIds(15, MIN_ID, MAX_ID);

export const options = {
    stages: [
        { duration: '5s', target: 400 },
        { duration: '15s', target: 400 },
        { duration: '5s', target: 0 },
    ],
};

export default function() {
    const productId = randomChoice(popularIds);
    const url = `${BASE_URL}/api/products/${productId}?cacheMode=${CACHE_MODE}`;
    const response = http.get(url);

    if (response.status !== 200 && response.status !== 404) {
        console.log(`GET failed: ${response.status} for ID: ${productId}`);
    } else {
        console.log(`GET success: ${response.status} for ID: ${productId}`);
    }
}