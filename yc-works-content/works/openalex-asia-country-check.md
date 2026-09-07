---
title: "OpenAlex 92,470건 데이터 검증 자동화"
category: "자동화"
date: 2026-04-01
featured: false
order: 10
summary: "OpenAlex 학술 데이터셋 92,470건을 기존 엑셀의 저자국가 정보와 id 기준으로 일괄 매칭한 작업입니다. Pandas 벡터 연산으로 수만 건 규모에서도 5분 이내 처리 완료."
stack:
  - "Python"
  - "Pandas"
  - "데이터 매칭"
  - "엑셀 자동화"
client: "장** 고객"
metrics:
  - label: "처리 규모"
    value: "92,470건"
  - label: "처리 시간"
    value: "5분 이내"
---

OpenAlex 학술 데이터셋 92,470건을 기존 엑셀의 저자국가 정보와 id 기준으로 일괄 매칭한 작업입니다. 각 논문의 공저자 국가 목록에 아시아권 국가가 하나라도 포함되어 있으면 Y, 그렇지 않으면 N을 새 컬럼에 자동 추가하도록 처리했고, 수만 건 규모에서도 5분 이내에 끝나도록 Pandas 벡터 연산으로 최적화했습니다.
