---
title: 'Eyoyo Mini Barcode Scanner Review — Scanning Inventory Straight into Excel'
description: 'I use an Eyoyo Mini 1D barcode scanner (EY-009L), bought on Amazon, when sorting incoming boxes into inventory at work. A scan goes straight into an Excel cell as text, which makes the job so much easier. Here are the official Eyoyo specs and how to set Excel to Text so leading zeros are not lost (per Microsoft).'
pubDate: 'Dec 03 2026'
lang: 'en'
translation: 'eyoyo-mini-barcode-scanner-excel-inventory'
heroImage: '../../../assets/eyoyo/eyoyo-scanner.jpg'
tags: ['barcode-scanner', 'eyoyo', 'excel', 'inventory', 'amazon-review']
draft: false
---

<p class="aff-note">This post contains affiliate links; the blog may earn a commission on purchases at no extra cost to you. As an Amazon Associate I earn from qualifying purchases.</p>

**Short version:** I use an **Eyoyo Mini 1D barcode scanner** when sorting incoming boxes into inventory at work. I bought it on Amazon, and **reading barcodes into Excel as text is so easy with it.** Keep in mind this model reads **1D barcodes only**. It cannot read QR codes or barcodes shown on a phone screen. In Excel, set the barcode column to **Text before you scan** so leading zeros are not dropped.

## Why I use this scanner

I bought it on Amazon for inventory work at my job. When boxes come in, the barcode on each label has to go into Excel. Instead of typing the numbers by hand, I scan them and they land right in the cell. It has been really convenient.

![Scanning the barcode on the label of an incoming box at work with the Eyoyo scanner. The label details are blurred](../../../assets/eyoyo/eyoyo-scanning-box.jpg)

## The official specs

From the product page (model **EY-009L**) on Eyoyo's official US site. The Amazon button on that page links to the same Amazon listing I bought from.

- **Three connection modes:** 2.4G wireless (USB dongle), Bluetooth, or USB wired
- **Range:** up to 30 m (98 ft) on 2.4G and up to 50 m (164 ft) on Bluetooth with no obstacles; 15 m (49 ft) and 20 m (66 ft) with obstacles such as walls
- **Weight:** 35 g (1.23 oz), pocket size
- **Battery:** 650 mAh. A 2-hour charge gives 5 hours of continuous scanning, with up to 30 days of standby
- **Barcodes:** 1D codes such as UPC/EAN, Code 39, Code 93, Code 128, Codabar and Interleaved 2 of 5
- **Storage mode:** it can store scans inside the scanner when you are away from the computer, more than 100,000 barcodes per Eyoyo
- **Devices:** Windows, Mac OS and Linux computers, plus Android and iOS devices
- **Settings:** sound and vibration can be turned off, and you can add a prefix or suffix or keys such as TAB or Enter to each scan
- **In the box (per the official page):** scanner, USB charging cable, 2.4G USB dongle and manual

## What I liked

- **Excel entry is so easy.** A scan goes straight into the cell as text, so there is no typing digits one by one
- **Inventory goes faster.** Even on days when many boxes arrive, I just scan the labels

## Good to know (per Eyoyo)

- **1D barcodes only.** Eyoyo's page says it cannot scan 2D codes such as QR codes
- **No on-screen barcodes.** It cannot read 1D barcodes shown on a phone or monitor, so think of it as a scanner for paper labels
- If you also need QR codes, look for a 2D scanner instead

## Keeping barcodes intact in Excel (per Microsoft)

A scanner types the barcode into the cell as if it came from a keyboard, so Excel may convert it to a number on its own. From the Microsoft support article "Keeping leading zeros and large numbers":

- Excel **removes leading zeros.** Microsoft lists product codes as an example, so a barcode that starts with 0 is saved without it
- **Large numbers can turn into scientific notation**, like 1.23E+15
- Excel keeps only **15 digits of precision**; digits after the 15th become zero

How to prevent it:

1. **Set the barcode column to Text first.** Select the column, press **Ctrl+1**, open the **Number** tab and choose **Text**. Values already entered stay as they are; only **values entered afterward** are stored as text, so do this before you scan
2. For a single cell, type an **apostrophe (')** before the value to make it text
3. Microsoft 365 and Excel 2024 have an **Automatic Data Conversions** setting that lets you turn off conversions such as removing leading zeros

## At a glance

- Eyoyo Mini 1D scanner (EY-009L): **2.4G wireless, Bluetooth and USB wired**, 35 g, 650 mAh
- For inventory at work, **Excel entry is really convenient**
- **Paper 1D barcodes only**; no QR codes or on-screen barcodes
- In Excel, set the barcode column to **Text** before scanning

The scanner I use is on Amazon. <a href="https://www.amazon.com/dp/B07YV47J6W?tag=thoysinc-20" target="_blank" rel="sponsored noopener">See the Eyoyo Mini 1D Bluetooth Barcode Scanner</a>

## Sources

- [Eyoyo official product page — Eyoyo Mini 1D Bluetooth Barcode Scanner (EY-009L)](https://www.eyoyousa.com/eyoyo-mini-1d-bluetooth-barcode-scanner-3-in-1-bluetooth-amp-usb-wired-amp-24g-wireless-barcode-reader-portable-bar-code-scanning-work-with-windows-android-ios-tablets-or-computers-p00189p1.html) — connection modes, range, weight, battery, symbologies, storage mode, 1D only and no screen scanning, box contents; the page's Amazon button links to ASIN B07YV47J6W (checked 2026-12-03)
- [Microsoft Support — Keeping leading zeros and large numbers](https://support.microsoft.com/en-us/excel/keeping-leading-zeros-and-large-numbers) — leading zeros, scientific notation, 15-digit precision, Text format and apostrophe, Automatic Data Conversions (checked 2026-12-03)
