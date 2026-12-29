# 실제소유자 확인 안내 교육자료

은행 직원용 자금세탁방지 업무지식 팜플릿(PPT)을 만드는 프로젝트다.
주제는 "고객확인 시 실제소유자 확인 안내"이고, 전북은행 마스코트 제이비와 씨드를 사용한다.

## 소통

- 한국어로, 결과부터 짧게 답한다.
- 사용자가 요청한 항목만 넣는다. 보충 설명은 발표자 노트에 쓴다.
- 여러 쪽 자료는 예상 쪽수와 구성을 먼저 보여 주고 승인을 받은 뒤 만든다.

## 파일 위치

기준 폴더는 GitHub 저장소에서는 저장소 루트, Claude 프로젝트에서는 `/mnt/project-files/`다. 두 곳의 폴더 구조는 같다.

| 경로 | 내용 |
|---|---|
| `aml-education/실제소유자_확인_업무자료.md` | 내용 정리본. **내용 작업은 이 파일부터 읽는다.** ⭐는 사용자가 원본에 표시한 부분 |
| `TPAC*.pdf` | 원본 교재(662쪽). 저장소에는 없고 Claude 프로젝트에만 있다. 관련 부분은 책 387~401쪽, PDF로는 397~411쪽 |
| `aml-education/*.pptx` | 결과물. 워터폴은 버전 번호가 가장 높은 파일이 최신 |
| `aml-education/ppt-source/` | 제작 코드: 바로 아래는 8쪽 팜플릿, `one-page/`는 1장 표, `waterfall/`은 워터폴 |
| `jbbank-mascot/` | 마스코트 이미지(투명 PNG) 3개 |

## 내용 규칙

- 근거는 특정금융정보법, 같은 법 시행령 제10조의5, 교재 순으로 확인한다. 법령, 금액, 시행일은 작업할 때마다 최신인지 확인한다.
- 실제소유자는 항상 자연인이다. 주주가 법인이면 그 법인을 실제소유자로 적지 않고 사람까지 추적한다.
- 확인 순서: 면제 대상 여부 → 1단계 25% 이상 지분 → 2단계 최대 지분 주주, 임원 등의 과반수를 선임한 주주, 사실상 지배자 → 3단계 대표자. 앞 단계에서 확인할 수 없을 때만 내려간다.
- 면제 대상은 국가·지방자치단체, 공공단체, 사업보고서 제출대상법인, 다른 금융회사 등이다. 가상자산사업자와 카지노사업자 등은 면제에서 제외된다. 이름이 아니라 증빙으로 판단한다.
- "할 수 있다"를 "해야 한다"로 바꾸지 않는다.
- 은행 내규는 받지 못했다. 추측하지 말고 "내규를 따릅니다"라고 쓴다. 예: 추적 중 상장회사가 나왔을 때의 전산 입력 방법.
- 2026년 8월 개정 중 고객확인 부분은 2027년 2월경 시행 예정이다. 배포 전에 다시 확인한다.
- 예시에는 가상의 이름만 쓴다. 실제 고객 정보는 넣지 않는다.

## 디자인 규칙

- A4, 맑은 고딕. 본문 12pt 이상, 여백 0.5인치 이상.
- 색: 네이비 17386F(제목, 1단계), 파랑 2F6FC4(2단계), 하늘 EAF3FE(3단계), 코랄 D8405C(강조), 노랑 F2C230(번호), 초록 4F7A3A와 연두 E9F2CB(결과), 본문 22304A.
- 파란 새 = 제이비, 연두색 작은 친구 = 씨드. 비율, 모양, 색을 바꾸지 않는다.
- 글자, 표, 도형은 PowerPoint에서 고칠 수 있게 만든다.
- `create-aml-ppt` 스킬이 있으면 제작할 때 사용한다.

## PPT 제작

pptxgenjs로 만들고, Claude의 pptx 스킬 스크립트(`/mnt/skills/public/pptx/scripts`)를 쓴다.
`r.sh`에는 예전 작업 폴더(`/tmp/deck`) 경로가 들어 있으므로 아래 순서로 직접 실행한다.

```bash
D=/mnt/project-files   # 저장소에서는 저장소 루트의 절대 경로
S=/mnt/skills/public/pptx/scripts
mkdir -p /tmp/aml && cd /tmp/aml
cp $D/aml-education/ppt-source/waterfall/build_v0.6.js build.js   # 최신 버전으로 바꾼다
cp $D/aml-education/ppt-source/waterfall/lang.py .
cp $D/jbbank-mascot/제이비_손흔들기.png jb.png
cp $D/jbbank-mascot/제이비_미술관안내원.png cu.png
cp $D/jbbank-mascot/씨드_기본.png sd.png
npm install pptxgenjs
export NODE_PATH=$PWD/node_modules                                # 테마 스크립트가 라이브러리를 찾는 데 필요
node build.js && python3 lang.py                                 # deck.pptx 생성, 언어를 한국어로 지정
python3 $S/office/validate.py deck.pptx
python3 $S/office/soffice.py --headless --convert-to pdf deck.pptx
pdftoppm -jpeg -r 110 deck.pdf s                                 # 모든 쪽을 눈으로 확인
```

미리보기는 맑은 고딕이 아닌 대체 글꼴로 나온다. 한글과 숫자 사이가 벌어져 보이는 것은 미리보기 현상이다.

## 저장

- 파일명에 버전을 붙이고(`..._v0.6.pptx`), 고칠 때마다 0.1씩 올린다. 이전 버전은 지우지 않는다.
- 제작 코드도 같은 버전으로 `ppt-source/`에 저장한다(`build_v0.6.js`).

## 주의

- 교재 PDF는 시중에 판매되는 저작물이므로 공개 저장소나 외부에 올리지 않는다.
- 마스코트가 들어간 자료를 배포하려면 은행 담당 부서의 사용 승인이 필요하다.
