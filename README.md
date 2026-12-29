# unfinished-stories

✦･━━━ **※ 이 글은 AI(클로드)가 작성했어요 ※** ━━━･✦

브라우저 안에서 가상의 휴대폰을 쓰면서 진행하는 인터랙티브 이야기입니다. 프레임워크 없이 순수 JavaScript·CSS로 만들었고 Cloudflare Workers에서 돌아갑니다.

| 폴더 | 내용 |
|---|---|
| `season1-2/` | 시즌1·2. 휴대폰 화면(잠금화면, 카톡, X, 인스타그램 등)과 이야기 엔진 |
| `season3/` | 시즌3. 휴대폰 속 계산기로 들어가는 두 번째 휴대폰, 실제 웹 푸시 알림, 계정 저장 |

| 읽을거리 | 이런 분에게 |
|---|---|
| [제작 가이드](https://adaptive-archduke-d5a.notion.site/445bf2cb663481489face02c9021319c) | 코딩이 처음인 분. 설치부터 배포까지 하나씩 따라 합니다. |
| [만들면서 겪은 일과 노하우](LESSONS.md) | 직접 고치거나 공개하려는 분. 실제로 막혔던 문제와 해결 방법입니다. |

**비공식 가상 팬 픽션입니다. 등장하는 인물의 대화·사건·게시물·계정은 모두 지어낸 것이며, 실제 인물이나 소속사, 앱 회사와 관계가 없습니다.**

## 저장소에 없는 것

- **대본: 대사, 게시물, 기사, 엔딩 글과 그 번역은 들어 있지 않습니다.** 시즌3에는 두 장짜리 예시 대본이 있고, 시즌1·2에는 장면 구조만 남아 글 자리에 `대사 123` 같은 자리표시가 보입니다.
- 사진, 음악, 영상, 알림음, 앱 아이콘, 글꼴: 다시 배포할 권리가 없는 자료라 뺐습니다. 필요한 파일 이름은 `assets-manifest.txt`에 있습니다.
- 계정 ID, 데이터베이스 ID, 도메인, 키: 예시 값으로 바꿨습니다.

## 실행

Node.js 22 이상이 필요합니다. 먼저 빈 이미지 자리를 회색 그림으로 채웁니다.

```sh
node tools/make-placeholders.mjs
```

### 시즌1·2

```sh
cd season1-2
TUS_S2=1 node build.cjs
npx wrangler d1 migrations apply tus-stats --local
npx wrangler dev
```

`http://localhost:8787/X/`를 엽니다. PowerShell에서는 `$env:TUS_S2=1; node build.cjs`로 빌드합니다. `TUS_S2=1`을 빼면 시즌1만 들어갑니다.

### 시즌3

```sh
cd season3
node tools/make-icons.cjs
node tools/gen-vapid.mjs
npx wrangler d1 migrations apply calculator-s3 --local
npx wrangler dev --port 8790 --test-scheduled
```

`gen-vapid.mjs`는 푸시 키를 `.dev.vars`에 만듭니다. 이 파일에 `DEV_OPEN=1`을 추가하고 `http://localhost:8790/calendar/?dev=1`을 열면 홈 화면에 설치하지 않아도 시작됩니다.

## 자기 이야기 쓰기

- **시즌3**: `season3/public/story/s3.js`를 고칩니다. 예시 대본이 가장 짧은 견본이고, 쓸 수 있는 모양은 `season3/public/s3-script.js` 머리말에 있습니다. 고친 뒤 `npm run verify`를 돌리면 막히는 길과 도달할 수 없는 결말을 찾아 줍니다. X 게시물은 `s3-x-world.js`, 지난 몇 년의 기록은 `s3-years.js`와 `s3-years2.js`에 있습니다.
- **시즌1·2**: `season1-2/dist/story*.js`(시즌1)와 `s2-*.js`(시즌2)의 자리표시를 바꿉니다. 장면은 `STORY_NODES`에 `{conv, at, lines, choices:[{t, r, fx, next}]}` 모양으로 들어 있습니다.
- 번역은 화면 문구만 남아 있습니다. 자기 대본의 번역은 `i18n-*.js`에 더하세요.

## 겪은 일과 노하우

시즌1~3을 공개하고 운영하며 배운 것 중 가장 중요한 다섯 가지입니다.

1. **진짜 아이폰에서 확인하세요.** 사진 메모리, 소리 재생, 저장 차단처럼 PC에서는 안 보이는 문제가 많습니다.
2. **오류 신고를 공개 전에 붙이세요.** 게임 버전과 장면 위치까지 남아야 원인을 찾을 수 있습니다.
3. **저장은 언제든 실패할 수 있습니다.** 저장에 실패해도 이야기는 계속 가야 합니다.
4. **배포 직후 1분은 옛 파일과 새 파일이 섞입니다.** 옛 묶음 파일을 지우지 말고, 확인은 1분 뒤에 하세요.
5. **지금 할 일을 화면에 보여 주세요.** 시즌2에서 멈췄다는 신고의 대부분은 고장이 아니라 무엇을 해야 할지 몰라서 생겼습니다.

증상별 원인, 해결 방법, 코드 위치는 [LESSONS.md](LESSONS.md)에 있습니다.

## 배포: Cloudflare를 이용하세요

**배포는 꼭 [Cloudflare Workers](https://workers.cloudflare.com/)를 이용하세요.** 서버, 저장(D1), 알림(Queues)이 Cloudflare 기능에 맞춰져 있어, 정적 파일만 다른 곳에 올리면 가입·저장·알림이 동작하지 않습니다.

시즌3만 배포하는 순서입니다. 먼저 `wrangler.jsonc`에서 `"services"` 줄을 지웁니다.

```sh
cd season3
npx wrangler login
npx wrangler d1 create calculator-s3                          # 나온 database_id를 wrangler.jsonc에 적기
npx wrangler d1 migrations apply calculator-s3 --remote
npx wrangler queues create calculator-s3-push
npx wrangler deploy
npx wrangler secret put VAPID_PUBLIC_KEY                      # .dev.vars에 만들어진 값
npx wrangler secret put VAPID_PRIVATE_JWK
```

`wrangler.jsonc`의 `VAPID_SUBJECT`를 배포된 주소로 바꾸고 `npx wrangler deploy`를 한 번 더 실행한 뒤 `https://<배포된 주소>/calendar/`를 엽니다. `DEV_OPEN`은 로컬 전용이므로 배포에 넣지 마세요.

### 요금제 (2026-12-30 기준)

| | 무료 (Workers Free) | 유료 (Workers Paid) |
|---|---|---|
| 요금 | 0원 | 계정당 월 최소 5달러 |
| Worker 요청 | 하루 10만 | 월 1,000만 포함, 초과 100만당 0.30달러 |
| 요청당 CPU 시간 | 10ms | 기본 30초 |
| D1 읽기 / 쓰기 | 하루 500만 / 10만 행 | 월 250억 / 5,000만 행 포함 |
| Queues | 하루 1만 작업 | 월 100만 작업 포함 |

혼자 시험할 때는 무료, 공개할 때는 유료를 권합니다. 시즌3의 가입과 로그인은 암호 해시(PBKDF2 6만 회) 때문에 무료의 CPU 10ms를 넘겨 실패할 수 있습니다. 유료로 바꾼 뒤에는 다시 배포해야 늘어난 CPU 한도가 적용됩니다. 초과 요금은 대시보드의 Billing → Spend Management에서 한도를 정해 줄일 수 있습니다. 최신 금액은 [공식 요금표](https://developers.cloudflare.com/workers/platform/pricing/)를 확인하세요.

## 배포할 때 바꿀 것

1. `wrangler.jsonc`의 `database_id`: `npx wrangler d1 create <이름>`으로 만든 값
2. 코드의 `example.com`: 자기 도메인. 시즌3은 `public/s3-base.js`, 시즌1·2는 `worker/mount.js`를 확인하세요.
3. 비밀값은 파일에 적지 말고 `npx wrangler secret put <이름>`으로 등록합니다.

| 이름 | 쓰는 곳 | 용도 |
|---|---|---|
| `ADMIN_KEY` | 시즌1·2 | 통계 페이지 열쇠이자 기기 번호 서명 키. 무작위 32자 이상으로 만드세요. |
| `NAVER_CLIENT_ID`, `NAVER_CLIENT_SECRET` | 시즌1·2 | 네이버 검색(없어도 됨) |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_JWK` | 시즌3 | 웹 푸시 |

시즌1·2는 D1(`tus-stats`), R2(`tus-media`), Workers AI를 쓰고 시즌3은 D1과 Queues를 씁니다. 시즌3의 `STORIES` 바인딩은 시즌1·2 Worker를 가리키므로 시즌3만 배포한다면 지우세요.

`credits.js`의 제작자 이름과 후원 계좌, `privacy-policy.html`의 연락처도 예시 값입니다. 공개하기 전에 자기 정보로 바꾸거나 지우세요.

## 검사

```sh
cd season1-2 && npm run verify
cd season3 && npm run verify   # e2e 시험의 소리 파일 항목은 음원을 넣어야 통과합니다
```

## 라이선스와 재배포

소스 코드와 예시 대본은 [MIT](LICENSE)입니다.

| 하려는 일 | 가능한가요? |
|---|---|
| 이 코드로 게임을 만들어 배포하기 | 가능 |
| 코드를 그대로 재배포하기 | **출처를 적을 때만 가능** |
| 코드를 고치거나 재가공해서 재배포하기 | **출처를 적을 때만 가능** |
| 출처 없이 코드를 재배포하기 (재가공한 코드 포함) | **금지** |

코드를 재배포할 때는 `LICENSE` 파일의 저작권 문구를 그대로 두고, README처럼 잘 보이는 곳에 아래처럼 적어 주세요. 게임을 배포할 때도 게임 소개나 만든 사람 화면에 적어 주시면 고맙겠습니다.

> 원본 코드: unfinished-stories (https://github.com/eksl3910-star/unfinished-stories)

게임 속 가짜 기사와 문서에는 "무단 전재 금지" 같은 문구가 나옵니다. 이야기 소품이며 이 코드에는 적용되지 않습니다.

원래 이야기의 대본은 이 저장소에 없으며 라이선스에도 포함되지 않습니다. 실존 인물의 이름과 상표에 대한 권리도 주지 않습니다.

## 수익화

**이 코드로 만든 게임으로 수익을 내는 것을 허락합니다.** 따로 물어보지 않아도 됩니다.

## 책임 안내

이 코드를 이용해 게임을 만들면서 생기는 저작권 문제와 그 밖의 여러 문제에 대해서는 **책임을 지지 않습니다.** 게임에 넣는 사진, 음악, 이름, 상표는 써도 되는 것인지 직접 확인해 주세요.

## 문의

질문이나 궁금한 점은 스핀으로 연락해 주세요: https://spin-spin.com/dxoyvn

## 후원

도움이 되셨다면 후원 부탁드립니다. 💛

토스뱅크 1908-6686-6964 (최\*\*엘)
