// Kakao Map Initialization
const mapContainer = document.getElementById('map');
const mapOption = {
    center: new kakao.maps.LatLng(37.566826, 126.9786567), // Seoul
    level: 3
};
const map = new kakao.maps.Map(mapContainer, mapOption);
const ps = new kakao.maps.services.Places();
const infowindow = new kakao.maps.InfoWindow({ zIndex: 1 });
let markers = [];

// 추천 기능
document.getElementById('btn-recommend').addEventListener('click', async () => {
    const display = document.getElementById('recommendation-display');
    display.innerText = '음... 고민 중... 🤔';

    try {
        const response = await fetch('/api/recommend');
        const data = await response.json();

        if (response.ok) {
            display.innerHTML = `오늘의 추천: <span style="color:#ff4d79">"${data.name}"</span> 🎉`;
        } else {
            display.innerText = data.message || '맛집을 먼저 등록해주세요!';
        }
    } catch (error) {
        display.innerText = '추천을 가져오는데 실패했어요 😢';
    }
});

// 검색 기능
document.getElementById('btn-search').addEventListener('click', () => {
    const keyword = document.getElementById('search-keyword').value;
    if (!keyword.replace(/^\s+|\s+$/g, '')) {
        alert('키워드를 입력해주세요!');
        return;
    }
    ps.keywordSearch(keyword, placesSearchCB);
});

function placesSearchCB(data, status) {
    if (status === kakao.maps.services.Status.OK) {
        displayPlaces(data);
    } else if (status === kakao.maps.services.Status.ZERO_RESULT) {
        alert('검색 결과가 존재하지 않습니다.');
    } else if (status === kakao.maps.services.Status.ERROR) {
        alert('검색 중 오류가 발생했습니다.');
    }
}

function displayPlaces(places) {
    const listEl = document.getElementById('search-results-list');
    const bounds = new kakao.maps.LatLngBounds();
    
    listEl.innerHTML = '';
    removeMarkers();

    places.forEach((place, i) => {
        const placePosition = new kakao.maps.LatLng(place.y, place.x);
        const marker = addMarker(placePosition, i);
        const itemEl = getListItem(place);

        bounds.extend(placePosition);

        // 검색 아이템 클릭 시 등록
        itemEl.onclick = () => {
            if (confirm(`"${place.place_name}"을(를) 맛집 리스트에 등록할까요?`)) {
                registerRestaurant(place);
            }
        };

        listEl.appendChild(itemEl);
    });

    map.setBounds(bounds);
}

function getListItem(place) {
    const el = document.createElement('div');
    el.className = 'search-item';
    el.innerHTML = `
        <strong>${place.place_name}</strong>
        <br><small>${place.road_address_name || place.address_name}</small>
    `;
    return el;
}

function addMarker(position, idx) {
    const marker = new kakao.maps.Marker({
        position: position
    });

    marker.setMap(map);
    markers.push(marker);
    return marker;
}

function removeMarkers() {
    markers.forEach(m => m.setMap(null));
    markers = [];
}

// 맛집 등록 API 호출
async function registerRestaurant(place) {
    try {
        const response = await fetch('/api/restaurants', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: place.place_name,
                address: place.road_address_name || place.address_name,
                category: place.category_group_name || '음식점',
                kakaoId: place.id
            })
        });

        if (response.ok) {
            alert('등록 성공! 🌸');
            location.reload(); // 리스트 갱신을 위해 페이지 새로고침
        } else {
            alert('등록 실패... 다시 시도해주세요.');
        }
    } catch (error) {
        console.error(error);
        alert('서버와 통신 중 오류가 발생했습니다.');
    }
}
