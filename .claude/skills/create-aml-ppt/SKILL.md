---
name: "create-aml-ppt"
description: "자금세탁방지(AML) 등 은행 업무지식을 제이비·씨드 마스코트가 있는 A4 팜플릿 PPT로 만들거나 고칠 때 사용. \"팜플릿 PPT\", \"교육자료 PPT\", \"워터폴로\", \"1장으로\" 같은 요청에 적용."
---

# 업무지식 팜플릿 PPT 만들기

은행 직원이 바로 읽고 쓰는 A4 팜플릿을 편집 가능한 .pptx로 만든다. 답변과 자료는 한국어로 쓴다.
pptx 스킬이 있으면 먼저 읽는다. 이 문서와 다르면 디자인은 이 문서를, 파일 제작 규칙은 pptx 스킬을 따른다.

## 1. 자료 확인

1. 사용자가 준 원본(PDF 등)과 이미 만든 정리본을 먼저 읽는다. 정리본이 없고 원본이 길면 관련 부분만 Markdown으로 정리하고 쪽수를 적는다. 사용자가 표시한 형광펜 부분을 우선한다.
2. 법령, 금액, 비율, 시행일은 최신 내용을 웹에서 확인한다. 교재와 다르면 사용자에게 알린다.
3. 은행 내규가 없으면 추측하지 않는다. 화면에는 "내규를 따릅니다"라고 쓰고, 답변에서 확인이 필요하다고 알린다.
4. "할 수 있다"(재량)를 "해야 한다"(의무)로 바꾸지 않는다. 예외와 제외 대상을 빠뜨리지 않는다.
5. 예시의 인명과 회사명은 가상으로 쓰고, 노트에 가상 사례라고 적는다.

## 2. 형식 고르기

| 용도 | 형식 | 용지 |
|---|---|---|
| 교육, 전체 설명 | 여러 쪽(표지, 개념, 순서, 사례, 서류, 예외, 점검표) | A4 세로 |
| 한눈에 보는 요약 | 1장 표(구분, 항목, 확인할 내용) | A4 세로 |
| 영업점에서 순서대로 확인 | 1장 워터폴(단계 카드 + 판단 기준) | A4 가로 |

- 사용자가 형식을 말했으면 그대로 따른다. 말하지 않았으면 용도로 고르고, 고른 이유를 한 줄로 알린다.
- 여러 쪽이면 예상 쪽수와 쪽별 제목을 먼저 보여 주고 승인을 받은 뒤 만든다. 1장이면 바로 만든다.
- 사용자가 "다른 항목은 넣지 마"라고 하면 요청한 항목만 넣는다. 보충 설명은 발표자 노트로 보낸다.

## 3. 디자인

- 글꼴: 맑은 고딕(`Malgun Gothic`) 하나만 쓴다.
- 색은 역할을 고정한다.

| 역할 | 색 | 역할 | 색 |
|---|---|---|---|
| 제목, 1단계 | 네이비 17386F | 강조, 아래로 이동, 판단 기준 | 코랄 D8405C |
| 2단계, 표 머리 | 파랑 2F6FC4 | 번호, 정답 | 노랑 F2C230 |
| 3단계, 옅은 배경 | 하늘 EAF3FE | 해당 있음, 결과 | 초록 4F7A3A, 연두 E9F2CB |
| 본문 | 22304A | 출처 | 회색 5B6B85 |

- 글자 크기: 제목 24~42pt, 소제목 15~19pt, 본문 12~14pt 이상. 출처만 9~11pt. 넘치면 글자를 줄이기 전에 문장을 줄인다.
- 여백은 0.5인치 이상. 제목 밑줄과 장식용 색 띠는 넣지 않는다.
- 한 카드에는 한 가지 판단만 넣는다. 핵심어만 굵게 하고, 문장은 짧은 존댓말로 쓴다.
- 워터폴: 카드를 단계마다 오른쪽 아래로 옮긴다. 해당하면 오른쪽 초록 화살표로 결과에, 해당하지 않으면 아래 코랄 화살표로 다음 단계에 간다. 면제처럼 먼저 볼 조건은 1단계 위에, 판단 기준은 맨 아래에 둔다.

## 4. 마스코트

- 파란 새(붉은 앞머리) = 제이비. 연두색 작은 친구 = 씨드.
- 이미지는 `/mnt/project-files/jbbank-mascot/`에서 찾는다: `제이비_손흔들기.png`(342×397), `제이비_미술관안내원.png`(186×217), `씨드_기본.png`(156×192). 폴더가 없으면 사용자에게 파일을 요청하고, 그동안 마스코트 없이 만든다. 비슷한 그림을 새로 그리지 않는다.
- 비율, 모양, 색을 바꾸지 않는다. 글이나 카드와 겹치지 않게 빈 곳에 둔다.
- 300dpi 인쇄에서 선명한 폭은 순서대로 약 2.9cm, 1.6cm, 1.3cm다. 더 크게 넣으면 인쇄가 흐려질 수 있다고 알린다.
- 배포 전에 은행 담당 부서의 마스코트 사용 승인이 필요하다고 처음 전달할 때 한 번 알린다.

## 5. 제작

pptxgenjs로 만든다. 도형, 표, 글자는 모두 PowerPoint에서 고칠 수 있게 넣고, 화면 전체를 이미지로 넣지 않는다. 아래 코드를 `build.js`로 저장하고 `STEPS`와 글을 바꾼다. 실행되는 최소 워터폴 예제다.

```js
const P = require('pptxgenjs');
const { applyTheme } = require('/mnt/skills/public/pptx/scripts/apply_theme.js');
const fs = require('fs');
const FONT = 'Malgun Gothic';
const THEME = { name: 'JB Seed', headFontFace: FONT, bodyFontFace: FONT, colors: {
  dk1: '22304A', lt1: 'FFFFFF', dk2: '17386F', lt2: 'EAF3FE', accent1: '2F6FC4', accent2: 'D8405C',
  accent3: 'F2C230', accent4: 'E9F2CB', accent5: '4F7A3A', accent6: '5B6B85', hlink: '2F6FC4', folHlink: '5B6B85' } };
const p = new P();
p.defineLayout({ name: 'A4L', width: 11.69, height: 8.27 }); // 세로는 8.27 x 11.69
p.layout = 'A4L';
p.theme = { headFontFace: FONT, bodyFontFace: FONT };
p.title = '확인 순서'; // 문서 제목으로 바꾼다
const C = p.SchemeColor, INK = C.text1, WH = C.background1, NAVY = C.text2, SKY = C.background2,
  BLUE = C.accent1, RED = C.accent2, YEL = C.accent3, LIME = C.accent4, GRN = C.accent5;
const ph = (name, type, y, h, o) => ({ placeholder: { options: { name, type, x: 0.5, y, w: 9.2, h, margin: 0, align: 'left', valign: 'middle', ...o }, text: '' } });
p.defineSlideMaster({ title: 'WATERFALL', background: { color: WH }, objects: [
  ph('title', 'title', 0.4, 0.6, { fontSize: 28, bold: true, color: NAVY }),
  ph('sub', 'body', 1.03, 0.35, { fontSize: 14, color: INK })] });
p.addSection({ title: '확인 순서' });
const s = p.addSlide({ masterName: 'WATERFALL', sectionTitle: '확인 순서' });
s.addText('제목을 넣습니다', { placeholder: 'title' });
s.addText('1단계부터 확인하고, 해당자가 없을 때만 내려갑니다.', { placeholder: 'sub' });

const box = (x, y, w, h, f, name, line) => s.addShape(p.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.12, fill: { color: f }, line: line ? { color: line, width: 1.75 } : { type: 'none' }, objectName: name });
const tx = (t, x, y, w, h, o = {}) => s.addText(t, { x, y, w, h, margin: 0, isTextBox: true, fontSize: 13, color: INK, align: 'left', valign: 'middle', ...o });
const arrow = (dir, x, y, w, h, f) => s.addShape(p.ShapeType[dir], { x, y, w, h, fill: { color: f }, line: { type: 'none' }, objectName: '화살표' });
const img = (file, ratio, x, y, h, alt) => { if (fs.existsSync(file)) s.addImage({ path: file, x, y, w: h * ratio, h, altText: alt, objectName: alt }); };

const SW = 6.0, SH = 1.12;
const STEPS = [
  { x: 0.5, y: 1.6, f: NAVY, c: WH, t: '1단계 기준', b: '짧은 설명' },
  { x: 2.0, y: 3.08, f: BLUE, c: WH, t: '2단계 기준', b: '짧은 설명' },
  { x: 3.5, y: 4.56, f: SKY, c: NAVY, t: '3단계 기준', b: '짧은 설명' }];
STEPS.forEach((r, i) => {
  const last = i === STEPS.length - 1;
  box(r.x, r.y, SW, SH, r.f, `${i + 1}단계 카드`);
  s.addText([{ text: String(i + 1), options: { fontSize: 26, bold: true, breakLine: true } }, { text: '단계', options: { fontSize: 11, bold: true } }],
    { shape: p.ShapeType.ellipse, x: r.x + 0.17, y: r.y + 0.1, w: 0.92, h: 0.92, fill: { color: last ? NAVY : YEL }, color: last ? WH : NAVY, align: 'center', valign: 'middle', margin: 0, objectName: `${i + 1}단계 번호` });
  tx(r.t, r.x + 1.27, r.y + 0.17, SW - 1.4, 0.4, { fontSize: 19, bold: true, color: r.c });
  tx(r.b, r.x + 1.27, r.y + 0.59, SW - 1.4, 0.4, { color: last ? INK : WH, valign: 'top' });
  arrow('rightArrow', r.x + SW + 0.08, r.y + 0.39, 0.36, 0.34, GRN);
  const px = r.x + SW + 0.52, pw = Math.min(2.05, 11.19 - px);
  box(px, r.y + 0.13, pw, 0.86, LIME, `${i + 1}단계 결과`);
  tx('해당하면 결과', px, r.y + 0.13, pw, 0.86, { align: 'center', bold: true, color: GRN, fontSize: 14 });
  if (!last) {
    const ax = STEPS[i + 1].x + 0.43;
    arrow('downArrow', ax, r.y + SH + 0.03, 0.4, 0.3, RED);
    tx('확인할 수 없으면', ax + 0.55, r.y + SH, 3.2, 0.36, { bold: true, color: RED });
  }
});
s.addText('판단\n기준', { shape: p.ShapeType.roundRect, rectRadius: 0.12, x: 0.5, y: 5.95, w: 1.0, h: 1.8, fill: { color: RED }, color: WH, bold: true, fontSize: 20, align: 'center', valign: 'middle', margin: 0, objectName: '판단 기준' });
box(1.65, 5.95, 9.54, 1.8, WH, '판단 기준 내용', RED);
tx([{ text: '예외 상황', options: { bold: true, color: RED, fontSize: 15, breakLine: true } }, { text: '이렇게 판단합니다.', options: { fontSize: 17 } }], 1.85, 6.1, 9.1, 1.5, { valign: 'top' });
const M = '/mnt/project-files/jbbank-mascot/';
img(M + '제이비_손흔들기.png', 342 / 397, 9.9, 0.2, 1.33, '손을 흔드는 제이비');
img(M + '씨드_기본.png', 156 / 192, 1.6, 4.6, 1.0, '걸어가는 씨드');
s.addNotes('읽는 순서, 보충 설명, 예외, 근거 조문과 교재 쪽수를 적습니다.');
(async () => { await p.writeFile({ fileName: 'deck.pptx' }); await applyTheme('deck.pptx', THEME); })();
```

- 여러 쪽: `defineSlideMaster`로 표지와 본문 레이아웃을 따로 만들고, 본문에 쪽번호를 넣는다. 제목 위치와 크기는 모든 본문 쪽에서 같게 한다.
- 1장 표: `addTable`을 쓰고 `w`, `colW`, `rowH`를 지정한다. 같은 구분은 `rowspan`으로 합치고 가로줄은 옅게 한다.
- 모든 쪽에 발표자 노트를 넣는다. 근거 조문과 교재 쪽수를 적는다.

`build.js`가 있는 폴더에서 아래를 실행한다. `NODE_PATH`는 테마 스크립트가 라이브러리를 찾는 데 필요하다. 가운데 Python 코드는 글자 언어를 한국어로 바꾼다.

```bash
S=/mnt/skills/public/pptx/scripts
export NODE_PATH="$PWD/node_modules:$(npm root -g)"
node -e "require('pptxgenjs')" 2>/dev/null || npm install pptxgenjs
node build.js
python3 - <<'PY'
import zipfile, shutil
with zipfile.ZipFile('deck.pptx') as i, zipfile.ZipFile('ko.pptx', 'w', zipfile.ZIP_DEFLATED) as o:
    for n in i.infolist():
        b = i.read(n.filename)
        if n.filename.startswith('ppt/slide') and n.filename.endswith('.xml'):
            b = b.replace(b' altLang="en-US"', b'').replace(b'lang="en-US"', b'lang="ko-KR" altLang="en-US"')
        o.writestr(n, b)
shutil.move('ko.pptx', 'deck.pptx')
PY
python3 $S/office/validate.py deck.pptx
python3 $S/office/soffice.py --headless --convert-to pdf deck.pptx
rm -f s-*.jpg && pdftoppm -jpeg -r 110 deck.pdf s
```

## 6. 검수

1. `validate.py`가 통과해야 한다.
2. 모든 쪽의 이미지를 직접 열어 글자 넘침, 겹침, 잘림, 줄바꿈으로 끊긴 단어, 마스코트 위치를 본다. 고친 뒤에는 고친 쪽을 다시 본다.
3. 미리보기에는 맑은 고딕이 없어 다른 글꼴로 나온다. 한글이 깨지면 한글 글꼴(Noto Sans CJK KR)을 설치한다. 한글과 숫자, 문장부호 사이가 벌어져 보이는 것은 미리보기 현상이므로 원문에 공백이 없는지만 확인한다. 글상자 폭은 10%쯤 여유를 둔다.
4. 화면의 숫자, 조건, 제외 대상을 원본과 한 번 더 대조한다.

## 7. 저장과 전달

- 파일명은 `주제_형식_v0.1.pptx`처럼 버전을 붙인다. 고칠 때마다 0.1씩 올리고 이전 파일은 남긴다. 사용자가 버전을 정하면 그대로 쓴다.
- 프로젝트에서는 `/mnt/project-files/aml-education/`에 저장하고, 제작 코드는 `ppt-source/` 아래에 같은 버전으로 보관한다. 이 폴더가 없으면 그 환경의 결과물 폴더를 쓴다.
- 수정 요청은 최신 버전의 제작 코드에서 시작한다. 사용자가 PowerPoint에서 직접 고친 파일을 주면 그 파일을 수정한다.
- 답변에는 파일을 첨부하고, 바뀐 점과 사용자가 확인할 점만 짧게 적는다. 실제 PowerPoint에서 열어 보지 않았다면 그렇게 말한다.