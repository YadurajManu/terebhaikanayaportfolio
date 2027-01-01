# Maakosh wearable sensor app for iOS

By [Yaduraj Singh](/about)

Maternal & neonatal health iOS app. Wearable sensor integration (MAX30100, EMG) for real-time vitals. Role-based.

## How does Maakosh collect readings?

The iOS app receives readings from MAX30100 and EMG sensors over Bluetooth Low Energy. It uses different views for mothers and health workers and syncs stored records when connectivity returns.

## Problem

Mothers and health workers need different views of the same readings. The app collects sensor data even when the internet connection drops.

## Engineering approach

- MAX30100 (SpO2 + HR) + EMG sensor over BLE.
- ThingSpeak as IoT broker; Firestore for clinical records.
- Role-based UX for mothers and healthcare workers.

## Technical decisions

- Firebase over custom backend — hackathon constraint.
- Designed offline-first; sync when online.

## Technology stack

Swift, Firebase, ThingSpeak

## Links

Related case study — [GBU Timetable iOS app and WidgetKit widget](/projects/gbu-timetable)

[All projects](/projects) · [Contact Yaduraj Singh](/contact)
