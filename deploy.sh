#!/usr/bin/env bash
# 브런치나인 마곡점 홈페이지 → GitHub Pages 배포
# 사용법:  ./deploy.sh [저장소이름]      (기본값: brunchnine)
# 전제:   저장소가 이미 만들어져 있어야 합니다. (gh 권한으로는 새 저장소 생성이 막혀 있음)
set -euo pipefail
cd "$(dirname "$0")"

OWNER="jinlove0516-lgtm"
REPO="${1:-brunchnine}"

if ! gh repo view "$OWNER/$REPO" >/dev/null 2>&1; then
  cat <<MSG
[안내] $OWNER/$REPO 저장소가 아직 없습니다.

1) https://github.com/new 에서
   - Repository name: $REPO
   - Public
   - Add a README file: 체크하지 않음
   을 만들고
2) 이 스크립트를 다시 실행하세요:  ./deploy.sh $REPO
MSG
  exit 1
fi

# 저장소 이름이 brunchnine 이 아니면 canonical/OG/sitemap 주소를 맞춰 준다
if [ "$REPO" != "brunchnine" ]; then
  grep -rl "jinlove0516-lgtm.github.io/brunchnine" . --exclude-dir=.git --exclude-dir=shots \
    | xargs sed -i "s#jinlove0516-lgtm.github.io/brunchnine#jinlove0516-lgtm.github.io/$REPO#g"
  git add -A && git commit -q -m "배포 주소를 $REPO 저장소에 맞춤" || true
fi

git remote remove origin 2>/dev/null || true
git remote add origin "https://github.com/$OWNER/$REPO.git"
git push -u origin main

# GitHub Pages 켜기 (main 브랜치 루트)
gh api -X POST "repos/$OWNER/$REPO/pages" \
  -f 'source[branch]=main' -f 'source[path]=/' >/dev/null 2>&1 || \
gh api -X PUT "repos/$OWNER/$REPO/pages" \
  -f 'source[branch]=main' -f 'source[path]=/' >/dev/null 2>&1 || true

echo "배포 요청 완료: https://$OWNER.github.io/$REPO/"
echo "1~3분 뒤 열립니다. 빌드 상태: gh api repos/$OWNER/$REPO/pages/builds/latest"
