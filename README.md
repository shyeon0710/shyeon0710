# YES24 Creative Library

대한민국 대표 인터넷서점 YES24 UX/UI 리뉴얼 웹 애플리케이션입니다.

## GitHub Pages 배포 방법

1. 이 프로젝트를 GitHub 저장소(`main` 브랜치)에 푸시합니다.
2. GitHub 저장소의 **Settings > Pages** 메뉴로 이동합니다.
3. **Build and deployment > Source**를 **GitHub Actions**로 선택합니다.
4. `main` 브랜치에 푸시되거나 Actions 탭에서 `Deploy to GitHub Pages` 워크플로우를 실행하면 자동으로 빌드 및 배포됩니다.

## 로컬 실행

```bash
npm install
npm run dev
```

## 프로덕션 빌드 확인

```bash
npm run build
npm run preview
```
