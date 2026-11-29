# MotorVault — Premium Vehicle Marketplace (Concept)

**Year:** 2026 · **Role:** Design & Frontend Development · **Stack:** HTML5, CSS3, JavaScript, localStorage

## Short Description
A premium marketplace concept for buying, selling and comparing cars and bikes across Pakistan, with live search, smart filters, favourites, side-by-side comparison and seller listings, all built in vanilla JavaScript.

## Overview
MotorVault is a concept website for Pakistan's vehicle market. It covers everything from everyday commuters like the Suzuki Swift and Yamaha YBR to luxury SUVs and superbikes. I wanted it to feel like a high-end showroom rather than a classifieds board, so I used a dark, gold-accented look with editorial typography. Under the design, it works like a real web app: visitors can search, filter, save, compare and even publish their own listings. Everything runs in the browser, with no framework and no backend.

## The Problem
Buying a vehicle online in Pakistan usually means scrolling through cluttered listing sites. The filters are weak, it is hard to compare two options side by side, and there is no quick way to shortlist favourites or check typical market prices. Sellers face a similar problem: posting a listing often feels slow and outdated.

## The Solution
I designed a single, focused marketplace experience:
- **Search and filters** narrow the listings down by type, brand, condition, city and budget.
- **Favourites and Compare** let buyers shortlist vehicles and see their specs side by side.
- **A Price Guide** gives sample market prices before buyers make a decision.
- **A sell form** lets sellers publish a listing in under a minute, and it appears in the marketplace straight away.
- **localStorage** remembers favourites, comparisons and new listings between visits.

## Key Features
- Hero search by keyword, vehicle type and city
- Six filters (type, brand, condition, location, max price) plus sorting (featured, newest, price, mileage)
- Category shortcuts: Cars, Bikes, Luxury and Super Bikes
- Favourites with a live counter and a saved-vehicles modal
- Compare up to 3 vehicles across 8 specs in a table
- Vehicle details modal with full specs and a contact-seller button
- Sell-your-vehicle form that publishes straight to the marketplace
- Price Guide with Cars and Bikes tabs
- Animated stats counters, scroll-reveal animations, a page loader and toast notifications
- Fully responsive, with a mobile sidebar menu and Escape-to-close modals

## Challenges
- **Keeping the view in sync:** saving or comparing a vehicle used to re-run the main filters, so a Luxury or search view reset to the full list. I fixed this by remembering the current view and redrawing that same list.
- **Layered modals:** "View details" from inside Favourites opened behind the favourites window. I fixed it by giving the details modal its own stacking order and only unlocking page scroll once every modal is closed.
- **CSS transform conflict:** the scroll-reveal animation overwrote the transform that centred the hero search box, which pushed it off-screen on smaller devices. I moved the search box into the normal page flow so it stays centred on every screen size.
- **Saving data safely:** user listings are shown with `innerHTML`, so I escape all user-typed text before it is displayed. Only user-added listings are saved, so updates to the built-in vehicles still reach returning visitors.

## What I Learned
How to structure a larger vanilla-JavaScript app around a single data source, how to keep UI state consistent across filters, modals and storage, and why responsive layouts need testing on real screen sizes, not just a resized desktop browser.
