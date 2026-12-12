---
title: '[Security Issue] 1Password Backend Breach — Vaults Are Safe; 4 Things Admins Should Check Now'
description: 'On November 25, 1Password said an attacker used an employee''s corporate GitHub account to reach its backend and copied account details such as names and emails for some customers. Vaults and passwords are safe. What admins running 1Password should tell staff, and how to review your own GitHub organization''s token policy.'
pubDate: 'Nov 29 2026'
lang: 'en'
translation: 'hotissue-2026-11-1password-github-breach'
tags: ['security', 'hot-issue', '1password', 'github', 'phishing']
draft: false
---

> Scope: 1Password's notice of November 25, 2026 (rechecked November 29) and GitHub's official docs · Sources are at the end
>
> Affects: anyone using 1Password at work or at home, and anyone managing a company GitHub organization

<p class="aff-note">This post contains affiliate links; the blog may earn a commission on purchases at no extra cost to you. As an Amazon Associate I earn from qualifying purchases.</p>

**Short version:** The passwords in your 1Password vaults and the keys that protect them are **safe**, and 1Password says there's **nothing you need to change** in your account. What did leak, for some customers, is account information such as names, emails and last sign-in times. That means **phishing emails, texts and calls pretending to be 1Password invitations or account recovery** are likely. Admins, tell your staff today. This incident started with **one employee's GitHub account**, so it's also a good moment to review your own GitHub organization's personal access token (PAT) policy.

## What happened

- On **November 19**, 1Password began investigating signs that an attacker had taken over an employee's **corporate GitHub account**
- The attacker used it to **access source code** and **push malicious code** to backend services, which downloaded customer administrative data
- The attacker also copied source code from private repositories and got into the **CI/CD system**. 1Password says it has triggered a rotation of every internal credential that may have been exposed
- 1Password published its notice on **November 25** and says a **root cause analysis (RCA)** will follow in the coming weeks once the investigation is complete. When I checked again on November 29, the RCA wasn't out yet

## What leaked and what's safe

| Copied account information (some customers) | Safe |
|---|---|
| Names, sign-in emails | Vaults and the items in them |
| Account and user IDs, account creation and last sign-in times | The keys that protect vaults |
| Public keys, SRP protocol parameters (can't be used to sign in) | Account password and Secret Key (1Password doesn't store them) |
| Tokens in invitation, provisioning and account-recovery email links | Account recovery keys |
| Non-secret internal metadata such as version and file identifiers | 1Password apps and browser extensions |

The token in an invitation or recovery email can't open an account by itself. It only works together with an **SSO sign-in** or a **code sent to the registered email address**. As a precaution, 1Password lengthened that code from **six digits to ten alphanumeric characters**.

## What admins should check now

1. **Send staff a phishing heads-up** — "If you get an unexpected email, text or call mentioning 1Password, an invitation or account recovery, don't click the link. Open the app yourself or type the address." 1Password says it will **never ask for your account password or Secret Key**. Put that line in your notice.
2. **Don't order a company-wide password reset** — 1Password says nothing needs to change in your account. An "everyone reset your password" notice just makes it easier for look-alike phishing to slip in. Tell people that no reset is needed.
3. **If you use SCIM Bridge or Hosted Provisioning, look for the notification** — 1Password says the small number of users who had a pending invitation at the time were **notified directly**. Check whether you or those staff received that email. Report anything suspicious to support@1password.com.
4. **Review your own GitHub organization** — This incident started with a single employee's GitHub account. If you're an organization owner, check the settings below.

## Reviewing your GitHub token policy

In your GitHub organization, go to **Settings → Personal access tokens**. There are three things to look at.

- **Block classic tokens** — By default, **both classic and fine-grained tokens are allowed**. Classic tokens have **no required expiration** and aren't subject to admin approval. If you don't need them, you can stop them from accessing organization resources
- **Set a maximum lifetime** — The default maximum lifetime for fine-grained tokens is **366 days**. If you set something shorter, non-compliant tokens are blocked from organization resources, but the tokens themselves aren't revoked. Staff only find out when their API calls are rejected, so give them a heads-up first
- **Check the approval policy** — For fine-grained tokens, the default is **administrator approval required**. Make sure nobody has turned that off

It's also worth putting strong two-factor authentication, such as a hardware security key, on admin GitHub accounts. If you're shopping for one, take a look at <a href="https://www.amazon.com/s?k=yubikey+security+key&tag=thoysinc-20" target="_blank" rel="sponsored noopener">security keys like YubiKey</a>. Registering two, in case you lose one, saves a headache later.

## A note from me

Passwords here are set so they must be changed once 90 days have passed, no exceptions. And of course, you can't reuse the same password.

## Sources

- [1Password, Update on a security incident involving 1Password's backend systems](https://1password.com/blog/update-on-nov-2026-security-incident) — notice of 2026-11-25, rechecked 2026-11-29 (no RCA yet)
- [GitHub Docs, Setting a personal access token policy for your organization](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/setting-a-personal-access-token-policy-for-your-organization) — classic and fine-grained defaults, 366-day maximum lifetime, approval policy
