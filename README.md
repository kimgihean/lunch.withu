# 🌸 런치 메이트 (Lunch Mate) 🍱

오늘의 점심 메뉴를 고민하는 분들을 위한 귀엽고 깜찍한 맛집 관리 앱입니다!

## 🛠 기술 스택
- **Backend**: Node.js, TypeScript, Express.js
- **Frontend**: EJS, Vanilla CSS, Vanilla JS
- **Database**: Firebase Firestore
- **API**: Kakao Maps SDK

## 🚀 시작하기

### 1. 환경 변수 설정
`.env` 파일을 생성하고 아래 정보를 입력해주세요:

```env
PORT=3000
# Firebase Configuration
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-client-email
FIREBASE_PRIVATE_KEY="your-private-key"

# Kakao Maps API Key
KAKAO_JAVASCRIPT_KEY=your-kakao-js-key
```

### 2. 패키지 설치 및 실행
```bash
npm install
npm run dev
```

## 📁 프로젝트 구조
- `src/app.ts`: 서버 진입점
- `src/routes/`: API 및 페이지 라우팅
- `src/controllers/`: 비즈니스 로직 제어
- `src/services/`: 파이어베이스 데이터 처리
- `views/`: EJS 템플릿
- `public/`: 정적 파일 (CSS, JS)

## 🎀 주요 기능
- **점심 추천**: 등록된 맛집 중 하나를 랜덤으로 뽑아줍니다.
- **맛집 검색**: 카카오 지도를 이용해 가고 싶은 식당을 찾습니다.
- **맛집 등록**: 검색한 식당을 내 리스트에 저장합니다.
- **리스트 확인**: 저장된 맛집들을 한눈에 확인합니다.
