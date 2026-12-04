# OPIc Sentence Lab Online

개인용 모바일 웹앱(PWA) 배포 패키지입니다. 실제 접속 URL은 아직 생성되지 않았습니다. **GitHub 비공개 저장소 + Render 웹 서비스**를 예시로 안내합니다. 교재 OCR 및 발췌 문장을 포함하므로 개인 학습 용도로만 사용하고, 공개 저장소/웹사이트로 배포하지 마세요. 앱 자체는 비밀번호 인증을 요구합니다.

## 1. 최초 한 번 배포

1. [GitHub](https://github.com/)에서 로그인하고 New repository → **Private** 저장소를 만듭니다. 이름 예: `opic-sentence-lab`.
2. ZIP 압축을 풀고 이 폴더 안의 `index.html`, `data.json`, `server.py`, `requirements.txt`, `render.yaml`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`를 저장소 최상위에 업로드합니다. README도 함께 올려도 됩니다. API 키/비밀번호는 파일에 쓰지 마세요.
3. [Render](https://dashboard.render.com/)에 로그인하고 New → Blueprint에서 해당 비공개 GitHub 저장소를 연결합니다. `render.yaml`을 사용합니다. Blueprint 대신 Web Service를 직접 만들 경우 Python, Build `pip install -r requirements.txt`, Start `python server.py`, Health check `/health`를 설정합니다.
4. Render 환경 변수 `OPENAI_API_KEY`에 본인의 API 키, `APP_PASSWORD`에 본인만 아는 12자 이상의 강력한 비밀번호를 입력합니다. Blueprint의 `SESSION_SECRET`은 자동 생성됩니다. 직접 설정할 경우 긴 무작위 값으로 지정하세요. `DAILY_API_LIMIT`은 기본 300회로, 서버가 재시작하면 초기화되는 보호용 요청 한도이지 결제 한도는 아닙니다. API 프로젝트 자체의 비용/사용량도 확인하세요.
5. Deploy 후 표시되는 HTTPS 주소(예: `*.onrender.com`)를 휴대폰에서 엽니다. 비밀번호 로그인 후 AI 채점이 자동 연결됩니다. 무료 인스턴스는 절전/재기동이 있을 수 있습니다. 호스팅과 OpenAI API 비용은 별도이며, 제공사의 요금/정책은 달라질 수 있습니다.
6. Android Chrome 메뉴 → 홈 화면에 추가/앱 설치. iPhone Safari → 공유 → 홈 화면에 추가. 연결된 인터넷이 필요합니다. PC를 켜둘 필요는 없습니다.

## 2. 사용법
- 기존 189개 + 196개 추가 = 385개. 교재 2–25강의 영작 문장(일부 문법 교정/자연스러운 표현 반영), 1강은 오리엔테이션입니다.
- 한글을 보고 영작 → AI 문맥 채점 → 실제 오류 이유 및 수정 문장 → 발음 듣기 → 다음 문장.
- AI 연결 실패 시 간이 채점임을 표시합니다. 정확한 의미·문법 판단은 AI 연결 시 가능합니다.
- 챕터 → 교재 문장 추가 → 페이지별 AI 자동 추가 또는 챕터 전체 추가. OCR 96페이지를 바탕으로 추출하고 챕터 내 중복을 제거합니다. 추출은 API 비용이 들며 원본과 대조하세요. 이미 완료한 페이지는 건너뜁니다. OCR을 완벽하게 복원하는 것은 아니며 모든 원문 문장이 포함된다는 보장은 없습니다.
- 설정에서 서버 음성 Marin/Cedar 및 속도를 선택합니다. 서버 음성은 OpenAI Realtime 기반 합성 음성이며 실제 원어민 녹음이 아닙니다. 원문과 음성의 전사 내용이 달라지거나 API 오류가 나면 기기 음성을 사용합니다. 음성 모델은 `AUDIO_MODEL` 환경 변수로 바꿀 수 있습니다(기본 `gpt-realtime-2.1-mini`).
- 학습 기록 및 추가 문장은 현재 브라우저에 저장됩니다. 기기 변경 시 설정 → 기록 내보내기/가져오기를 사용하세요. 이전 HTML의 백업도 가져올 수 있습니다. 클라우드 동기화는 미구현입니다.

## 3. API 키와 요금
https://platform.openai.com/api-keys 에서 API 키를 발급하고 https://platform.openai.com/settings/organization/billing/overview 에서 결제 설정을 확인합니다. ChatGPT 구독료와 별도입니다. **키를 GitHub에 올리거나 채팅에 붙여넣지 마세요.** API 호출 시 영작 답안과 학습 문장이 OpenAI API로 전달됩니다.

## 4. 테스트 범위
로컬 서버 인증/정적 파일/PWA 파일 및 JS/Python 문법, API 응답 모의 테스트를 수행했습니다. 실제 외부 배포/유료 API 호출/휴대폰 실기기 발음은 아직 확인하지 못했습니다. 앱 비밀번호 및 세션 쿠키를 보호하고 개인용으로 이용하세요.

## 참고
- https://render.com/docs/web-services
- https://render.com/docs/infrastructure-as-code
- https://developers.openai.com/api/docs/guides/realtime-conversations
