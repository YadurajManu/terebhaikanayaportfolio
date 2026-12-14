# Bolonyay voice forms and PDF export on iOS

By [Yaduraj Singh](/about)

Multilingual legal aid iOS app — petitioners with regional advocates. Voice-assisted forms, automated PDF reports.

## Which parts of the form workflow run on the phone?

The app turns speech into form entries and uses PDFKit to create the document on the iPhone. PDF generation works offline. The separate advocate matching feature uses Firestore.

## Problem

Filling out a legal aid form can be difficult when the interface does not support the language a person speaks. The app combines dictation with PDF forms.

## Engineering approach

- Speech-to-text in regional languages.
- PDFKit composes filing templates client-side.
- Firestore matches petitioners with verified advocates.

## Technical decisions

- Voice forms over text — accessibility first.
- On-device PDF gen — works offline.

## Technology stack

Swift, Firestore, PDFKit, STT

## Links

Related case study — [GBU Timetable iOS app and WidgetKit widget](/projects/gbu-timetable)

[All projects](/projects) · [Contact Yaduraj Singh](/contact)
