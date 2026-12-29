/* 카톡 프로필 사진(작은 그림). 가상 톡 캡처는 그림 파일 하나라서 바깥 사진을 못 불러오므로 글로 넣어 둔다. */
window.S3Faces = {
 "정환": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGPYvXs3AARmAjKtwk2xAAAAAElFTkSuQmCC",
 "수빈": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGPYvXs3AARmAjKtwk2xAAAAAElFTkSuQmCC",
 "엄마": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGPYvXs3AARmAjKtwk2xAAAAAElFTkSuQmCC",
 "영재": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGPYvXs3AARmAjKtwk2xAAAAAElFTkSuQmCC"
};
/* 카톡에서 별명·프로필 사진을 바꿨으면(kk-custom.js) 가상 톡 만들기·대화 캡처에도 바뀐 것이 나온다 */
(() => {
  const ID = { 정환: 'sy', 수빈: 'sb', 엄마: 'mom', 영재: 'yj' }, F0 = { ...window.S3Faces };
  for (const n of Object.keys(ID)) Object.defineProperty(window.S3Faces, n, { enumerable: true, configurable: true, get() { try { return window.TUS_CAST.kakaoPhoto(ID[n]) || F0[n]; } catch { return F0[n]; } } });
  window.S3Nick = (n) => { try { return (ID[n] && window.TUS_CAST.kakaoName(ID[n])) || n; } catch { return n; } };
})();
