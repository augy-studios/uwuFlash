# uwuFlash

**flash.uwuapps.org**

Write something on the screen, make it big, and hold it up.

uwuFlash is a signboard you already have in your pocket. Type a line of text,
add a picture if it helps, and show it to somebody across a room, a car park,
an arrivals hall or a stage. Save as many screens as you like and flick
between them with a thumb, the way you would with a stack of cue cards.

Everything is kept on the device. There is no account, nothing is uploaded,
and everything except sharing to another screen works with no connection at
all.

## What it does

**Write on the screen.** Type or paste text and it fills the card. Four sizes,
three alignments, as many lines as you want.

**Add a picture.** Attach an image and choose where it sits relative to the
words: centred, to the left of the text, to the right of it, or between two
blocks of text. On a card with one picture, **Fill the screen** puts it behind
the whole card with the words on top; drag it in the preview to choose which
part shows.

**Arrange the layers.** Text and images are layers, listed front to back like
PowerPoint or Photoshop. Reorder them, hide one without deleting it, or take
it off the card entirely.

**Show it full screen.** One button fills the screen with the card and gets
everything else out of the way. The screen is kept awake while you are
presenting, because a signboard that dims after thirty seconds is not one.

**Stack cards like flashcards.** Save as many screens as you need. While
presenting, tap the left or right third of the screen to move between them, or
swipe, or use the arrow keys. No menu to go back to.

**Show it on another screen.** Share to a laptop, a tablet or a TV browser on
the same wifi. The other screen waits until you press play, then shows the
card you are presenting. **Mirror** puts the card on both screens; **Extend**
puts it on the other screen and turns yours into a presenter view, with the
next card underneath, like a projector. The other screen keeps the card's
shape whatever its own, so a picture is framed the same on a phone as on a
laptop, and nothing ends up under a notch or a rounded corner. It stays awake
while it is showing; turn its brightness up yourself, since a web page cannot
(the Android app does it for you).

**Make one big screen out of several.** **Big Screen** works like Extend, but
any number of devices up to twelve can join with the same code, and together
they show one card, each its own piece, like a video wall. **Show numbers**
puts each screen's number on it and on the grid in your share sheet at the same
time, so you can see which is which; tap two in the grid to swap them, and set
how many sit across. Screens of different sizes are lined up by how big they
really are. The bezels between two screens hide part of the card, so a line
crossing from one to the next stays straight: drag the line between any two
screens in the grid, a tenth of a millimetre at a time, while **Show lines**
draws a lattice across every screen to judge it by, words and pictures alike.
Each seam keeps its own width. A screen that drops out for a moment comes back
to the same place; one gone for longer than a few seconds is let go, and the
**x** on a screen removes it at any time.

**Run the words as a ticker.** Each card has its own **Ticker** switch, under
the card in the editor or on the ticker button while presenting (or press
**T**). With it on, that card's words run together on one line that rolls
round and round like a news ticker, at a speed you pick for the card. On a Big
Screen it runs straight on from one screen to the next. With it off, the words
are the same size as on the ticker, so switching never resizes them, and a Big
Screen gives them the width of every screen together: a line that would wrap
on one screen runs straight across two or more when it fits. Turn a card's
**Wrapping** off to keep each line on one line however long, running off the
edges rather than breaking.

**Send your cards to another device.** The same sharing, with **Send cards**
picked instead, copies your whole deck, pictures included, to the other
device. It can add them to its own cards or replace its own with them.

**Pick a colour.** Seven colours, and a light and dark mode that can follow
the clock. The colour is the point rather than decoration: in light mode the
card is your colour with near black text, and in dark mode it is near black
with your colour as the text, which is what makes it readable across a room in
either.

**Use the Android app for more.** The same app, built for Android, in your
phone's own font and colours (Material You, which you can switch off for the
look you know from the website), with what a web page cannot do: the screen at
full brightness while a card is up, real full screen, the
volume keys to change cards, a flick of the wrist to change them too, speaking
a card's words instead of typing them, and sharing between phones with the app
with no wifi or internet at all, over Bluetooth. It updates itself. Download
it from [the releases](https://github.com/augy-studios/uwuFlash/releases/latest).

## Using it

Open **flash.uwuapps.org**. Install it to the home screen if you want it to
open full screen like an app.

- Type in the text box to change the selected layer.
- **Add text** and **Add image** add layers to the current card.
- The four buttons under **Where the image sits** set the arrangement.
- **New card**, **Duplicate** and the arrows manage the stack.
- The buttons down the right of the screen are the Edge Tray. Its arrow tab
  slides it out of the way, and back.
- The play button in the tray starts presenting. Escape, the exit button, or
  leaving fullscreen stops it.
- The screen button above it shares. Choose Mirror or Extend, press **Start
  sharing**, and scan the QR code with the other device (or type the code into
  **Be the other device** on it). Then press play.
- For **Big Screen**, join from every screen the same way. Line them up, press
  **Show numbers**, and swap screens in the grid until it matches the table.
  Then press **Show lines** and drag the line between each pair of screens in
  the grid until the lines on them meet straight.
  Screens of one model line up best; mixed ones go by a guess at their size.
- The device that joined is listed in the share sheet, with **Remove** to let
  it go.
- To copy your cards to another device, choose **Send cards** instead and join
  the same way. Once the pictures have arrived, the other device picks **Add
  to my cards** or **Replace my cards** (which needs a second tap).

Your deck is saved as you work and is still there next time you open it.

### Sharing and your network

Both devices need to be on the same wifi, or one sharing a hotspot that the
other has joined. Guest, hotel, university and office wifi often blocks
devices from reaching each other; the hotspot is the fix. Phones that both
have the Android app need neither: with Bluetooth on, they find each other
directly, through Google's Nearby Connections, and share with no network.

Cards go straight from one device to the other over an encrypted connection.
To find each other, the two devices briefly use a free public introduction
service (PeerJS) and a public address lookup (STUN, from Google and
Cloudflare). Those see the devices' IP addresses and the share code, never the
cards. The other device also learns your public IP address. Only the card being
presented, and pictures on the cards next to it, are sent; what you are
editing stays on your device. The exception is **Send cards**, which sends the
whole deck, hidden layers included, because that is what it is for.

## Liquid glass

The website's Edge Tray, toast, update bar and windows are liquid glass, with a
High and Low graphics setting in the Theme window. The spec, with the full code,
is [docs/liquid-glass-spec.md](docs/liquid-glass-spec.md).

## For developers

The app is in [`main-site/`](main-site/) and its own
[README](main-site/README.md) covers the file layout and how to run it. There
is no build step: static HTML, CSS and ES modules.

The Android app is in [`android/`](android/): its own screens in Flutter, with
the website as their spec, and native plugins for what a web page cannot do. Its
[README](android/README.md) covers what it adds and how to build it, in one
command, into [`release/`](release/).

The specifications at the root are the source of truth, and each is shared
across the uwuapps projects rather than written for this one:

| File | What it governs |
| --- | --- |
| `uwuapps-theme.md` | The theme system: seven brand colours, light and dark, and the time based mode. |
| `uwuapps-retrofit-time-mode.md` | The procedure for adding time based mode to an app that already has the two button toggle. |
| `update-bar-spec.md` | The update prompt bar and the service worker rules it depends on. |
| `STUN-p2p-spec.md` | Peer-to-peer pairing for screen sharing: STUN only, no TURN relay, no backend. |
| `edge-tray-spec.md` | The Edge Tray: the column of buttons top right. |
| `android-app-spec.md` | Wrapping a site in Capacitor as an Android app, and releasing it. uwuFlash 1.0.0 was built this way; from 1.1.0 the app is Flutter, and the spec's releasing and release notes sections (4.4, 4.5) still apply. |

When one of these conflicts with the code, the specification is right and the
code is a bug.

### The two rules worth knowing before you touch anything

**Bump `VERSION` in `main-site/sw.js` on every deploy.** It is a plain
integer, so the bump is always +1. The browser compares the worker byte for
byte, so an unchanged constant means nobody is ever offered the new version,
however much else changed.

**A new service worker must never activate on its own.** `skipWaiting()` and
`clients.claim()` appear exactly once each, together, inside the worker's
`message` handler. Neither belongs in `install` or `activate`. A worker that
takes over silently leaves somebody running old JavaScript against new cached
assets in the middle of a session, which is the class of bug nobody can
reproduce. The update bar exists to ask first, and there is one guard worth
keeping in any test harness: **the worker's source contains no `skipWaiting()`
outside the message handler.**

### Where the app deviates from the theme specification, and why

One place, deliberately. `uwuapps-theme.md` gives the page a flat background
of `color-mix(in srgb, var(--brand) 10%, var(--bg))`, and every part of the
editor follows that. The **card canvas and the presenter do not**: they use
the full brand colour as the background in light mode and the full brand
colour as the text in dark mode.

That is the app's entire purpose rather than a style preference. A signboard
tinted to 10% is a white rectangle at ten paces. The deviation is confined to
`.card-frame` and `.present` in `style.css`, both are still derived from the
same `--brand` and mode tokens, and nothing else in the app departs from the
shared theme.

## Licence

See [LICENSE](LICENSE).
