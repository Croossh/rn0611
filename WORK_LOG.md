# 작업 기록

## 2026-06-11

### 프로젝트 생성

- Expo 기반 React Native TypeScript 프로젝트를 생성함.
- 기본 템플릿 대신 공유 스케줄 관리 앱의 초안 UI를 구성함.
- 주요 화면: 캘린더, 그룹, 일정 추가.

### 앱 기본 구조

- `App.tsx`에 탭 전환 UI와 샘플 일정/그룹 데이터를 추가함.
- `app.json` 앱 이름을 `우리 일정`, slug를 `shared-schedule`로 설정함.
- `README.md`에 실행 방법과 다음 작업 후보를 기록함.

### 폴더 이동

- 기존 작업 위치 `C:\Users\INFRAS-2306A\Documents\RN`에서 프로젝트 파일을 이동함.
- 현재 프로젝트 위치: `C:\Users\INFRAS-2306A\Desktop\연구1팀 자료\1. RN`
- 기존 `.git` 폴더는 새 위치로 옮기지 않음. 개인 Git 계정으로 새로 연결할 예정.

### Expo Go 오류 확인

- 증상: Expo Go에서 QR 스캔 시 `Project is incompatible with this version of Expo Go` 오류 발생.
- 확인 결과 프로젝트 Expo SDK는 `expo ~56.0.11`임.
- 의미: 휴대폰에 설치된 Expo Go 앱이 프로젝트 SDK보다 오래된 버전임.
- 우선 해결책: Play Store/App Store에서 Expo Go를 최신 버전으로 업데이트.
- 대안: Expo SDK를 낮은 버전으로 다운그레이드할 수 있으나, 새 프로젝트라면 Expo Go 업데이트가 더 깔끔함.

### 다음 작업 후보

- Expo Go 업데이트 후 실기기 실행 재확인.
- 웹 실행을 위한 `npm run web` 확인 및 필요 패키지 설치.
- Firebase 또는 Supabase 백엔드 선택.
- 로그인, 그룹 초대, 일정 저장, 실시간 동기화 설계.

### 코드 포맷 정리

- Prettier를 개발 의존성으로 추가함.
- `.prettierrc`와 `.prettierignore`를 생성함.
- `package.json`에 `format`, `format:check` 스크립트를 추가함.
- `npm run format`으로 프로젝트 파일 포맷을 정리함.
- `npm run format:check`와 `npx tsc --noEmit` 검증을 통과함.

### 폴더 구조 재구성

- `App.tsx`는 앱 진입점 역할만 하도록 축소함.
- `src/app`에 현재 임시 탭 네비게이터와 추후 라우터 타입 영역을 구성함.
- `src/features/schedule` 아래로 일정 도메인의 화면, 컴포넌트, 샘플 데이터, 타입을 분리함.
- `src/shared`에 공통 스타일 토큰과 공통 컴포넌트 위치를 마련함.
- `src/store`에 추후 상태관리 라이브러리 도입을 위한 위치를 마련함.
- 깨져 있던 한글 UI 문자열을 정상 한국어로 복구함.
- `npm run format`, `npm run format:check`, `npx tsc --noEmit` 검증을 통과함.
