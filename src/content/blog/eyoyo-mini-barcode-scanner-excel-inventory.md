---
title: 'Eyoyo 미니 바코드 스캐너 후기 — 재고 정리할 때 엑셀에 바로 입력'
description: '회사에서 들어온 상자 재고를 정리할 때 Amazon에서 산 Eyoyo 미니 1D 바코드 스캐너(EY-009L)를 써요. 바코드를 읽으면 엑셀 칸에 바로 글자로 들어가서 정말 편해요. Eyoyo 공식 사양, 앞자리 0이 사라지지 않게 엑셀을 텍스트로 맞추는 법(Microsoft 안내)까지 정리했어요.'
pubDate: 'Dec 03 2026'
lang: 'ko'
translation: 'en/eyoyo-mini-barcode-scanner-excel-inventory'
heroImage: '../../assets/eyoyo/eyoyo-scanner.jpg'
tags: ['barcode-scanner', 'eyoyo', 'excel', 'inventory', 'amazon-review']
draft: false
---

<p class="aff-note">이 글에는 제휴 링크가 있으며, 구매 시 블로그가 수수료를 받을 수 있습니다(가격은 같습니다). 아마존 어소시에이트로서 조건에 맞는 구매에서 수수료를 받습니다: <span lang="en">As an Amazon Associate I earn from qualifying purchases.</span></p>

**바쁘면 이것만:** 회사에서 들어온 상자 재고를 정리할 때 **Eyoyo 미니 1D 바코드 스캐너**를 써요. Amazon에서 사서 쓰고 있는데, **엑셀에서 바코드를 읽어서 텍스트로 바꾸는 작업이 너무 편해요.** 다만 이 모델은 **1D 바코드만** 읽어요. QR 코드나 휴대폰 화면 속 바코드는 못 읽어요. 엑셀에서는 바코드 칸을 **미리 텍스트 형식으로** 맞춰 두면 앞자리 0이 사라지지 않아요.

## 왜 이 스캐너를 썼나

일하면서 인벤토리 작업을 할 때 쓰려고 Amazon에서 샀어요. 회사에 상자가 들어오면 라벨의 바코드를 하나씩 엑셀에 적어야 하는데, 손으로 숫자를 치는 대신 스캐너로 읽으면 바로 칸에 들어가요. 써 보니 정말 편해요.

![회사에서 들어온 상자 라벨의 바코드를 Eyoyo 스캐너로 읽는 모습. 라벨 내용은 가렸어요](../../assets/eyoyo/eyoyo-scanning-box.jpg)

## Eyoyo 공식 사양으로 보면

Eyoyo 미국 공식 사이트의 상품 페이지(모델 **EY-009L**)에 나온 내용이에요. 이 페이지의 Amazon 버튼이 제가 산 상품과 같은 Amazon 상품으로 연결돼요.

- **연결 3가지:** 2.4G 무선(USB 동글), 블루투스, USB 유선 중에서 골라 쓸 수 있어요
- **거리:** 막힌 곳이 없으면 2.4G 무선은 최대 30m, 블루투스는 최대 50m예요. 벽 같은 장애물이 있으면 각각 15m, 20m예요
- **무게:** 35g이에요. 주머니에 들어가는 크기예요
- **배터리:** 650mAh예요. 2시간 충전하면 5시간 동안 계속 읽을 수 있고, 대기는 최대 30일이에요
- **읽는 바코드:** UPC/EAN, Code 39, Code 93, Code 128, Codabar, Interleaved 2 of 5 같은 1D 바코드예요
- **저장 모드:** 컴퓨터와 떨어져 있어도 읽은 바코드를 스캐너 안에 저장해 두는 모드가 있어요. 10만 개 넘게 저장할 수 있다고 해요
- **지원 기기:** Windows, Mac OS, Linux 컴퓨터와 Android, iOS 기기예요
- **설정:** 소리와 진동을 끌 수 있고, 읽은 값 앞뒤에 글자를 붙이거나 TAB, Enter 같은 키를 붙이도록 바꿀 수 있어요
- **상자 구성(공식 페이지 기준):** 스캐너, USB 충전 케이블, 2.4G USB 동글, 설명서예요

## 좋았던 점

- **엑셀 입력이 너무 편해요.** 바코드를 읽으면 엑셀 칸에 바로 글자로 들어가서, 숫자를 하나하나 치지 않아도 돼요
- **재고 정리가 빨라져요.** 상자가 많이 들어오는 날에도 라벨을 읽기만 하면 돼요

## 알아 둘 점 (공식 안내)

- **1D 바코드만 읽어요.** Eyoyo 공식 페이지에 2D 코드(QR 등)는 읽을 수 없다고 나와 있어요
- **화면 속 바코드도 못 읽어요.** 휴대폰이나 모니터에 띄운 1D 바코드는 읽지 못한다고 해요. 종이 라벨용이라고 생각하면 돼요
- QR 코드까지 읽어야 한다면 2D 스캐너를 따로 찾아보세요

## 엑셀에서 바코드가 바뀌지 않게 (Microsoft 안내)

스캐너가 읽은 바코드는 키보드로 친 것처럼 칸에 들어가요. 그래서 엑셀이 숫자로 알아서 바꿔 버리는 일이 생길 수 있어요. Microsoft 지원 문서 「Keeping leading zeros and large numbers」에 나온 내용이에요.

- 엑셀은 숫자 **앞자리의 0을 지워요.** Microsoft도 상품 코드(product code)를 예로 들어요. 0으로 시작하는 바코드는 0이 빠진 채로 저장돼요
- **긴 숫자는 과학 표기(1.23E+15 같은 모양)** 로 바뀔 수 있어요
- 엑셀 숫자는 **15자리까지만** 정확해요. 16번째 자리부터는 0으로 바뀌어요

이렇게 하면 막을 수 있어요.

1. **바코드 칸을 먼저 텍스트로 맞춰요.** 열을 고르고 **Ctrl+1** → **Number** 탭 → **Text**를 누르세요. 이미 들어간 값은 그대로이고, **이후에 들어오는 값부터** 텍스트로 저장돼요. 그래서 스캔하기 전에 해 두는 게 좋아요
2. 한 칸만 급할 때는 값 앞에 **작은따옴표(')** 를 붙이면 텍스트로 들어가요
3. Microsoft 365와 Excel 2024에는 **자동 데이터 변환(Automatic Data Conversions)** 설정이 있어서, 앞자리 0을 지우는 동작 같은 것을 끌 수 있어요

## 한눈에 정리

- Eyoyo 미니 1D 스캐너(EY-009L): **2.4G 무선·블루투스·USB 유선**, 35g, 650mAh
- 회사 재고 정리에 쓰니 **엑셀 입력이 정말 편해요**
- **1D 종이 바코드 전용**이에요. QR 코드와 화면 속 바코드는 못 읽어요
- 엑셀은 스캔 전에 바코드 열을 **텍스트**로 맞춰 두기

제가 쓰는 스캐너는 Amazon에서 볼 수 있어요. <a href="https://www.amazon.com/dp/B07YV47J6W?tag=thoysinc-20" target="_blank" rel="sponsored noopener">Eyoyo 미니 1D 블루투스 바코드 스캐너 보기</a>

## 확인한 출처

- [Eyoyo 공식 상품 페이지 — Eyoyo Mini 1D Bluetooth Barcode Scanner (EY-009L)](https://www.eyoyousa.com/eyoyo-mini-1d-bluetooth-barcode-scanner-3-in-1-bluetooth-amp-usb-wired-amp-24g-wireless-barcode-reader-portable-bar-code-scanning-work-with-windows-android-ios-tablets-or-computers-p00189p1.html) — 연결 방식, 거리, 무게, 배터리, 지원 바코드, 저장 모드, 1D 전용·화면 스캔 불가, 상자 구성. 페이지의 Amazon 버튼이 ASIN B07YV47J6W로 연결됨 (2026-12-03 확인)
- [Microsoft Support — Keeping leading zeros and large numbers](https://support.microsoft.com/en-us/excel/keeping-leading-zeros-and-large-numbers) — 앞자리 0 삭제, 과학 표기, 15자리 정밀도, 텍스트 형식과 작은따옴표, 자동 데이터 변환 설정 (2026-12-03 확인)
