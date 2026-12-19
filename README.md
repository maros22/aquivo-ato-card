# Aquivo ATO Card · 1.5.0

A Home Assistant dashboard card for Aquivo ATO, using Zigbee2MQTT. Shows water reserve, pump, float switch, water added today and last top-up. Bundled offline translations: **Slovenčina · Čeština · Magyar · Polski · English · Deutsch · Français**.

[![Open in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=maros22&repository=aquivo-ato-card&category=plugin)

## 1.5.0

A seven-day chart below the gauges shows today and the previous six calendar days in the Home Assistant time zone. Tap the chart or the daily volume to see the details. Select a day to read the exact amount in millilitres. Arrow keys move between days and Escape closes the chart.

The chart reuses Recorder history for the lifetime volume sensor. A dash means a missing reading at a day boundary. A weekly total appears only with seven known values. Today follows the same settled reading as the daily row. No additional entities or device commands are required.

## 1.4.2

The card now matches the top margin of AquaEL UltraMax BT when the two cards appear side by side. The margin scales with the viewport from 8 to 36 px.

## 1.4.1

The card aligns with AquaEL UltraMax BT in the same dashboard column. Side margins are 12 px each, or 8 px on screens up to 640 px wide. The maximum width stays at 864 px.

## 1.4.0

Two gauges show the estimated water reserve and the share used of the device’s 24-hour safety limit. Added today uses Home Assistant history since midnight. Expand Details for flow, total usage, the device web link and the separate counter reset.

Open Refill reservoir to enter the total volume after filling. Half and full presets only change the form. In AUTO, choose SERVICE to pause top-ups, wait for the stop and save separately. Confirm any remaining alarm after checking its cause, then enable AUTO from the header when ready. Cancel leaves the mode as it is. Calibration has 5-second adjustment buttons and still accepts any whole duration from 5 to 60 seconds.

## 1.3.3

The card checks the reservoir sensor after saving a refill. Firmware 1.2.1 can release the empty alarm when you enter a positive balance. With firmware 1.2.0, an active empty alarm appears alongside its acknowledgment button above the tabs once the device reports water. Confirm only after filling the reservoir. When the device is ready, select SERVICE in the header to switch to AUTO. Refilling never sends an alarm reset, a counter reset or an AUTO command from the card.

## 1.3.2

Reservoir refill and counter confirmation now use opaque native modal dialogs above the dashboard. They fit the viewport, scroll internally on short screens, preserve edits during state/language updates, and return keyboard focus on cancel. Opening or closing them never changes the reservoir or pump. Device changes/disconnection close the dialog.

## 1.3.1

The compact mode button now has rectangular corners. A late confirmed mode clears its earlier timeout message; the card still displays only confirmed device state and never retries a mode command automatically.

## 1.3.0

The header is now a compact mode button: **AUTO is green, SERVICE is red**, unavailable is grey. It uses confirmed device state; when pumping, waiting for a reply or offline it prioritizes SERVICE/Stop. The two large mode buttons are removed.

**Overview / Calibration** tabs provide bounded 5–60 second measurement, Stop, measured volume entry (0.1–5000 ml), save and discard through the existing Zigbee entities. There is no scheduler. Float control stays autonomous in the firmware and works without HASS or Wi-Fi. Tube priming is linked to the existing ATO web interface.

Calibration requires SERVICE and a stopped pump. Fill the tube, direct its outlet into a measuring container outside the aquarium, start with 5 seconds, measure the collected volume and save. The card waits for device confirmation, without automatic retries or enabling AUTO. **Existing firmware clears the reservoir estimate when measurement starts**; enter the actual remaining water afterward, then enable AUTO yourself. The firmware counts the measured volume toward consumption and the protective limit. Neither these accounting rules nor the safety limits are changed by the card.

Seven offline languages, input/focus preservation during live updates and missing-entity fallback are included. This is a frontend update: no firmware flash, HASS restart or re-pairing is needed when the existing calibration entities are available. Installing or opening the card does not start measurement.

## 1.2.1

A dedicated **Float switch** field shows normal level, a top-up request, unknown/unavailable state or the latched float/cable fault. Float alarm 7 is shown prominently and cannot be hidden by the last normal contact state. This uses existing Zigbee entities and requires no firmware update. All seven languages are included. The card cannot distinguish a currently disconnected cable from a previously latched float fault until the alarm is acknowledged; voltage diagnostics remain on the device web page.

## 1.2.0

Adds the supervised float/cable alarm (firmware 1.2.0, two 4k7 resistors required). Older firmware remains supported by this card.

Last top-up now refreshes automatically when Recorder receives a pump stop later than the live state. The card retries briefly without a page reload, shows a waiting state instead of the previous run, then allows 75 seconds for volume reports to settle. No firmware update or device command is required.

## HACS

1. Open HACS → menu → **Custom repositories**.
2. Add `https://github.com/maros22/aquivo-ato-card`, category **Dashboard**.
3. Download **Aquivo ATO Card**, reload the browser, and add a custom card:

```yaml
type: custom:aquivo-ato-card
language: auto
```

`auto` follows the HASS user’s language. The editor also offers `sk`, `cs`, `hu`, `pl`, `en`, `de`, `fr`. Unsupported languages fall back to English. Custom names remain unchanged. A single ATO is selected automatically; select one in the editor when there are several.

Resource, if HACS does not add it automatically: `/hacsfiles/aquivo-ato-card/aquivo-ato-card.js`, **JavaScript module**. HACS manages card updates. This is a **custom repository**; inclusion in the default catalog requires separate HACS approval. [Official custom repository guide](https://www.hacs.dev/docs/faq/custom_repositories/).

## Local installation

Download `aquivo-ato-card.js` from the [1.5.0 release](https://github.com/maros22/aquivo-ato-card/releases/tag/v1.5.0). The copy bundled with the device firmware may be older. Copy to `/config/www/` (or `/homeassistant/www/`) and add `/local/aquivo-ato-card.js?v=1.5.0` as a JavaScript module in Settings → Dashboards → menu → Resources. Reload and use the YAML above. The ZIP also contains the optional `aquivo_ato` helper integration and its guide. Use only one resource: when switching to HACS, remove the old resource entry to avoid loading the card twice. Keep the dashboard, device and entities to preserve history.

## Slovenčina

V HACS otvor menu → Vlastné repozitáre. Pridaj adresu tohto repozitára ako **Dashboard**, stiahni Aquivo ATO Card a obnov prehliadač. Pridaj kartu podľa YAML vyššie. `language: auto` preberá jazyk HASS; `language: sk` vynúti slovenčinu. Jazyk vyberieš aj v editore. Bez HACS skopíruj JS do `www` a pridaj uvedený `/local/…` zdroj ako Modul JavaScriptu. Zmena jazyka nemení režim ani nastavenia dopúšťača.

## Čeština

V HACS otevři menu → Vlastní repozitáře. Přidej adresu tohoto repozitáře jako **Dashboard**, stáhni Aquivo ATO Card a obnov prohlížeč. Přidej kartu podle YAML výše. `language: auto` přebírá jazyk HASS; `language: cs` vynutí češtinu. Jazyk vybereš také v editoru. Bez HACS zkopíruj JS do `www` a přidej uvedený `/local/…` zdroj jako Modul JavaScriptu. Změna jazyka nemění režim ani nastavení dopouštěče.

## Magyar

A HACS menüjében nyisd meg az Egyéni tárolók pontot. Add hozzá a tároló címét **Dashboard** típussal, töltsd le az Aquivo ATO Card kártyát, és frissítsd a böngészőt. Használd a fenti YAML-t. A `language: auto` a HASS nyelvét követi, a `language: hu` magyarra állítja. A nyelv a szerkesztőben is választható. HACS nélkül másold a JS-t a `www` mappába, és add hozzá a fenti `/local/…` címet JavaScript-modulként. A nyelvváltás nem módosítja az eszköz beállításait vagy üzemmódját.

## Polski

W HACS otwórz menu → Własne repozytoria. Dodaj adres repozytorium jako **Dashboard**, pobierz Aquivo ATO Card i odśwież przeglądarkę. Dodaj kartę według powyższego YAML. `language: auto` używa języka HASS, a `language: pl` ustawia polski. Język można wybrać w edytorze. Bez HACS skopiuj JS do `www` i dodaj powyższy `/local/…` adres jako moduł JavaScript. Zmiana języka nie zmienia ustawień ani trybu urządzenia.

## English

Follow the HACS or local steps above. Use `language: en` to force English or `language: auto` to follow HASS. Language can also be selected in the visual editor. Changing it never sends a device command or alters top-up mode, calibration or history.

## Deutsch

In HACS Menü → Benutzerdefinierte Repositories öffnen. Die Repository-Adresse als **Dashboard** hinzufügen, Aquivo ATO Card herunterladen und Browser neu laden. Karte mit obigem YAML hinzufügen. `language: auto` folgt HASS; `language: de` wählt Deutsch. Die Sprache ist auch im Editor wählbar. Ohne HACS die JS-Datei nach `www` kopieren und obige `/local/…`-Adresse als JavaScript-Modul hinzufügen. Ein Sprachwechsel ändert keine Geräteeinstellungen und keinen Betriebsmodus.

## Français

Dans HACS, ouvrez le menu → Dépôts personnalisés. Ajoutez l’adresse du dépôt comme **Dashboard**, téléchargez Aquivo ATO Card et rechargez le navigateur. Utilisez le YAML ci-dessus. `language: auto` suit HASS ; `language: fr` impose le français. La langue se choisit aussi dans l’éditeur. Sans HACS, copiez le JS dans `www` et ajoutez l’adresse `/local/…` ci-dessus comme module JavaScript. Le changement de langue ne modifie ni réglages ni mode de l’appareil.

## Device and history

Pair **Aquivo / AQUIVO-ATO-ZB** through Zigbee2MQTT. The web link follows the current DHCP address through read-only endpoints 70–72. Older firmware may need interview and reconfiguration of the existing device. A fallback web URL is available in the editor.

“Added today” uses HASS history since local midnight. The firmware’s protective 24-hour budget is separate. Volumes are calibration estimates, not reservoir level measurements. Installing the card never starts the pump or bypasses protections. Keep existing entities to preserve Recorder history.

Firmware and signed OTA: [aquivo-ato-updates](https://github.com/maros22/aquivo-ato-updates). Card and firmware updates are separate. Public downloads contain no signing key or Wi-Fi/MQTT credentials.
