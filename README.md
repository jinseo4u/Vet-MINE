# Vet-MINE — MINE Score 2 Calculator

개 점액성 승모판 질환(MMVD)의 중증도를 **MINE Score 2**로 계산하는 정적 웹앱입니다. vet-calc와는 별개의 앱입니다.
`index.html`을 브라우저로 열거나 GitHub Pages에 올리면 바로 동작합니다.

## 파일
| 파일 | 내용 |
|---|---|
| `index.html` | 화면 (입력 / 결과 / 채점 기준) |
| `mine.js` | 채점 로직 (브라우저·Node 공용) |
| `test/` | 100회 테스트 |

## 채점 기준 (Vezzosi et al., JVIM 2025;39:e70215)
| 항목 | 1점 | 2점 | 3점 | 4점 |
|---|---|---|---|---|
| LA/Ao | < 1.70 | 1.70–1.90 | 1.91–2.50 | > 2.50 |
| LVIDDn | < 1.70 | 1.70–2.00 | 2.01–2.30 | > 2.30 |
| E-vel (m/s) | < 1.20 | 1.20–1.50 | > 1.50 | – |

- 총점: Mild 3–4, Moderate 5–6, Severe 7–10, Late-stage 11
- LVIDDn 입력 방식 선택: **LVIDd + 체중**(자동 계산, LVIDDn = LVIDd(cm) / 체중(kg)^0.294) 또는 **LVIDDn 직접 입력**
- 각 값은 소수점 둘째 자리로 반올림해 비교
- ACVIM B2 + Severe → "Advanced B2" (논문 제안)

## 테스트
```bash
node test/gen_cases.js        # 100개 입력 생성 (경계값 12개 포함, 고정 시드)
node test/run_app_vs_ref.js   # 앱 vs 논문 기준표 독립 구현
node test/compare.js          # + tistory 계산기 결과(test/tistory_results.json) 비교 → test/test_report.csv
node test/run_direct_lviddn.js # LVIDDn 직접 입력 100회 → test/test_report_lviddn_direct.csv
```
결과: 논문 기준표 100/100 일치 (LVIDDn 직접 입력도 100/100). tistory 계산기와는 98/100 일치. 다른 2건은 경계값 처리 차이입니다.
(tistory는 1.70, 1.20 같은 경계값을 낮은 점수로, LVIDDn 2.301처럼 반올림하면 2.30이 되는 값을 높은 점수로 처리)
