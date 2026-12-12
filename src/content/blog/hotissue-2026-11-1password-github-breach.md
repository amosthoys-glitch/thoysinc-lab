---
title: '[보안 이슈] 1Password 백엔드 침해 — 금고는 안전, 관리자가 지금 확인할 4가지'
description: '1Password가 11월 25일, 직원의 회사 GitHub 계정을 통해 백엔드가 뚫려 일부 고객의 이름·이메일 등 계정 정보가 복사됐다고 밝혔어요. 금고와 비밀번호는 안전해요. 회사에서 1Password를 쓰는 관리자가 직원에게 알릴 것과, 우리 회사 GitHub 토큰 정책을 점검하는 방법을 정리했어요.'
pubDate: 'Nov 29 2026'
lang: 'ko'
translation: 'en/hotissue-2026-11-1password-github-breach'
tags: ['security', 'hot-issue', '1password', 'github', 'phishing']
draft: false
---

> 기준: 2026년 11월 25일 1Password 공지(11월 29일 다시 확인), GitHub 공식 문서 · 출처는 글 끝에 있어요
>
> 대상: 회사나 집에서 1Password를 쓰는 곳, 회사 GitHub 조직을 관리하는 곳

<p class="aff-note">이 글에는 제휴 링크가 있으며, 구매 시 블로그가 수수료를 받을 수 있습니다(가격은 같습니다). 아마존 어소시에이트로서 조건에 맞는 구매에서 수수료를 받습니다: <span lang="en">As an Amazon Associate I earn from qualifying purchases.</span></p>

**바쁘면 이것만:** 1Password 금고 안의 비밀번호와 금고를 지키는 키는 **안전해요**. 1Password도 계정에서 **바꿀 것은 없다**고 했어요. 대신 일부 고객의 이름·이메일·마지막 로그인 시각 같은 계정 정보가 복사됐어요. 그래서 앞으로 **1Password를 사칭한 초대·계정 복구 메일, 문자, 전화**가 올 수 있어요. 관리자는 직원에게 이 점을 오늘 알려 주세요. 이번 사고는 **직원 한 명의 GitHub 계정**에서 시작됐어요. 우리 회사 GitHub 조직의 개인 액세스 토큰(PAT) 정책도 이참에 한 번 보세요.

## 무슨 일인가요

- **11월 19일**, 1Password가 직원의 **회사 GitHub 계정**이 공격자 손에 들어간 정황을 조사하기 시작했어요
- 공격자는 그 계정으로 **소스 코드에 접근**했어요. 백엔드 서비스에 **악성 코드를 밀어 넣어** 고객 관리 데이터를 내려받았어요
- 비공개 저장소의 소스 코드를 복사했고, **CI/CD 시스템**에도 들어갔어요. 1Password는 노출됐을 수 있는 내부 자격 증명을 모두 교체하고 있다고 밝혔어요
- **11월 25일** 공지를 냈고, 조사가 끝나면 몇 주 안에 **원인 분석(RCA)** 을 따로 내겠다고 했어요. 11월 29일에 다시 열어 봤을 때도 RCA는 아직 없었어요

## 나간 것과 안전한 것

| 복사된 계정 정보(일부 고객) | 안전한 것 |
|---|---|
| 이름, 로그인 이메일 | 금고와 그 안의 항목 |
| 계정·사용자 ID, 계정 만든 날짜, 마지막 로그인 시각 | 금고를 지키는 키 |
| 공개 키, SRP 인증 값(이것만으로는 로그인 못 해요) | 계정 비밀번호, Secret Key(1Password가 저장하지 않아요) |
| 초대·프로비저닝·계정 복구 메일 링크에 든 토큰 | 계정 복구 키 |
| 내부 버전·파일 번호 같은 비밀 아닌 정보 | 1Password 앱과 브라우저 확장 |

초대·복구 메일의 토큰만으로는 계정에 들어갈 수 없어요. **SSO 로그인**이나 **등록된 이메일로 오는 코드**가 함께 있어야 해요. 1Password는 예방 차원에서 이 코드를 **숫자 6자리에서 영문·숫자 10자리**로 늘렸어요.

## 관리자가 지금 확인할 것

1. **직원에게 피싱 안내 보내기** — "1Password, 초대, 계정 복구를 언급하는 예상 밖 메일·문자·전화는 링크를 누르지 말고, 앱을 직접 열거나 주소를 직접 쳐서 들어가세요." 1Password는 **계정 비밀번호나 Secret Key를 절대 묻지 않는다**고 했어요. 이 한 줄을 안내문에 꼭 넣으세요.
2. **비밀번호를 한꺼번에 바꾸라고 하지 않기** — 1Password는 계정에서 바꿀 것이 없다고 했어요. "전원 비밀번호 교체" 공지를 내면 그 틈에 비슷한 피싱 메일이 섞여 들어오기 쉬워요. 필요 없다는 것도 같이 알려 주세요.
3. **SCIM Bridge·Hosted Provisioning을 쓰면 통지 메일 확인** — 사고 당시 초대를 받고 아직 수락 전이던 소수의 사용자는 1Password가 **따로 통지**했다고 해요. 관리자와 해당 직원이 그런 메일을 받았는지 확인하세요. 수상한 것은 support@1password.com 으로 알리라고 했어요.
4. **우리 회사 GitHub 조직 점검** — 이번 일은 직원 GitHub 계정 하나에서 시작됐어요. 조직 소유자라면 아래를 확인해 보세요.

## 우리 회사 GitHub 토큰 정책 점검

GitHub 조직 **Settings → Personal access tokens**에서 세 가지를 볼 수 있어요.

- **classic 토큰 막기** — 기본값은 classic 토큰과 fine-grained 토큰 **둘 다 허용**이에요. classic 토큰은 **만료 기한이 필수가 아니고**, 관리자 승인 대상도 아니에요. 쓰지 않는다면 조직 리소스에 접근하지 못하게 막을 수 있어요
- **최대 수명 정하기** — fine-grained 토큰의 기본 최대 수명은 **366일**이에요. 더 짧게 정하면 기준에 안 맞는 토큰은 조직 리소스에 접근이 막혀요. 다만 토큰 자체가 취소되지는 않아요. 직원은 API 호출이 거절될 때 알게 되니까 미리 알려 두세요
- **승인 정책 확인** — fine-grained 토큰은 기본값이 **관리자 승인 필요**예요. 누가 이 설정을 끄지 않았는지 확인하세요

관리자 GitHub 계정에는 하드웨어 보안 키 같은 강한 2단계 인증을 붙여 두는 것도 좋아요. 키를 고를 때는 <a href="https://www.amazon.com/s?k=yubikey+security+key&tag=thoysinc-20" target="_blank" rel="sponsored noopener">YubiKey 같은 보안 키</a>를 둘러보세요. 하나를 잃어버릴 때를 생각해 두 개를 등록해 두는 편이 마음 편해요.

## 운영자 한마디

비밀번호는 90일이 지나면 무조건 바꾸게 설정되어 있어요. 당연히 같은 비밀번호는 다시 쓸 수 없고요.

## 출처

- [1Password, Update on a security incident involving 1Password's backend systems](https://1password.com/blog/update-on-nov-2026-security-incident) — 2026-11-25 공지, 2026-11-29 다시 확인(RCA 아직 없음)
- [GitHub Docs, Setting a personal access token policy for your organization](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/setting-a-personal-access-token-policy-for-your-organization) — classic·fine-grained 토큰 기본값, 최대 수명 366일, 승인 정책
- 함께 보면 좋은 글: 집에서 받는 사칭 문자는 미국살이 노트의 [사기 문자 구별법 글](https://life.thoysinc.com/scam-text-messages-usa/)에 정리했어요
