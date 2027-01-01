# GBU Timetable iOS app and WidgetKit widget

By [Yaduraj Singh](/about)

An iOS timetable for Gautam Buddha University students, with schedule updates in the app and a home-screen widget.

## How does the home-screen widget show the next class?

The app reads a daily schedule from a backend API. A WidgetKit timeline supplies the next class to the home screen so students can check it without opening a timetable PDF.

## Problem

GBU students manually checked PDFs for daily schedules. Built a native iOS app + home-screen widget so the next class is one glance away.

## Engineering approach

- SwiftUI + Combine for reactive schedule updates.
- WidgetKit timeline provider refreshes every 15min.
- Backend API serves cached daily schedules.

## Technical decisions

- iOS first — Android version pending.
- Widget over notifications — less intrusive.

## Technology stack

SwiftUI, Combine, WidgetKit

## Links

Related case study — [Maakosh wearable sensor app for iOS](/projects/maakosh)

[All projects](/projects) · [Contact Yaduraj Singh](/contact)
