// Shared, offline-only translation engine. API names and device data are never translated.
function createAquivoLocale(catalog) {
  const languages = {sk:'Slovenčina',cs:'Čeština',hu:'Magyar',pl:'Polski',en:'English',de:'Deutsch',fr:'Français'};
  const columns = {sk:-1,en:0,cs:1,hu:2,pl:3,de:4,fr:5};
  const normalize = value => String(value || '').toLowerCase().replace('_','-').split('-')[0];
  const supported = value => Object.hasOwn(languages, normalize(value));
  const resolve = (...preferences) => preferences.map(normalize).find(supported) || 'en';
  function t(language, source, values = {}) {
    source = String(source ?? '');
    const lang = resolve(language), row = catalog[source];
    const text = lang === 'sk' ? source : row?.[columns[lang]] || row?.[0] || source;
    return text.replace(/\{([a-zA-Z0-9_]+)\}/g, (match,key) => Object.hasOwn(values,key) ? String(values[key]) : match);
  }
  // Only explicitly marked static UI text is touched. Inputs, code, URLs,
  // user names, SSIDs, topics and values retain their original content.
  function localize(root, language) {
    for (const node of root.querySelectorAll('[data-i18n]')) node.textContent = t(language,node.getAttribute('data-i18n'));
    for (const node of root.querySelectorAll('[data-i18n-placeholder]')) node.setAttribute('placeholder',t(language,node.getAttribute('data-i18n-placeholder')));
    for (const node of root.querySelectorAll('[data-i18n-label]')) node.setAttribute('aria-label',t(language,node.getAttribute('data-i18n-label')));
  }
  return {languages, supported, resolve, t, localize};
}

const CardLocale=createAquivoLocale({"Prehľad":["Overview","Přehled","Áttekintés","Przegląd","Übersicht","Vue d’ensemble"],"Kalibrácia":["Calibration","Kalibrace","Kalibrálás","Kalibracja","Kalibrierung","Étalonnage"],"Hadica musí byť naplnená vodou. Výtok nasmeruj do odmernej nádoby mimo akvária.":["The tube must be filled with water. Direct the outlet into a measuring container outside the aquarium.","Hadice musí být naplněná vodou. Výtok nasměruj do odměrné nádoby mimo akvárium.","A cső legyen vízzel feltöltve. A kifolyót az akváriumon kívüli mérőedénybe vezesd.","Wężyk musi być wypełniony wodą. Skieruj wylot do naczynia pomiarowego poza akwarium.","Der Schlauch muss mit Wasser gefüllt sein. Leite den Auslass in einen Messbehälter außerhalb des Aquariums.","Le tuyau doit être rempli d’eau. Dirigez la sortie vers un récipient gradué hors de l’aquarium."],"Naplnenie hadice na webe ATO ↗":["Prime the tube on the ATO website ↗","Naplnění hadice na webu ATO ↗","Csőfeltöltés az ATO weboldalán ↗","Napełnianie wężyka na stronie ATO ↗","Schlauch auf der ATO-Webseite füllen ↗","Remplir le tuyau sur la page ATO ↗"],"Spustenie merania vynuluje odhad vody v zásobníku. Po kalibrácii znovu zadaj jeho skutočný zostatok.":["Starting a measurement resets the estimated reservoir balance to zero. Enter its actual remaining volume again after calibration.","Spuštění měření vynuluje odhad vody v zásobníku. Po kalibraci znovu zadej jeho skutečný zůstatek.","A mérés indítása nullázza a tartály becsült vízmennyiségét. Kalibrálás után add meg újra a tényleges maradékot.","Rozpoczęcie pomiaru zeruje szacowany zapas wody. Po kalibracji ponownie wpisz rzeczywistą pozostałą ilość.","Der Messstart setzt den geschätzten Wasservorrat auf null. Gib nach der Kalibrierung die tatsächliche Restmenge erneut ein.","Le démarrage de la mesure remet à zéro l’estimation du réservoir. Saisissez à nouveau le volume restant réel après l’étalonnage."],"Začni s 5 sekundami a odmernou nádobou aspoň 500 ml. Použi väčšiu nádobu pri dlhšom meraní. Zastav pred jej naplnením.":["Start with 5 seconds and a measuring container of at least 500 ml. Use a larger container for longer measurements. Stop before it fills.","Začni s 5 sekundami a odměrnou nádobou alespoň 500 ml. Pro delší měření použij větší nádobu. Zastav před jejím naplněním.","Kezdj 5 másodperccel és legalább 500 ml-es mérőedénnyel. Hosszabb méréshez használj nagyobb edényt. Állítsd le, mielőtt megtelik.","Zacznij od 5 sekund i naczynia co najmniej 500 ml. Do dłuższych pomiarów użyj większego naczynia. Zatrzymaj przed napełnieniem.","Beginne mit 5 Sekunden und einem Messbehälter mit mindestens 500 ml. Für längere Messungen einen größeren Behälter verwenden. Vor dem Überlaufen stoppen.","Commencez par 5 secondes et un récipient d’au moins 500 ml. Utilisez un récipient plus grand pour une mesure prolongée. Arrêtez avant qu’il soit plein."],"Po meraní zadaj zostatok vody v zásobníku. AUTO zapni až potom prepínačom vpravo hore.":["After measuring, enter the remaining reservoir volume. Then enable AUTO with the top-right switch.","Po měření zadej zůstatek vody v zásobníku. Až potom zapni AUTO přepínačem vpravo nahoře.","Mérés után add meg a tartályban maradt vízmennyiséget. Ezután kapcsold be az AUTO módot a jobb felső kapcsolóval.","Po pomiarze wpisz zapas wody w zbiorniku. Dopiero potem włącz AUTO przełącznikiem w prawym górnym rogu.","Gib nach der Messung die Restmenge im Vorratsbehälter ein. Aktiviere danach AUTO mit dem Schalter oben rechts.","Après la mesure, saisissez le volume restant dans le réservoir. Activez ensuite AUTO avec le bouton en haut à droite."],"Zadať zostatok zásobníka":["Set reservoir balance","Zadat zůstatek zásobníku","Tartály maradékának megadása","Ustaw pozostały zapas","Restmenge eingeben","Saisir le volume restant"],"Nameraný objem sa podľa firmvéru započíta do spotreby a ochranného limitu.":["The firmware counts the measured volume toward consumption and the protective limit.","Naměřený objem se podle firmwaru započítá do spotřeby a ochranného limitu.","A firmware a mért mennyiséget beleszámítja a fogyasztásba és a biztonsági korlátba.","Firmware wlicza zmierzoną ilość do zużycia i limitu ochronnego.","Die Firmware rechnet die gemessene Menge zum Verbrauch und Schutzlimit hinzu.","Le micrologiciel compte le volume mesuré dans la consommation et la limite de protection."],"Kalibrácia v karte vyžaduje dostupné Zigbee entity. Použi zatiaľ web ATO.":["Card calibration requires the Zigbee entities to be available. Use the ATO website for now.","Kalibrace v kartě vyžaduje dostupné Zigbee entity. Zatím použij web ATO.","A kártyás kalibráláshoz elérhető Zigbee-entitások szükségesek. Addig használd az ATO weboldalát.","Kalibracja w karcie wymaga dostępnych encji Zigbee. Na razie użyj strony ATO.","Die Kalibrierung in der Karte benötigt verfügbare Zigbee-Entitäten. Nutze vorerst die ATO-Webseite.","L’étalonnage dans la carte nécessite les entités Zigbee disponibles. Utilisez la page ATO en attendant."],"Pre kalibráciu zapni SERVICE.":["Enable SERVICE for calibration.","Pro kalibraci zapni SERVICE.","Kalibráláshoz kapcsold be a SERVICE módot.","Do kalibracji włącz SERVICE.","Für die Kalibrierung SERVICE aktivieren.","Activez SERVICE pour l’étalonnage."],"Meranie prebieha. Výtok nechaj v odmernej nádobe.":["Measurement in progress. Keep the outlet in the measuring container.","Probíhá měření. Výtok nech v odměrné nádobě.","Mérés folyamatban. Hagyd a kifolyót a mérőedényben.","Trwa pomiar. Pozostaw wylot w naczyniu pomiarowym.","Messung läuft. Lass den Auslass im Messbehälter.","Mesure en cours. Laissez la sortie dans le récipient gradué."],"Počkaj na zastavenie pumpy.":["Wait for the pump to stop.","Počkej na zastavení čerpadla.","Várd meg, amíg a szivattyú leáll.","Poczekaj na zatrzymanie pompy.","Warte, bis die Pumpe stoppt.","Attendez l’arrêt de la pompe."],"Meranie je ukončené. Zadaj nameraný objem a ulož kalibráciu.":["Measurement complete. Enter the measured volume and save the calibration.","Měření je ukončené. Zadej naměřený objem a ulož kalibraci.","A mérés befejeződött. Add meg a mért mennyiséget és mentsd a kalibrálást.","Pomiar zakończony. Wpisz zmierzoną ilość i zapisz kalibrację.","Messung abgeschlossen. Gib die gemessene Menge ein und speichere die Kalibrierung.","Mesure terminée. Saisissez le volume mesuré et enregistrez l’étalonnage."],"Kalibrácia je uložená. Zadaj skutočný zostatok vody v zásobníku.":["Calibration is saved. Enter the actual remaining reservoir volume.","Kalibrace je uložená. Zadej skutečný zůstatek vody v zásobníku.","A kalibrálás elmentve. Add meg a tartály tényleges maradékát.","Kalibracja zapisana. Wpisz rzeczywisty zapas wody w zbiorniku.","Kalibrierung gespeichert. Gib die tatsächliche Restmenge im Vorrat ein.","Étalonnage enregistré. Saisissez le volume restant réel du réservoir."],"Priprav hadicu a odmernú nádobu. Začni krátkym meraním.":["Prepare the tube and measuring container. Start with a short measurement.","Připrav hadici a odměrnou nádobu. Začni krátkým měřením.","Készítsd elő a csövet és a mérőedényt. Kezdj rövid méréssel.","Przygotuj wężyk i naczynie. Zacznij od krótkiego pomiaru.","Bereite Schlauch und Messbehälter vor. Beginne mit einer kurzen Messung.","Préparez le tuyau et le récipient. Commencez par une courte mesure."],"Zostáva {seconds} s.":["{seconds} s remaining.","Zbývá {seconds} s.","Hátralévő idő: {seconds} s.","Pozostało {seconds} s.","Noch {seconds} s.","Il reste {seconds} s."],"Čas merania: {seconds} s.":["Measurement time: {seconds} s.","Čas měření: {seconds} s.","Mérési idő: {seconds} s.","Czas pomiaru: {seconds} s.","Messzeit: {seconds} s.","Durée de mesure : {seconds} s."],"{flow} ml/min":["{flow} ml/min","{flow} ml/min","{flow} ml/perc","{flow} ml/min","{flow} ml/min","{flow} ml/min"],"Vypočítaný prietok: {flow} ml/min":["Calculated flow: {flow} ml/min","Vypočítaný průtok: {flow} ml/min","Számított áramlás: {flow} ml/perc","Obliczony przepływ: {flow} ml/min","Berechneter Durchfluss: {flow} ml/min","Débit calculé : {flow} ml/min"],"Zariadenie sa zmenilo. Príkaz bol prerušený.":["Device changed. The command was interrupted.","Zařízení se změnilo. Příkaz byl přerušen.","Az eszköz megváltozott. A parancs megszakadt.","Urządzenie zmienione. Polecenie przerwane.","Gerät geändert. Befehl abgebrochen.","Appareil changé. Commande interrompue."],"Zadaj čas merania 5–60 sekúnd.":["Enter a measurement time of 5–60 seconds.","Zadej čas měření 5–60 sekund.","Adj meg 5–60 másodperces mérési időt.","Podaj czas pomiaru 5–60 sekund.","Gib eine Messzeit von 5–60 Sekunden ein.","Saisissez une durée de 5 à 60 secondes."],"Stav sa zmenil. Meranie nebolo spustené.":["State changed. Measurement was not started.","Stav se změnil. Měření nebylo spuštěno.","Az állapot megváltozott. A mérés nem indult el.","Stan zmieniony. Pomiar nie został uruchomiony.","Zustand geändert. Messung wurde nicht gestartet.","État modifié. La mesure n’a pas démarré."],"Zariadenie potvrdilo meranie. Sleduj odmernú nádobu.":["The device confirmed the measurement. Watch the measuring container.","Zařízení potvrdilo měření. Sleduj odměrnou nádobu.","Az eszköz visszaigazolta a mérést. Figyeld a mérőedényt.","Urządzenie potwierdziło pomiar. Obserwuj naczynie.","Das Gerät hat die Messung bestätigt. Beobachte den Messbehälter.","L’appareil a confirmé la mesure. Surveillez le récipient."],"Zadaj nameraný objem 0,1–5000 ml. Prietok musí byť 1–3000 ml/min.":["Enter a measured volume of 0.1–5000 ml. Flow must be 1–3000 ml/min.","Zadej naměřený objem 0,1–5000 ml. Průtok musí být 1–3000 ml/min.","Adj meg 0,1–5000 ml mért mennyiséget. Az áramlás 1–3000 ml/perc lehet.","Podaj zmierzoną ilość 0,1–5000 ml. Przepływ musi wynosić 1–3000 ml/min.","Gib eine gemessene Menge von 0,1–5000 ml ein. Durchfluss: 1–3000 ml/min.","Saisissez un volume mesuré de 0,1 à 5000 ml. Le débit doit être de 1 à 3000 ml/min."],"Kalibrácia bola uložená. Teraz zadaj skutočný zostatok vody v zásobníku.":["Calibration saved. Now enter the actual remaining reservoir volume.","Kalibrace byla uložená. Nyní zadej skutečný zůstatek vody v zásobníku.","Kalibrálás elmentve. Add meg a tartály tényleges maradékát.","Kalibracja zapisana. Teraz wpisz rzeczywisty zapas wody.","Kalibrierung gespeichert. Gib jetzt die tatsächliche Restmenge im Vorrat ein.","Étalonnage enregistré. Saisissez maintenant le volume restant réel."],"Neuložené meranie bolo zrušené. Skontroluj zostatok vody v zásobníku.":["Unsaved measurement discarded. Check the remaining reservoir volume.","Neuložené měření bylo zrušené. Zkontroluj zůstatek vody v zásobníku.","A nem mentett mérés törölve. Ellenőrizd a tartály maradékát.","Niezapisany pomiar odrzucony. Sprawdź zapas wody w zbiorniku.","Ungespeicherte Messung verworfen. Prüfe die Restmenge im Vorrat.","Mesure non enregistrée annulée. Vérifiez le volume restant du réservoir."],"Chyba plaváka alebo kábla. Skontroluj zapojenie 4k7 a potvrď alarm.":["Float or cable fault. Check the 4k7 wiring and acknowledge the alarm.","Chyba plováku nebo kabelu. Zkontroluj zapojení 4k7 a potvrď alarm.","Úszó- vagy kábelhiba. Ellenőrizd a 4k7 bekötést, majd nyugtázd a riasztást.","Błąd pływaka lub przewodu. Sprawdź połączenie 4k7 i potwierdź alarm.","Schwimmer- oder Kabelfehler. 4k7-Verdrahtung prüfen und Alarm bestätigen.","Défaut du flotteur ou du câble. Vérifiez le câblage 4k7 et acquittez l’alarme."],"Akvárium":["Aquarium","Akvárium","Akvárium","Akwarium","Aquarium","Aquarium"],"Entity dopúšťača sa ešte nenačítali. Skontroluj Zigbee2MQTT.":["Device entities have not loaded yet. Check Zigbee2MQTT.","Entity dopouštěče se ještě nenačetly. Zkontroluj Zigbee2MQTT.","Az eszköz entitásai még nem töltődtek be. Ellenőrizd a Zigbee2MQTT-t.","Encje urządzenia nie zostały jeszcze wczytane. Sprawdź Zigbee2MQTT.","Geräteentitäten sind noch nicht geladen. Zigbee2MQTT prüfen.","Les entités ne sont pas encore chargées. Vérifiez Zigbee2MQTT."],"Plavák žiada vodu":["Float switch requests water","Plovák žádá vodu","Az úszókapcsoló vizet kér","Pływak żąda wody","Schwimmer fordert Wasser an","Le flotteur demande de l’eau"],"Ulož alebo zruš neukončenú kalibráciu.":["Save or discard the unfinished calibration.","Ulož nebo zruš nedokončenou kalibraci.","Mentsd vagy vesd el a befejezetlen kalibrálást.","Zapisz lub odrzuć niedokończoną kalibrację.","Unvollständige Kalibrierung speichern oder verwerfen.","Enregistrez ou annulez l’étalonnage inachevé."],"Vynulovať počítadlo limitu":["Reset limit counter","Vynulovat počítadlo limitu","Korlátszámláló nullázása","Wyzeruj licznik limitu","Limitzähler zurücksetzen","Réinitialiser le compteur de limite"],"Voda v zásobníku (ml)":["Water in reservoir (ml)","Voda v zásobníku (ml)","Víz a tartályban (ml)","Woda w zbiorniku (ml)","Wasser im Vorratsbehälter (ml)","Eau dans le réservoir (ml)"],"Čerpanie sa bezpečnostne zastavilo. Skontroluj hladinu a potvrď alarm.":["Pumping stopped for safety. Check the water level and acknowledge the alarm.","Čerpání se bezpečnostně zastavilo. Zkontroluj hladinu a potvrď alarm.","A szivattyúzás biztonsági okból leállt. Ellenőrizd a vízszintet, és nyugtázd a riasztást.","Pompowanie zatrzymano ze względów bezpieczeństwa. Sprawdź poziom wody i potwierdź alarm.","Pumpen aus Sicherheitsgründen gestoppt. Wasserstand prüfen und Alarm bestätigen.","Pompage arrêté par sécurité. Vérifiez le niveau et acquittez l’alarme."],"Karta {version}":["Card {version}","Karta {version}","Kártya {version}","Karta {version}","Karte {version}","Carte {version}"],"Stav plaváka neznámy":["Float switch state unknown","Stav plováku neznámý","Az úszókapcsoló állapota ismeretlen","Stan pływaka nieznany","Schwimmerzustand unbekannt","État du flotteur inconnu"],"Odhad podľa kalibrácie. Dopúšťanie riadi lokálny plavák.":["Estimate based on calibration. A local float switch controls top-ups.","Odhad podle kalibrace. Dopouštění řídí místní plovák.","Kalibráláson alapuló becslés. Az utántöltést a helyi úszókapcsoló vezérli.","Szacunek na podstawie kalibracji. Uzupełnianiem steruje lokalny pływak.","Schätzung anhand der Kalibrierung. Der lokale Schwimmerschalter steuert das Nachfüllen.","Estimation selon l’étalonnage. Le flotteur local commande le remplissage."],"Čas ukončenia podľa histórie HASS. Objem je odhad podľa kalibrácie, nie meranie prietoku.":["End time from HASS history. Volume is estimated from calibration, not measured by a flow meter.","Čas ukončení podle historie HASS. Objem je odhad podle kalibrace, ne měření průtoku.","Befejezési idő a HASS előzményeiből. A térfogat kalibráláson alapuló becslés, nem átfolyásmérés.","Czas zakończenia z historii HASS. Objętość jest szacunkiem z kalibracji, a nie pomiarem przepływu.","Endzeit aus dem HASS-Verlauf. Volumen anhand der Kalibrierung geschätzt, keine Durchflussmessung.","Heure de fin selon l’historique HASS. Volume estimé selon l’étalonnage, sans débitmètre."],"Načítavam":["Loading","Načítám","Betöltés","Wczytywanie","Wird geladen","Chargement"],"Zadaj skutočný celkový zostatok po doplnení. Tento údaj nastav odhadom alebo podľa objemu nádoby.":["Enter the actual total remaining after refilling. Estimate it or use the container volume.","Zadej skutečný celkový zůstatek po doplnění. Použij odhad nebo objem nádoby.","Add meg a feltöltés utáni teljes vízmennyiséget becslés vagy a tartály térfogata alapján.","Podaj rzeczywistą całkowitą ilość wody po uzupełnieniu. Oszacuj ją lub użyj pojemności zbiornika.","Den tatsächlichen Gesamtvorrat nach dem Auffüllen eingeben. Schätzen oder das Behältervolumen verwenden.","Saisissez le volume total réel après remplissage, estimé ou basé sur la capacité du récipient."],"Stav sa nepotvrdil. Skontroluj spojenie so zariadením.":["State was not confirmed. Check the device connection.","Stav se nepotvrdil. Zkontroluj spojení se zařízením.","Az állapot nem lett visszaigazolva. Ellenőrizd az eszköz kapcsolatát.","Stan nie został potwierdzony. Sprawdź połączenie z urządzeniem.","Zustand nicht bestätigt. Verbindung zum Gerät prüfen.","État non confirmé. Vérifiez la connexion à l’appareil."],"Zadaj platnú HTTP alebo HTTPS adresu.":["Enter a valid HTTP or HTTPS address.","Zadej platnou HTTP nebo HTTPS adresu.","Adj meg érvényes HTTP vagy HTTPS címet.","Podaj prawidłowy adres HTTP lub HTTPS.","Eine gültige HTTP- oder HTTPS-Adresse eingeben.","Saisissez une adresse HTTP ou HTTPS valide."],"Neznámy":["Unknown","Neznámý","Ismeretlen","Nieznany","Unbekannt","Inconnu"],"Pôvodný časový alarm. Potvrď alarm.":["Legacy time alarm. Acknowledge the alarm.","Původní časový alarm. Potvrď alarm.","Korábbi időriasztás. Nyugtázd a riasztást.","Poprzedni alarm czasu. Potwierdź alarm.","Älterer Zeitalarm. Alarm bestätigen.","Ancienne alarme de durée. Acquittez l’alarme."],"Nameraný objem (ml)":["Measured volume (ml)","Naměřený objem (ml)","Mért térfogat (ml)","Zmierzona objętość (ml)","Gemessenes Volumen (ml)","Volume mesuré (ml)"],"Najprv zvoľ SERVICE.":["Select SERVICE first.","Nejprve zvol SERVICE.","Előbb válaszd a SERVICE módot.","Najpierw wybierz SERVICE.","Zuerst SERVICE wählen.","Sélectionnez d’abord SERVICE."],"Odpoveď neprišla. Stav over na zariadení.":["No response received. Check the device state.","Odpověď nepřišla. Stav ověř na zařízení.","Nem érkezett válasz. Ellenőrizd az eszköz állapotát.","Nie otrzymano odpowiedzi. Sprawdź stan urządzenia.","Keine Antwort erhalten. Gerätezustand prüfen.","Aucune réponse reçue. Vérifiez l’état de l’appareil."],"Neplatné zariadenie dopúšťača.":["Invalid top-up device.","Neplatné zařízení dopouštěče.","Érvénytelen utántöltő eszköz.","Nieprawidłowe urządzenie uzupełniające.","Ungültiges Nachfüllgerät.","Appareil de remplissage non valide."],"Čakám":["Waiting","Čekám","Várakozás","Oczekiwanie","Warten","En attente"],"Kalibrácia pumpy":["Pump calibration","Kalibrace čerpadla","Szivattyú kalibrálása","Kalibracja pompy","Pumpenkalibrierung","Étalonnage de la pompe"],"Bez dokončeného dopúšťania v posledných 7 dňoch":["No completed top-up in the last 7 days","Žádné dokončené dopouštění za posledních 7 dní","Nem volt befejezett utántöltés az elmúlt 7 napban","Brak ukończonego uzupełniania w ciągu ostatnich 7 dni","Kein abgeschlossener Nachfüllvorgang in den letzten 7 Tagen","Aucun remplissage terminé durant les 7 derniers jours"],"Web ATO ↗ {host}":["ATO web ↗ {host}","Web ATO ↗ {host}","ATO web ↗ {host}","Strona ATO ↗ {host}","ATO-Web ↗ {host}","Web ATO ↗ {host}"],"Dopustené dnes":["Added today","Dopuštěno dnes","Ma utántöltve","Uzupełniono dzisiaj","Heute nachgefüllt","Ajouté aujourd’hui"],"Nastavenie":["Setup","Nastavení","Beállítás","Konfiguracja","Einrichtung","Configuration"],"Názov karty":["Card name","Název karty","Kártya neve","Nazwa karty","Kartenname","Nom de la carte"],"objem neznámy":["volume unknown","objem neznámý","ismeretlen térfogat","objętość nieznana","Volumen unbekannt","volume inconnu"],"Vyžaduje obnovenie údajov Zigbee zariadenia.":["Refresh the Zigbee device data first.","Nejprve obnov údaje zařízení Zigbee.","Előbb frissítsd a Zigbee eszköz adatait.","Najpierw odśwież dane urządzenia Zigbee.","Zuerst die Zigbee-Gerätedaten aktualisieren.","Actualisez d’abord les données Zigbee de l’appareil."],"približne {volume} ml":["approximately {volume} ml","přibližně {volume} ml","körülbelül {volume} ml","około {volume} ml","etwa {volume} ml","environ {volume} ml"],"Offline":["Offline","Offline","Nem elérhető","Offline","Offline","Hors ligne"],"Zadaj platnú HTTP alebo HTTPS adresu webu ATO.":["Enter a valid HTTP or HTTPS address for the ATO web interface.","Zadej platnou HTTP nebo HTTPS adresu webu ATO.","Adj meg érvényes HTTP vagy HTTPS címet az ATO webfelületéhez.","Podaj prawidłowy adres HTTP lub HTTPS strony ATO.","Eine gültige HTTP- oder HTTPS-Adresse der ATO-Weboberfläche eingeben.","Saisissez une adresse HTTP ou HTTPS valide pour l’interface ATO."],"Zrušiť neuložené meranie":["Discard unsaved measurement","Zrušit neuložené měření","Nem mentett mérés elvetése","Odrzuć niezapisany pomiar","Ungespeicherte Messung verwerfen","Annuler la mesure non enregistrée"],"Kontakt zopnutý":["Contact closed","Kontakt sepnutý","Érintkező zárva","Styk zamknięty","Kontakt geschlossen","Contact fermé"],"Náhradná adresa webu ATO":["Fallback ATO web address","Záložní adresa webu ATO","Tartalék ATO webcím","Zapasowy adres strony ATO","Ersatzadresse der ATO-Weboberfläche","Adresse web ATO de secours"],"Kontakt rozopnutý":["Contact open","Kontakt rozepnutý","Érintkező nyitva","Styk otwarty","Kontakt offen","Contact ouvert"],"Pumpa":["Pump","Čerpadlo","Szivattyú","Pompa","Pumpe","Pompe"],"Karta sama nájde entity vybraného dopúšťača. Kalibrácia a ochrany ostávajú vo firmvéri.":["The card finds the selected device’s entities automatically. Calibration and protections stay in the firmware.","Karta sama najde entity vybraného dopouštěče. Kalibrace a ochrany zůstávají ve firmwaru.","A kártya automatikusan megtalálja a kiválasztott eszköz entitásait. A kalibrálás és a védelem a firmware-ben marad.","Karta automatycznie znajduje encje wybranego urządzenia. Kalibracja i zabezpieczenia pozostają w firmware.","Die Karte findet die Entitäten des gewählten Geräts automatisch. Kalibrierung und Schutz bleiben in der Firmware.","La carte trouve automatiquement les entités de l’appareil choisi. L’étalonnage et les protections restent dans le micrologiciel."],"Zásobník je podľa odhadu prázdny.":["The reservoir is estimated to be empty.","Zásobník je podle odhadu prázdný.","A tartály a becslés szerint üres.","Zbiornik jest według szacunku pusty.","Der Vorratsbehälter ist laut Schätzung leer.","Le réservoir est estimé vide."],"IP adresu webu nastav v úprave karty.":["Set the fallback web address in the card editor.","Záložní adresu webu nastav v editoru karty.","A tartalék webcímet a kártyaszerkesztőben állíthatod be.","Ustaw zapasowy adres strony w edytorze karty.","Die Ersatz-Webadresse im Karteneditor festlegen.","Définissez l’adresse web de secours dans l’éditeur de carte."],"Dopúšťač":["Top-up device","Dopouštěč","Utántöltő","Urządzenie uzupełniające","Nachfüllgerät","Appareil de remplissage"],"Vynuluje iba počítadlo ochranného limitu.":["Resets only the protective limit counter.","Vynuluje pouze počítadlo ochranného limitu.","Csak a védelmi korlát számlálóját nullázza.","Zeruje tylko licznik limitu ochronnego.","Setzt nur den Zähler des Schutzlimits zurück.","Réinitialise uniquement le compteur de limite de protection."],"Automaticky (ak je iba jeden)":["Automatic (if only one)","Automaticky (pokud je jen jeden)","Automatikus (ha csak egy van)","Automatycznie (gdy jest tylko jedno)","Automatisch (wenn nur eines vorhanden)","Automatique (s’il n’y en a qu’un)"],"História nedostupná":["History unavailable","Historie nedostupná","Az előzmények nem érhetők el","Historia niedostępna","Verlauf nicht verfügbar","Historique indisponible"],"História nie je dostupná":["History is unavailable","Historie není dostupná","Az előzmények nem érhetők el","Historia jest niedostępna","Verlauf ist nicht verfügbar","L’historique n’est pas disponible"],"Posledné dopúšťanie":["Last top-up","Poslední dopouštění","Utolsó utántöltés","Ostatnie uzupełnianie","Letzte Nachfüllung","Dernier remplissage"],"zostáva v zásobníku":["remaining in reservoir","zbývá v zásobníku","a tartályban maradt","pozostało w zbiorniku","im Vorratsbehälter verbleibend","restant dans le réservoir"],"Od polnoci podľa časového pásma Home Assistanta":["Since midnight in the Home Assistant time zone","Od půlnoci v časovém pásmu Home Assistanta","Éjféltől a Home Assistant időzónája szerint","Od północy w strefie czasowej Home Assistant","Seit Mitternacht in der Zeitzone von Home Assistant","Depuis minuit dans le fuseau de Home Assistant"],"Nepodporovaný jazyk.":["Unsupported language.","Nepodporovaný jazyk.","Nem támogatott nyelv.","Nieobsługiwany język.","Nicht unterstützte Sprache.","Langue non prise en charge."],"Vypnutá":["Off","Vypnuté","Kikapcsolva","Wyłączona","Aus","Arrêtée"],"V nastavení karty vyber dopúšťač Aquivo.":["Select the Aquivo top-up device in the card settings.","V nastavení karty vyber dopouštěč Aquivo.","Válaszd ki az Aquivo utántöltőt a kártya beállításaiban.","Wybierz urządzenie Aquivo w ustawieniach karty.","Das Aquivo-Nachfüllgerät in den Karteneinstellungen auswählen.","Sélectionnez l’appareil Aquivo dans les réglages de la carte."],"Späť":["Back","Zpět","Vissza","Wstecz","Zurück","Retour"],"Reset počítadla":["Reset counter","Reset počítadla","Számláló nullázása","Wyzeruj licznik","Zähler zurücksetzen","Réinitialiser le compteur"],"Najprv ulož kalibráciu pumpy.":["Save the pump calibration first.","Nejprve ulož kalibraci čerpadla.","Előbb mentsd a szivattyú kalibrálását.","Najpierw zapisz kalibrację pompy.","Zuerst die Pumpenkalibrierung speichern.","Enregistrez d’abord l’étalonnage de la pompe."],"Dopúšťač Aquivo ATO sa ešte nenašiel. Najprv ho pridaj cez Zigbee2MQTT.":["Aquivo ATO has not been found yet. Add it through Zigbee2MQTT first.","Dopouštěč Aquivo ATO zatím nebyl nalezen. Nejprve ho přidej přes Zigbee2MQTT.","Az Aquivo ATO még nem található. Előbb add hozzá a Zigbee2MQTT-n keresztül.","Nie znaleziono jeszcze Aquivo ATO. Najpierw dodaj je przez Zigbee2MQTT.","Aquivo ATO wurde noch nicht gefunden. Zuerst über Zigbee2MQTT hinzufügen.","Aquivo ATO n’a pas encore été trouvé. Ajoutez-le d’abord via Zigbee2MQTT."],"Uložiť skutočný zostatok":["Save actual remaining volume","Uložit skutečný zůstatek","Tényleges mennyiség mentése","Zapisz rzeczywistą ilość","Tatsächlichen Vorrat speichern","Enregistrer le volume réel"],"Načítavam dnešnú spotrebu":["Loading today’s usage","Načítám dnešní spotřebu","Mai fogyasztás betöltése","Wczytywanie dzisiejszego zużycia","Heutiger Verbrauch wird geladen","Chargement de la consommation du jour"],"Dnešný údaj nie je dostupný v histórii":["Today’s value is unavailable in history","Dnešní údaj není v historii dostupný","A mai adat nem érhető el az előzményekben","Dzisiejsza wartość jest niedostępna w historii","Heutiger Wert ist im Verlauf nicht verfügbar","La valeur du jour n’est pas disponible dans l’historique"],"Aktuálny prietok:":["Current flow rate:","Aktuální průtok:","Aktuális térfogatáram:","Bieżący przepływ:","Aktueller Durchfluss:","Débit actuel :"],"Vyplniť plný objem":["Fill in full capacity","Vyplnit plný objem","Teljes kapacitás megadása","Wpisz pełną pojemność","Volle Kapazität eintragen","Saisir la pleine capacité"],"Vynuluje spotrebu ochranného 24-hodinového obdobia a otvorí nový rozpočet dopúšťania. Zostatok v bandaske, kalibrácia a celková spotreba zostanú zachované. AUTO sa samo nezapne.":["Clears usage for the protective 24-hour period and starts a new top-up allowance. Remaining water, calibration and lifetime usage are preserved. AUTO will not turn on by itself.","Vynuluje spotřebu ochranného 24hodinového období a otevře nový limit. Zůstatek vody, kalibrace a celková spotřeba se zachovají. AUTO se samo nezapne.","Nullázza a védelmi 24 órás időszak fogyasztását, és új keretet nyit. A vízkészlet, a kalibrálás és az összes fogyasztás megmarad. Az AUTO nem kapcsol be magától.","Zeruje zużycie w ochronnym okresie 24 godzin i rozpoczyna nowy limit. Zapas wody, kalibracja i zużycie całkowite zostają zachowane. AUTO nie włączy się samo.","Setzt den Verbrauch des 24-Stunden-Schutzzeitraums zurück und beginnt ein neues Nachfüllbudget. Wasservorrat, Kalibrierung und Gesamtverbrauch bleiben erhalten. AUTO schaltet sich nicht selbst ein.","Remet à zéro la consommation de la période de protection de 24 heures et ouvre un nouveau quota. La réserve, l’étalonnage et le total sont conservés. AUTO ne s’active pas seul."],"Skontroluj kábel a konektor. Po oprave potvrď alarm.":["Check the cable and connector. Acknowledge the alarm after repair.","Zkontroluj kabel a konektor. Po opravě potvrď alarm.","Ellenőrizd a kábelt és a csatlakozót. Javítás után nyugtázd a riasztást.","Sprawdź przewód i złącze. Po naprawie potwierdź alarm.","Kabel und Stecker prüfen. Nach der Reparatur den Alarm bestätigen.","Vérifiez le câble et le connecteur. Après réparation, acquittez l’alarme."],"Načítavam zariadenia…":["Loading devices…","Načítám zařízení…","Eszközök betöltése…","Wczytywanie urządzeń…","Geräte werden geladen…","Chargement des appareils…"],"Dopúšťa":["Topping up","Dopouští","Utántöltés","Uzupełnia","Füllt nach","Remplissage"],"Potvrdiť alarm":["Acknowledge alarm","Potvrdit alarm","Riasztás nyugtázása","Potwierdź alarm","Alarm bestätigen","Acquitter l’alarme"],"Dopúšťanie blokuje alarm. Podrobnosti skontroluj na zariadení.":["An alarm is blocking top-ups. Check the device for details.","Dopouštění blokuje alarm. Podrobnosti zkontroluj na zařízení.","Egy riasztás blokkolja az utántöltést. A részleteket az eszközön ellenőrizd.","Alarm blokuje uzupełnianie. Sprawdź szczegóły na urządzeniu.","Ein Alarm blockiert das Nachfüllen. Details am Gerät prüfen.","Une alarme bloque le remplissage. Consultez les détails sur l’appareil."],"Plavák":["Float switch","Plovák","Úszókapcsoló","Pływak","Schwimmerschalter","Flotteur"],"Jazyk":["Language","Jazyk","Nyelv","Język","Sprache","Langue"],"Hladina je v poriadku":["Water level is OK","Hladina je v pořádku","A vízszint rendben van","Poziom wody jest prawidłowy","Wasserstand ist in Ordnung","Niveau d’eau correct"],"Chyba plaváka alebo kábla":["Float or cable fault","Chyba plováku nebo kabelu","Úszó- vagy kábelhiba","Błąd pływaka lub przewodu","Schwimmer- oder Kabelfehler","Défaut du flotteur ou du câble"],"Podľa jazyka HASS":["Follow HASS language","Podle jazyka HASS","A HASS nyelve szerint","Zgodnie z językiem HASS","Sprache von HASS verwenden","Selon la langue de HASS"],"Doplnil si vodu?":["Did you refill the water?","Doplnil jsi vodu?","Feltöltötted a vizet?","Czy uzupełniono wodę?","Wasser aufgefüllt?","Avez-vous ajouté de l’eau ?"],"Chyba ukladania nastavení. Výstup je zablokovaný.":["Settings storage error. Output is blocked.","Chyba ukládání nastavení. Výstup je zablokován.","Beállításmentési hiba. A kimenet le van tiltva.","Błąd zapisu ustawień. Wyjście jest zablokowane.","Fehler beim Speichern. Ausgang ist gesperrt.","Erreur de sauvegarde des réglages. La sortie est bloquée."],"AUTO zatiaľ nie je pripravené. Podrobnosti sú na webe ATO.":["AUTO is not ready yet. See the ATO web interface for details.","AUTO zatím není připravené. Podrobnosti jsou na webu ATO.","Az AUTO még nem kész. Részletek az ATO webfelületén.","AUTO nie jest jeszcze gotowe. Szczegóły na stronie ATO.","AUTO ist noch nicht bereit. Details in der ATO-Weboberfläche.","AUTO n’est pas encore prêt. Consultez l’interface web ATO."],"Dosiahnutý limit jedného dopúšťania. Skontroluj hladinu a plavák.":["Single top-up limit reached. Check the water level and float switch.","Dosažen limit jednoho dopouštění. Zkontroluj hladinu a plovák.","Elérted az egyszeri utántöltési korlátot. Ellenőrizd a vízszintet és az úszókapcsolót.","Osiągnięto limit jednego uzupełniania. Sprawdź poziom wody i pływak.","Limit für einen Nachfüllvorgang erreicht. Wasserstand und Schwimmer prüfen.","Limite d’un remplissage atteinte. Vérifiez le niveau et le flotteur."],"Dosiahnutý limit dopúšťania. Skontroluj hladinu a počítadlo.":["Top-up limit reached. Check the water level and counter.","Dosažen limit dopouštění. Zkontroluj hladinu a počítadlo.","Elérted az utántöltési korlátot. Ellenőrizd a vízszintet és a számlálót.","Osiągnięto limit uzupełniania. Sprawdź poziom wody i licznik.","Nachfülllimit erreicht. Wasserstand und Zähler prüfen.","Limite de remplissage atteinte. Vérifiez le niveau et le compteur."],"Načítavam dopúšťač…":["Loading top-up device…","Načítám dopouštěč…","Utántöltő betöltése…","Wczytywanie urządzenia…","Nachfüllgerät wird geladen…","Chargement de l’appareil…"],"Uložiť kalibráciu":["Save calibration","Uložit kalibraci","Kalibrálás mentése","Zapisz kalibrację","Kalibrierung speichern","Enregistrer l’étalonnage"],"Doplniť zásobník ↗":["Refill reservoir ↗","Doplnit zásobník ↗","Tartály feltöltése ↗","Uzupełnij zbiornik ↗","Vorratsbehälter auffüllen ↗","Remplir le réservoir ↗"],"Reset počítadla limitu?":["Reset the limit counter?","Reset počítadla limitu?","Nullázod a korlátszámlálót?","Wyzerować licznik limitu?","Limitzähler zurücksetzen?","Réinitialiser le compteur de limite ?"],"Zariadenie je nedostupné. SERVICE sa môžeš pokúsiť odoslať.":["Device unavailable. You can still try sending SERVICE.","Zařízení je nedostupné. SERVICE se můžeš pokusit odeslat.","Az eszköz nem érhető el. A SERVICE parancsot megpróbálhatod elküldeni.","Urządzenie niedostępne. Możesz spróbować wysłać SERVICE.","Gerät nicht erreichbar. SERVICE kann trotzdem gesendet werden.","Appareil indisponible. Vous pouvez tenter d’envoyer SERVICE."],"Čas merania (s)":["Measurement time (s)","Čas měření (s)","Mérési idő (s)","Czas pomiaru (s)","Messdauer (s)","Durée de mesure (s)"],"Spustiť meranie":["Start measurement","Spustit měření","Mérés indítása","Rozpocznij pomiar","Messung starten","Démarrer la mesure"],"Zastaviť pumpu":["Stop pump","Zastavit pumpu","Szivattyú leállítása","Zatrzymaj pompę","Pumpe stoppen","Arrêter la pompe"],"Zásobník":["Reservoir","Zásobník","Tartály","Zbiornik","Vorrat","Réservoir"],"Z limitu za 24 h":["24 h limit used","Z limitu za 24 h","24 órás keretből","Z limitu 24 h","Vom 24-h-Limit","Du plafond de 24 h"],"Využitie limitu":["Limit used","Využití limitu","Felhasznált keret","Wykorzystany limit","Limitverbrauch","Limite utilisée"],"Doplniť zásobník":["Refill reservoir","Doplnit zásobník","Tartály feltöltése","Uzupełnij zbiornik","Vorrat auffüllen","Remplir le réservoir"],"Dopúšťanie":["Top-ups","Dopouštění","Utántöltés","Uzupełnianie","Nachfüllung","Remplissage"],"Podrobnosti":["Details","Podrobnosti","Részletek","Szczegóły","Details","Détails"],"Prietok pumpy":["Pump flow","Průtok čerpadla","Szivattyú vízhozama","Przepływ pompy","Pumpenleistung","Débit de la pompe"],"Spotreba celkom":["Total usage","Celková spotřeba","Teljes fogyasztás","Łączne zużycie","Gesamtverbrauch","Consommation totale"],"Ochranný limit platí pre 24-hodinové obdobie zariadenia. Dnešnú spotrebu počíta Home Assistant od polnoci.":["The safety limit covers the device’s 24-hour period. Home Assistant counts today’s usage from midnight.","Ochranný limit platí pro 24hodinové období zařízení. Dnešní spotřebu počítá Home Assistant od půlnoci.","A védelmi korlát a készülék 24 órás időszakára vonatkozik. A Home Assistant éjféltől számolja a mai fogyasztást.","Limit ochronny dotyczy 24-godzinnego okresu urządzenia. Home Assistant liczy dzisiejsze zużycie od północy.","Das Schutzlimit gilt für den 24-Stunden-Zeitraum des Geräts. Home Assistant zählt den heutigen Verbrauch ab Mitternacht.","La limite de sécurité couvre la période de 24 h de l’appareil. Home Assistant calcule la consommation du jour depuis minuit."],"Plná nádoba":["Full tank","Plná nádoba","Tele tartály","Pełny zbiornik","Voller Behälter","Réservoir plein"],"Aktuálny zostatok":["Current volume","Aktuální zůstatek","Jelenlegi mennyiség","Obecna ilość","Aktueller Vorrat","Volume actuel"],"Na uloženie zostatku najprv prepni na SERVICE. Dopúšťanie sa pozastaví.":["Switch to SERVICE before saving the volume. Automatic top-ups will pause.","Před uložením zůstatku přepni na SERVICE. Dopouštění se pozastaví.","Mentés előtt válts SERVICE módra. Az utántöltés szünetelni fog.","Przed zapisaniem ilości przełącz na SERVICE. Dolewanie zostanie wstrzymane.","Vor dem Speichern auf SERVICE wechseln. Die Nachfüllung wird pausiert.","Passez en mode SERVICE avant d’enregistrer le volume. Le remplissage sera suspendu."],"Čas merania skrátiť o 5 s":["Decrease duration by 5 s","Zkrátit měření o 5 s","Mérés rövidítése 5 másodperccel","Skróć pomiar o 5 s","Messzeit um 5 s verkürzen","Réduire la durée de 5 s"],"Čas merania predĺžiť o 5 s":["Increase duration by 5 s","Prodloužit měření o 5 s","Mérés hosszabbítása 5 másodperccel","Wydłuż pomiar o 5 s","Messzeit um 5 s verlängern","Augmenter la durée de 5 s"],"Zostatok je uložený. Ak si doplnil vodu, potvrď alarm prázdnej nádoby. Potom môžeš zapnúť AUTO.":["Water level saved. If you have refilled the reservoir, acknowledge the empty alarm. You can then enable AUTO.","Zůstatek je uložený. Pokud jsi doplnil vodu, potvrď alarm prázdného zásobníku. Pak můžeš zapnout AUTO.","A vízmennyiség mentve. Ha feltöltötted a tartályt, nyugtázd az üres tartály riasztását. Ezután bekapcsolhatod az AUTO módot.","Zapisano ilość wody. Po uzupełnieniu wody potwierdź alarm pustego zbiornika. Następnie możesz włączyć AUTO.","Füllstand gespeichert. Wenn du Wasser nachgefüllt hast, bestätige den Alarm für den leeren Behälter. Danach kannst du AUTO einschalten.","Volume enregistré. Si tu as rempli le réservoir, confirme l’alarme de réservoir vide. Tu pourras ensuite activer AUTO."],"Zostatok je uložený. Alarm prázdnej nádoby potvrď na webe ATO.":["Water level saved. Acknowledge the empty reservoir alarm on the ATO web page.","Zůstatek je uložený. Alarm prázdného zásobníku potvrď na webu ATO.","A vízmennyiség mentve. Nyugtázd az üres tartály riasztását az ATO weboldalán.","Zapisano ilość wody. Potwierdź alarm pustego zbiornika na stronie ATO.","Füllstand gespeichert. Bestätige den Alarm für den leeren Behälter auf der ATO-Webseite.","Volume enregistré. Confirme l’alarme de réservoir vide sur la page web ATO."],"Dopúšťanie za 7 dní":["Top-ups over 7 days","Dopouštění za 7 dní","Utántöltés 7 nap alatt","Uzupełnianie przez 7 dni","Nachfüllung in 7 Tagen","Remplissage sur 7 jours"],"Zavrieť graf":["Close chart","Zavřít graf","Diagram bezárása","Zamknij wykres","Diagramm schließen","Fermer le graphique"],"Údaje za {n}/7 dní":["Data for {n}/7 days","Údaje za {n}/7 dní","Adatok {n}/7 napra","Dane z {n}/7 dni","Daten für {n}/7 Tage","Données sur {n}/7 jours"],"Spolu {amount}":["Total {amount}","Celkem {amount}","Összesen {amount}","Łącznie {amount}","Insgesamt {amount}","Total {amount}"],"Bez údajov":["No data","Bez údajů","Nincs adat","Brak danych","Keine Daten","Aucune donnée"],"Pomlčka označuje deň bez úplných údajov.":["A dash marks a day with incomplete data.","Pomlčka označuje den bez úplných údajů.","A kötőjel hiányos adatokkal rendelkező napot jelöl.","Kreska oznacza dzień z niepełnymi danymi.","Ein Strich kennzeichnet einen Tag mit unvollständigen Daten.","Un tiret indique un jour avec des données incomplètes."],"Automaticky":["Automatic","Automaticky","Automatikus","Automatycznie","Automatisch","Automatique"],"Online":["Online","Online","Elérhető","Online","Online","En ligne"],"Alarm":["Alarm","Alarm","Riasztás","Alarm","Alarm","Alarme"],"Beží":["Running","Běží","Működik","Pracuje","Läuft","En marche"],"Zapnúť AUTO":["Enable AUTO","Zapnout AUTO","AUTO bekapcsolása","Włącz AUTO","AUTO einschalten","Activer AUTO"],"AUTO je zapnuté":["AUTO is enabled","AUTO je zapnuté","Az AUTO be van kapcsolva","AUTO jest włączone","AUTO ist eingeschaltet","AUTO est activé"],"SERVICE / zastaviť":["SERVICE / stop","SERVICE / zastavit","SERVICE / leállítás","SERVICE / zatrzymaj","SERVICE / stoppen","SERVICE / arrêter"],"Nepodarilo sa načítať entity. Skús obnoviť stránku.":["Could not load entities. Reload the page.","Nepodařilo se načíst entity. Obnov stránku.","Az entitások nem tölthetők be. Frissítsd az oldalt.","Nie udało się wczytać encji. Odśwież stronę.","Entitäten konnten nicht geladen werden. Seite neu laden.","Impossible de charger les entités. Rechargez la page."],"Reset vyžaduje SERVICE a vypnutú pumpu.":["Reset requires SERVICE and a stopped pump.","Reset vyžaduje SERVICE a vypnuté čerpadlo.","A nullázáshoz SERVICE mód és álló szivattyú szükséges.","Reset wymaga SERVICE i wyłączonej pompy.","Zurücksetzen erfordert SERVICE und eine ausgeschaltete Pumpe.","La réinitialisation nécessite SERVICE et une pompe arrêtée."],"Odosielam príkaz…":["Sending command…","Odesílám příkaz…","Parancs küldése…","Wysyłanie polecenia…","Befehl wird gesendet…","Envoi de la commande…"],"Príkaz bol odoslaný.":["Command sent.","Příkaz byl odeslán.","Parancs elküldve.","Polecenie wysłane.","Befehl gesendet.","Commande envoyée."],"Čakám na potvrdenie stavu…":["Waiting for state confirmation…","Čekám na potvrzení stavu…","Várakozás az állapot visszaigazolására…","Oczekiwanie na potwierdzenie stanu…","Warten auf Zustandsbestätigung…","En attente de confirmation de l’état…"],"Príkaz sa nepodaril.":["Command failed.","Příkaz se nezdařil.","A parancs sikertelen.","Polecenie nie powiodło się.","Befehl fehlgeschlagen.","Échec de la commande."],"Zadaj platný zostatok a ponechaj SERVICE s vypnutou pumpou.":["Enter a valid remaining volume and keep SERVICE with the pump off.","Zadej platný zůstatek a ponech SERVICE s vypnutým čerpadlem.","Adj meg érvényes vízmennyiséget, és hagyd SERVICE módban, álló szivattyúval.","Podaj prawidłową ilość wody i pozostaw SERVICE z wyłączoną pompą.","Gültigen Vorrat eingeben und SERVICE mit ausgeschalteter Pumpe beibehalten.","Saisissez un volume valide et gardez SERVICE avec la pompe arrêtée."],"Nepodarilo sa načítať zariadenia.":["Could not load devices.","Nepodařilo se načíst zařízení.","Az eszközök nem tölthetők be.","Nie udało się wczytać urządzeń.","Geräte konnten nicht geladen werden.","Impossible de charger les appareils."],"Automaticky zo zariadenia":["Automatically from device","Automaticky ze zařízení","Automatikusan az eszközről","Automatycznie z urządzenia","Automatisch vom Gerät","Automatiquement depuis l’appareil"],"Aquivo · Akváriový dopúšťač":["Aquivo · Aquarium top-up","Aquivo · Akvarijní dopouštěč","Aquivo · Akvárium-utántöltő","Aquivo · Dolewka akwariowa","Aquivo · Aquarium-Nachfüllung","Aquivo · Remplissage d’aquarium"],"Zostatok vody, dopúšťanie a bezpečné ovládanie AUTO / SERVICE.":["Water reserve, top-ups and safe AUTO / SERVICE controls.","Zůstatek vody, dopouštění a bezpečné ovládání AUTO / SERVICE.","Vízkészlet, utántöltés és biztonságos AUTO / SERVICE vezérlés.","Zapas wody, uzupełnianie i bezpieczne sterowanie AUTO / SERVICE.","Wasservorrat, Nachfüllen und sichere AUTO-/SERVICE-Steuerung.","Réserve d’eau, remplissage et commandes AUTO / SERVICE sûres."]});
/* Aquivo ATO Card 1.5.0 — local dashboard UI, no external dependencies. */
const VERSION = '1.5.0';
const registryCache = new WeakMap();
const FIELDS = {
  mode: ['binary_output_1', 'Automatické dopúšťanie', 'switch'],
  web_ip_high: ["analog_input_70", "Web IPv4 horná časť", "sensor"],
  web_ip_low: ["analog_input_71", "Web IPv4 dolná časť", "sensor"],
  web_ip_check: ["analog_input_72", "Web IPv4 kontrola", "sensor"],
  percent: ['analog_in_percentage_9', 'Zostatok zásobníka', 'sensor'],
  remaining: ['analog_input_3', 'Zostávajúca voda', 'sensor'],
  daily: ['analog_input_4', 'Spotreba za aktuálne 24 h', 'sensor'],
  total: ['analog_input_5', 'Celková spotreba vody', 'sensor'],
  pump: ['binary_input_10', 'Pumpa beží', 'binary_sensor'],
  low: ['binary_input_11', 'Plavák žiada dopúšťanie', 'binary_sensor'],
  fault: ['binary_input_12', 'Alarm dopúšťača', 'binary_sensor'],
  ready: ['binary_input_13', 'Pripravené na AUTO', 'binary_sensor'],
  calibrating: ['binary_input_14', 'Prebieha kalibrácia', 'binary_sensor'],
  faultCode: ['analog_input_2', 'Kód alarmu', 'sensor'],
  flow: ['analog_input_6', 'Kalibrovaný prietok pumpy', 'sensor'],
  calibration: ['analog_input_7', 'Dĺžka neuloženého merania', 'sensor'],
  calRemaining: ['analog_input_8','Zostávajúci čas kalibrácie','sensor'],
  calDuration: ['analog_output_25','Nastaviť dĺžku kalibrácie','number'],
  calVolume: ['analog_output_26','Uložiť nameraný objem','number'],
  calToggle: ['binary_output_32','Spustiť kalibráciu pumpy','switch'],
  calDiscard: ['binary_output_33','Zrušiť neuložené meranie','switch'],
  dailyLimit: ['analog_output_22', 'Limit dopúšťania za 24 h', 'number'],
  capacity: ['analog_output_20', 'Objem zásobníka', 'number'],
  refill: ['analog_output_21', 'Zostatok po doplnení vody', 'number'],
  clear: ['binary_output_30', 'Potvrdiť alarm', 'switch'],
  reset: ['binary_output_34', 'Reset počítadla limitu', 'switch'],
};
const validState = s => s && !['unknown', 'unavailable'].includes(s.state);
const normalize = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function webAddress(value) {
  if (!String(value || '').trim()) return '';
  try {
    const raw=String(value).trim();
    const url=new URL(raw.includes('://')?raw:'http://'+raw);
    return ['http:','https:'].includes(url.protocol) && !url.username && !url.password ? url.href : '';
  } catch { return ''; }
}
function historySamples(rows) {
  return (Array.isArray(rows)?rows:[]).map(r=>({v:r.s??r.state,t:typeof r.lu==='number'?r.lu*1000:Date.parse(r.last_changed??r.last_updated)}))
    .filter(r=>Number.isFinite(r.t)).sort((a,b)=>a.t-b.t);
}
function settledCounter(history,pumpId,totalId,now) {
  const pumps=historySamples(history?.[pumpId]).filter(r=>r.t<=now);
  const totals=historySamples(history?.[totalId]).filter(r=>r.t<=now);
  let active=null,stop=null,previous;
  for(const r of pumps){
    if(r.v==='on'&&previous==='off')active=r.t;
    else if(r.v==='off'&&previous==='on'&&active!==null){stop=r.t;active=null;}
    else if(!['on','off'].includes(r.v)){active=null;stop=null;}
    previous=r.v;
  }
  if(!['on','off'].includes(previous)||previous==='on'&&active===null)return null;
  const pending=active!==null || stop!==null&&now<stop+75000;
  // Freeze at the last completed reporting window. Later stale packets must
  // not rewrite today's sum. An active run is added only after it settles.
  let cutoff=active!==null?active-2000:stop!==null?Math.min(now,stop+75000):now;
  if(pending&&active===null){
    const start=pumps.filter(r=>r.v==='on'&&r.t<stop).at(-1)?.t;
    cutoff=start!==undefined?start-2000:cutoff;
  }
  // Lifetime resets and substantial idle ledger corrections are genuine
  // changes; do not conceal them behind a frozen completed-cycle snapshot.
  if(!pending){
    let previousValue;
    for(const r of totals){const n=Number(r.v);
      if(r.t>cutoff&&Number.isFinite(n)&&(n===0||previousValue!==undefined&&previousValue-n>25))cutoff=now;
      previousValue=Number.isFinite(n)?n:undefined;
    }
  }
  const sample=totals.filter(r=>r.t<=cutoff).at(-1);
  const value=sample&&String(sample.v??'').trim()!==''&&Number.isFinite(Number(sample.v))&&Number(sample.v)>=0?Number(sample.v):null;
  return {value,cutoff,pending,retryAt:active===null&&pending?stop+76000:null};
}
function lastFilling(history, pumpId, totalId, calibrationId, now) {
  const pumps=historySamples(history?.[pumpId]),totals=historySamples(history?.[totalId]);
  const calibration=historySamples(history?.[calibrationId]);
  const at=(rows,t)=>{let found;for(const r of rows){if(r.t>t)break;found=r;}return found;};
  let previous,active=null,last=null;
  for(let i=0;i<pumps.length;i++){
    const sample=pumps[i];
    if(sample.v==='on' && previous==='off')active=sample.t;
    else if(sample.v==='off' && previous==='on' && active!==null){
      const initial=at(calibration,active);
      // A reporting gap or an unknown calibration mode cannot prove a fill.
      const clean=initial?.v==='off' && !calibration.some(r=>r.t>active&&r.t<=sample.t&&r.v!=='off');
      if(clean){
        const next=pumps.slice(i+1).find(r=>r.v==='on');
        // Endpoint clusters are reported independently. Give the final total
        // one SDK refresh (60 s) plus the paced queue, and exclude initial
        // increments that can be delivered just before the pump ON report.
        const end=Math.min(sample.t+75000,now,next?next.t-2000:Infinity);
        const before=at(totals,active-2000),after=at(totals,end);
        const value=r=>r&&r.v!==null&&String(r.v).trim()!==''&&Number.isFinite(Number(r.v))&&Number(r.v)>=0?Number(r.v):null;
        let ml=value(before)!==null&&value(after)!==null?value(after)-value(before):null;
        const segment=[before,...totals.filter(r=>r.t>active-2000&&r.t<=end)].filter(Boolean);
        let peak=value(before);
        for(const row of segment){
          const current=value(row);
          // A completed fill is an endpoint difference, not a sum of updates.
          // Small stale values and the bounded (<=25 ml) reservation settlement
          // may decrease temporarily or permanently. Resets, larger corrections
          // and reporting gaps still invalidate the estimate.
          if(current===null || (peak!==null && peak-current>25))ml=null;
          if(current!==null)peak=Math.max(peak??current,current);
        }
        last={start:active,end:sample.t,ml:ml!==null&&ml>=0?ml:null,pending:now<sample.t+75000&&(!next||now<next.t)};
      }
      active=null;
    } else if(!['on','off'].includes(sample.v))active=null;
    previous=sample.v;
  }
  return last;
}
function calendarWindow(now, timeZone) {
  const formatter = new Intl.DateTimeFormat('en-CA', {timeZone, year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'});
  const parts = stamp => Object.fromEntries(formatter.formatToParts(new Date(stamp)).filter(p=>p.type!=='literal').map(p=>[p.type, Number(p.value)]));
  const p=parts(now), local=Date.UTC(p.year,p.month-1,p.day);let start=local;
  // Resolve the offset at midnight itself, including 23/25-hour DST days.
  for(let i=0;i<4;i++){const q=parts(start);const represented=Date.UTC(q.year,q.month-1,q.day,q.hour,q.minute,q.second);const shift=represented-local;if(!shift)break;start-=shift;}
  return {key:`${timeZone}|${p.year}-${p.month}-${p.day}`, start:new Date(start).toISOString()};
}
function weekStarts(now, timeZone) {
  // Crossing midnight by a millisecond also finds the previous day on DST weekends.
  const starts=[];
  for(let i=6;i>=0;i--){
    starts[i]=Date.parse(calendarWindow(now,timeZone).start);
    now=starts[i]-1;
  }
  return starts;
}
function weeklyTotals(rows, starts) {
  const samples=historySamples(rows);
  let index=0, value=null, offset=0;
  // Share each midnight reading between the closing and opening day. A gap
  // across midnight gives no defensible way to split the volume between them.
  const readings=starts.map(midnight=>{
    while(index<samples.length && samples[index].t<=midnight){
      const raw=samples[index++].v;
      const next=raw==null||String(raw).trim()===''?NaN:Number(raw);
      if(next===0 && value>0)offset+=value;
      value=Number.isFinite(next)&&next>=0?next:null;
    }
    return value===null?null:offset+value;
  });
  return readings.slice(1).map((end,i)=>end===null||readings[i]===null?null:Math.max(0,end-readings[i]));
}
function weekColumns(detail) {
  const tag=detail?'button':'span',prefix=detail?'week-day-':'week-mini-';
  return Array.from({length:7},(_,i)=>{
    const id=prefix+i;
    return '<'+tag+' id="'+id+'" class="week-column"'+(detail?' type="button"':'')+'>'+
      '<span class="week-track"><span class="week-bar"></span>'+
      (detail?'<span class="week-amount" id="week-amount-'+i+'"></span>':'')+'</span>'+
      '<span class="week-label" id="'+id+'-label"></span>'+
      (detail?'<span class="week-date" id="week-date-'+i+'"></span>':'')+'</'+tag+'>';
  }).join('');
}
function historyAnchor(rows, start, current, queriedAt) {
  const stamp=v=>typeof v==='number'?v*1000:Date.parse(v);
  const values=(Array.isArray(rows)?rows:[]).filter(s=>{const v=s.s??s.state;return v!==null&&v!==undefined&&String(v).trim()!=='';}).map(s=>({v:Number(s.s??s.state),t:stamp(s.lu??s.last_updated??s.last_changed)}))
    .filter(s=>Number.isFinite(s.v)&&s.v>=0&&Number.isFinite(s.t)).sort((a,b)=>a.t-b.t);
  if(!values.length || (values[0].t>Date.parse(start)+1000 && values[0].v!==0))return null;
  // Include the state visible when the query began, while Recorder catches up.
  if(current!==null && Number.isFinite(current))values.push({v:current,t:queriedAt});
  const base=values[0].v;let previous=base,offset=0;
  for(const sample of values.slice(1)){
    // A reset to zero starts a new lifetime segment. Nonzero corrections
    // remain corrections and must not be counted as additional water.
    if(sample.v===0 && previous>0)offset+=previous;
    previous=sample.v;
  }
  return {base,offset};
}
function devicesFor(registry) {
  return registry.devices.filter(d => d.manufacturer === 'Aquivo' && (d.model_id === 'AQUIVO-ATO-ZB' || /(?:^|[^A-Z0-9])AQUIVO-ATO-ZB(?:$|[^A-Z0-9])/.test(d.model || '')));
}
function mapEntities(registry, deviceId) {
  const entities = registry.entities.filter(e => e.device_id === deviceId && !e.disabled_by);
  const map = {};
  for (const [field, [property, label, domain]] of Object.entries(FIELDS)) {
    const candidates = entities.filter(e => e.entity_id.startsWith(domain + '.'));
    const exact = candidates.filter(e => new RegExp('(?:^|_)' + property + '(?:_|$)').test(e.unique_id || ''));
    const named = candidates.filter(e => normalize(e.original_name) === normalize(label));
    const found = exact.length ? exact : named;
    if (found.length === 1) map[field] = found[0].entity_id;
  }
  return map;
}
async function getRegistry(hass, force = false) {
  const key = hass.connection || hass;
  const cached = registryCache.get(key);
  if (!force && cached && Date.now() - cached.time < 60000) return cached.promise;
  const promise = Promise.all([
    hass.callWS({type: 'config/device_registry/list'}),
    hass.callWS({type: 'config/entity_registry/list'}),
  ]).then(([devices, entities]) => ({devices, entities}));
  registryCache.set(key, {time: Date.now(), promise});
  promise.catch(() => { if (registryCache.get(key)?.promise === promise) registryCache.delete(key); });
  return promise;
}
// Inline artwork keeps the dashboard usable on the local network without a CDN.
const symbols = {
  network:'<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m10.5 8-4 7m7-7 4 7M8 18h8"/>',
  drop:'<path d="M12 2C10 6 5 10 5 14a7 7 0 0 0 14 0c0-4-5-8-7-12Z"/><path d="M8.5 14a3.5 3.5 0 0 0 3 3.5"/>',
  shield:'<path d="M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5Z"/><path d="M12 7v5l3 2"/>',
  sliders:'<path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>',
  add:'<path d="M12 5v14M5 12h14"/>',
  waves:'<path d="M2 7q2.5-3 5 0t5 0 5 0 5 0M2 12q2.5-3 5 0t5 0 5 0 5 0M2 17q2.5-3 5 0t5 0 5 0 5 0"/>',
  fish:'<path d="M2 12c5-7 11-7 16 0-5 7-11 7-16 0Zm16 0 4-4v8l-4-4ZM9 8q-3 4 0 8M6 11.8v.4M11 7l2-3 3 5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  expandWeek:'<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6m0 6 7-7"/>',
  closeWeek:'<path d="m6 6 12 12M6 18 18 6"/>',
  arrow:'<path d="m6 9 6 6 6-6"/>',
  date:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/>',
  warning:'<path d="M10 4 2 18q-1 3 2 3h16q3 0 2-3L14 4q-2-3-4 0ZM12 10v4m0 3v.2"/>'
};
const glyph=key=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+symbols[key]+'</svg>';
function lines(){
  const paths=Array.from({length:28},(_,i)=>
    '<path d="M -10 '+(96+i*3)+' C 220 '+(280-i*3)+' 398 '+(64+i*6)+' 596 '+(128+i*2)+' S 824 '+(25+i*6)+' 998 '+(56+i*3)+'"/>').join('');
  return '<svg class="sea" viewBox="0 0 920 195" preserveAspectRatio="none" fill="none" aria-hidden="true"><defs><linearGradient id="tide"><stop stop-color="#57efe2" stop-opacity=".48"/><stop offset=".34" stop-color="#43d2f3" stop-opacity=".025"/><stop offset=".55" stop-color="#49d6e0" stop-opacity=".055"/><stop offset=".8" stop-color="#5aede7" stop-opacity=".48"/><stop offset="1" stop-color="#52acff" stop-opacity=".3"/></linearGradient></defs><g stroke="url(#tide)" stroke-width=".76">'+paths+'</g></svg>';
}
// A small planted aquarium under the top-up spout.
const portrait=`<svg viewBox="0 0 144 144" aria-hidden="true">
  <defs>
    <linearGradient id="glass" x2="0" y2="1"><stop stop-color="#b9fff4"/><stop offset=".48" stop-color="#26c8cc"/><stop offset="1" stop-color="#005176"/></linearGradient>
    <linearGradient id="rim"><stop stop-color="#327480"/><stop offset=".12" stop-color="#98e1e2"/><stop offset=".42" stop-color="#d8fbf8"/><stop offset=".82" stop-color="#4491a4"/><stop offset="1" stop-color="#164159"/></linearGradient>
    <linearGradient id="fin" x2=".22" y2="1"><stop stop-color="#ffdf77"/><stop offset=".52" stop-color="#ff8c35"/><stop offset="1" stop-color="#ec4d25"/></linearGradient>
    <linearGradient id="drip" x2=".65" y2="1"><stop stop-color="#73e8ed"/><stop offset="1" stop-color="#0074a1"/></linearGradient>
    <clipPath id="bowl"><path d="M17 51h110v49q0 18-21 18H38q-21 0-21-18Z"/></clipPath>
  </defs>
  <ellipse cx="72" cy="119" rx="41" ry="5" fill="#00475a" opacity=".23"/>
  <path d="M58 48H22v51q0 17 17 17h66q17 0 17-17V48H85" fill="#bbf5ef" stroke="#347489" stroke-width="2"/>
  <path d="M36 112V32q0-12 12-12h14q10 0 10 10v2" fill="none" stroke="#132e44" stroke-width="9"/>
  <path d="M35 105V32q0-13 13-13h14q10 0 10 12" fill="none" stroke="#497787" stroke-width="3"/>
  <path d="M67 28h10v6H67z" fill="#183f54"/>
  <path d="M72 37c-2 4-7 10-7 14a7 7 0 1 0 14 0c0-4-5-10-7-14" fill="url(#drip)" stroke="#0c8ab3"/><path d="M68 51q0-2 2-5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
  <g clip-path="url(#bowl)">
    <path d="M16 65Q37 58 54 65T89 64T129 63V120H16Z" fill="url(#glass)"/>
    <path d="M16 65Q37 58 54 65T89 64T129 63" fill="none" stroke="#f3ffff" stroke-width="3"/>
    <path d="M68 65 34 119h26l24-54M95 62l-24 57h11l20-57" fill="#ecffff" opacity=".22"/>
    <path d="M20 110q34-9 53-1t53-4v21H17Z" fill="#173955"/>
    <path d="M34 111Q20 95 26 74q8 6 10 26-1-26 13-33 0 14-9 31 8-14 16-14-2 12-15 26M98 116q-11-8-13-19 10 1 15 10-7-14 4-27 4 11 0 21 3-20 15-24-1 14-12 25 6-6 16-8l-13 18" fill="#087568"/>
    <path d="M36 111q-2-22 8-31-1 13-8 31M33 109Q19 103 20 89q12 4 13 20M106 111q2-13 13-19-2 11-13 19M104 113q-16-9-13-20 9 4 13 20" fill="#73d26e"/>
    <path d="M24 111q8-11 17-3 9-16 24 4l13 6H21M78 119q19-16 28-8 11-10 18 0v9Z" fill="#275065"/>
    <path d="M35 110q13-14 26-1-13-5-26 1M87 114q9-8 19-4-10-1-19 4" fill="#719596"/>
    <g transform="translate(2 2) rotate(-8 70 84)">
      <path d="M61 84q-6-10-18-11l4 12-4 10q11 0 18-11M63 80l6-11 12 8M64 89l4 10 10-6" fill="url(#fin)" stroke="#cf5527" stroke-width=".8"/>
      <path d="M55 84q20-21 39 1-15 19-39-1" fill="url(#fin)" stroke="#dc5825" stroke-width="1.2"/>
      <path d="M61 83q12-10 22-4" fill="none" stroke="#ffe697" stroke-width="2"/>
      <path d="m77 86-11-1 6 5Z" fill="#e94f23"/><circle cx="85" cy="83" r="2.6" fill="#10354c"/><circle cx="85" cy="82" r=".8" fill="white"/>
    </g>
    <g stroke="white" fill="#c4fcff" fill-opacity=".4"><circle cx="98" cy="78" r="2.3"/><circle cx="94" cy="70" r="1.7"/><circle cx="55" cy="73" r="1.2"/></g>
    <path d="M24 56v40q0 9 6 12M120 59v24" stroke="white" stroke-width="3" opacity=".55" fill="none" stroke-linecap="round"/>
  </g>
  <path d="M58 51H17v49q0 18 21 18h68q21 0 21-18V51H85" stroke="#14475e" stroke-width="2.5" fill="none"/>
  <path d="M14 48h45v5H14ZM85 48h45v5H85Z" stroke="#25667b" fill="url(#rim)" stroke-linejoin="round" stroke-width="2"/>
</svg>`;
function dial(id, icon, label, content, volume) {
  return `<div class="meter" id="${id}">
    <div class="dial"><svg viewBox="0 0 164 112" aria-hidden="true">
      <defs><linearGradient id="${id}-color" x1="0" x2="1" y1=".35" y2="0"><stop stop-color="var(--start)"/><stop offset="1" stop-color="var(--end)"/></linearGradient></defs>
      <g stroke-width="9" stroke-linecap="round" fill="none">
        <path d="M12 95A71.2 71.2 0 1 1 152 95" stroke="var(--track)"/>
        <path id="${id}-arc" d="M12 95A71.2 71.2 0 1 1 152 95" stroke="url(#${id}-color)" pathLength="100" stroke-dasharray="0 100"/>
      </g>
      <path d="M23 93A60 60 0 1 1 141 93" stroke="var(--end)" stroke-opacity=".44" stroke-width="3" fill="none" pathLength="100" stroke-dasharray=".46 3.52"/>
    </svg><div class="reading">${glyph(icon)}<div><strong>${content}</strong><small>%</small></div></div></div>
    <div class="label">${label}</div>
    <div class="volume">${volume}</div>
  </div>`;
}

const CALIBRATION_PANEL=`<section id="panel-calibration" role="tabpanel" aria-labelledby="tab-calibration" hidden>
  <div class="cal-intro">
    <h2>${glyph('sliders')}<span data-i18n="Kalibrácia pumpy"></span></h2>
    <p class="note"><span data-i18n="Aktuálny prietok:"></span> <strong id="cal-flow"></strong></p>
    <p id="cal-status" class="cal-status" role="status" aria-live="polite"></p>
    <p class="note prep" data-i18n="Hadica musí byť naplnená vodou. Výtok nasmeruj do odmernej nádoby mimo akvária."></p>
    <a id="cal-web" class="cal-link prep" target="_blank" rel="noopener noreferrer" data-i18n="Naplnenie hadice na webe ATO ↗" hidden></a>
    <p class="cal-warning prep" data-i18n="Spustenie merania vynuluje odhad vody v zásobníku. Po kalibrácii znovu zadaj jeho skutočný zostatok."></p>
  </div>
  <div class="cal-body">
    <div class="prep">
      <label for="cal-duration" data-i18n="Čas merania (s)"></label>
      <div class="stepper">
        <button type="button" id="duration-minus" data-i18n-label="Čas merania skrátiť o 5 s">−</button>
        <input id="cal-duration" type="number" min="5" max="60" step="1" value="5" inputmode="numeric">
        <button type="button" id="duration-plus" data-i18n-label="Čas merania predĺžiť o 5 s">+</button>
      </div>
      <p class="note" data-i18n="Začni s 5 sekundami a odmernou nádobou aspoň 500 ml. Použi väčšiu nádobu pri dlhšom meraní. Zastav pred jej naplnením."></p>
    </div>
    <div class="cal-actions run-controls">
      <button id="cal-start" class="primary prep" data-i18n="Spustiť meranie"></button>
      <button id="cal-stop" class="stop" data-i18n="Zastaviť pumpu"></button>
    </div>
    <div id="cal-measure-row" hidden>
      <label for="cal-amount" data-i18n="Nameraný objem (ml)"></label>
      <input id="cal-amount" type="number" min="0.1" max="5000" step="0.1" inputmode="decimal">
      <p id="cal-candidate" class="note"></p>
      <div class="cal-actions">
        <button id="cal-save" class="primary" data-i18n="Uložiť kalibráciu"></button>
        <button id="cal-discard" data-i18n="Zrušiť neuložené meranie"></button>
      </div>
    </div>
    <p id="cal-error" class="notice error" role="status"></p>
    <div class="cal-finish">
      <p class="note" data-i18n="Po meraní zadaj zostatok vody v zásobníku. AUTO zapni až potom prepínačom vpravo hore."></p>
      <button id="cal-refill" class="control" data-i18n="Zadať zostatok zásobníka"></button>
      <p class="note" data-i18n="Nameraný objem sa podľa firmvéru započíta do spotreby a ochranného limitu."></p>
    </div>
  </div>
</section>`;

class AquivoAtoCard extends HTMLElement {
  constructor() {
    super(); this.attachShadow({mode: 'open'}); this._map = {}; this._registry = null;
    this._tab='overview';this._connectionEpoch=0;this._loading = false; this._command = null; this._message = ''; this._lastDraw = '';
    this._todaySerial=0;this._todayKey='';this._todayAnchor=null;this._todayPending=null;this._todayRetryAt=0;
    this._weekIndex=6;this._week=null;this._weekKey='';
    this._lastFillSerial=0;this._lastFillKey='';this._lastFill=null;this._lastFillPending=null;this._lastFillAt=0;
    this._settledCounter=null;
    this._resetFillTracking();
  }
  static getConfigElement() { return document.createElement('aquivo-ato-card-editor'); }
  static getStubConfig() { return {type: 'custom:aquivo-ato-card'}; }
  getCardSize() { return 8; }
  getGridOptions() { return {columns: 12, rows: 'auto', min_columns: 6}; }
  setConfig(config) {
    if(config.language && config.language!=='auto' && !CardLocale.supported(config.language)) throw new Error('Nepodporovaný jazyk.');
    if (config.device_id !== undefined && typeof config.device_id !== 'string') throw new Error(this._t("Neplatné zariadenie dopúšťača."));
    if(config.web_url && !webAddress(config.web_url))throw new Error(this._t("Zadaj platnú HTTP alebo HTTPS adresu webu ATO."));
    this._closeDialogs();clearTimeout(this._commandTimer);this._command=null;this._unconfirmed=null;this._message='';this._device=null;this._deviceId=null;this._tab='overview';
    this._week=null;this._weekKey='';clearTimeout(this._lastFillTimer);++this._lastFillSerial;this._lastFillKey='';this._lastFill=null;this._lastFillPending=null;this._lastFillAt=0;this._settledCounter=null;
    this._resetFillTracking();
    this._config = {...config}; this._registryAt = 0; this._lastDraw = '';this._map={};this._todayKey='';this._todayAnchor=null;this._todayPending=null;++this._todaySerial;this._create();this._switchTab('overview');this._resolve();this._render();
  }
  set hass(hass) {if(this._hass?.connection&&(this._hass.connection!==hass.connection||this._hass.user?.id!==hass.user?.id)){this._closeDialogs();this._connectionEpoch++;
      ++this._lastFillSerial;this._lastFillPending=null;this._lastFill=null;this._lastFillKey='';this._settledCounter=null;
      ++this._todaySerial;this._todayPending=null;this._todayKey='';this._todayAnchor=null;this._week=null;
      this._resetFillTracking();clearTimeout(this._lastFillTimer);this._command=null;this._unconfirmed=null;this._message='';clearTimeout(this._commandTimer);}this._hass = hass; this._resolve();this._loadToday();this._loadLastFill();this._render(); }
  connectedCallback() {
    this._create(); this._resolve();
    this._loadLastFill();
    this._poll ||= setInterval(() => { if (document.visibilityState !== 'hidden'){this._resolve(true);this._loadToday();this._loadLastFill();this._render();} }, 60000);
  }
  disconnectedCallback() { this._closeDialogs();clearInterval(this._poll); this._poll = null; clearTimeout(this._commandTimer); this._commandTimer = null; this._command = null;this._todayPending=null;++this._todaySerial;this._lastFillPending=null;clearTimeout(this._lastFillTimer);++this._lastFillSerial;this._resetFillTracking(); }
  async _resolve(force = false) {
    if (!this._hass || !this._config || this._loading || (!force && this._registry && this._registryAt > Date.now() - 60000)) return;
    this._loading = true;
    try {
      const registry = await getRegistry(this._hass, force); this._registry = registry; this._registryAt = Date.now();
      const devices = devicesFor(registry);
      const previous=this._deviceId;this._deviceId = this._config.device_id || (devices.length === 1 ? devices[0].id : null);
      if(previous!==this._deviceId){this._closeDialogs();this._command=null;clearTimeout(this._commandTimer);this._el('cal-duration').value='5';this._el('cal-amount').value='';this._setError('cal-error','');}
      this._device = devices.find(d => d.id === this._deviceId);
      this._map = this._device ? mapEntities(registry, this._deviceId) : {};
      this._registryError = '';
    } catch { this._registryError = "Nepodarilo sa načítať entity. Skús obnoviť stránku."; }
    finally { this._loading = false;this._loadToday();this._loadLastFill();this._render(); }
  }
  _resetFillTracking() {
    this._fillIdentity='';this._observedPump=null;this._expectedFillStop=0;
    this._fillRetryUntil=0;this._fillRetryStep=0;this._lastFillAwaiting=false;this._lastFillAgain=false;
  }
  _observeFillStop(now) {
    const identity=[this._deviceId,this._map.pump,this._map.total,this._map.calibrating].join('|');
    if(identity!==this._fillIdentity){this._resetFillTracking();this._fillIdentity=identity;}
    const pump=this._state('pump'),state=['on','off'].includes(pump?.state)?pump.state:null;
    // Only a transition observed while connected starts the short Recorder
    // catch-up window. A restored OFF state is not proof of a new run.
    if(this._observedPump==='on'&&state==='off') {
      const stamp=Date.parse(pump.last_changed);
      this._expectedFillStop=Number.isFinite(stamp)?stamp:now;
      this._fillRetryUntil=now+90000;this._fillRetryStep=0;
      this._lastFillAwaiting=true;this._lastFillAt=0;
    }
    this._observedPump=state;
  }
  _scheduleFillRefresh() {
    clearTimeout(this._lastFillTimer);
    const now=Date.now();let retry=this._settledCounter?.retryAt;
    if(this._lastFillAwaiting) {
      if(now<this._fillRetryUntil) {
        const delays=[1500,3000,6000,12000,20000,30000];
        const catchup=Math.min(this._fillRetryUntil,now+delays[Math.min(this._fillRetryStep++,delays.length-1)]);
        retry=retry?Math.min(retry,catchup):catchup;
      } else {
        // Preserve the distinction between an old fill and an unavailable
        // new record. Ordinary one-minute polling can recover later.
        this._lastFillError=true;this._lastFillAt=now-240000;
      }
    }
    if(retry)this._lastFillTimer=setTimeout(()=>this._loadLastFill(true),Math.max(1000,retry-now));
  }
  _weekWindow(now=Date.now()) {
    const zone=this._hass.config?.time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    const old=this._calendar;
    if(old?.zone===zone && now>=old.starts[6] && now<old.next)return old;
    const starts=weekStarts(now,zone);
    const next=Date.parse(calendarWindow(starts[6]+36*3600000,zone).start);
    return this._calendar={zone,starts,next};
  }
  _historyKey(now) {
    const {starts,zone}=this._weekWindow(now);
    return [this._connectionEpoch,this._deviceId,this._map.total,this._map.pump,this._map.calibrating,zone,starts[6]].join('|');
  }
  _fillQueryKey(now) {
    const pump=this._state('pump');
    return [this._historyKey(now),pump?.state,pump?.last_changed,pump?.state==='off'?this._state('total')?.state:''].join('|');
  }
  _bindWeek() {
    const modal=this._el('week-modal');
    for(const id of ['week-open','week-preview']){
      this._el(id).onclick=()=>{
        this._loadToday();this._loadLastFill();
        this._weekIndex=6;
        this._renderWeek();
        this._showDialog('week-modal','week-close');
      };
    }
    const close=()=>this._hideDialog('week-modal','week-open');
    this._el('week-close').onclick=close;
    modal.oncancel=e=>{e.preventDefault();close();};
    const select=i=>{this._weekIndex=i;this._renderWeek();};
    for(let i=0;i<7;i++)this._el('week-day-'+i).onclick=()=>select(i);
    modal.onkeydown=e=>{
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();return;}
      const here=this.shadowRoot.activeElement;
      if(e.key==='Tab'){
        const first=this._el('week-close'),last=this._el('week-day-6');
        if(e.shiftKey&&here===first){e.preventDefault();last.focus();}
        else if(!e.shiftKey&&here===last){e.preventDefault();first.focus();}
        return;
      }
      const match=/^week-day-([0-6])$/.exec(here?.id);
      if(!match)return;
      const i=Number(match[1]);
      const next={ArrowLeft:Math.max(0,i-1),ArrowRight:Math.min(6,i+1),Home:0,End:6}[e.key];
      if(Number.isInteger(next)){e.preventDefault();select(next);this._el('week-day-'+next).focus();}
    };
  }
  _renderWeek() {
    const {starts,zone}=this._weekWindow();
    const format=options=>new Intl.DateTimeFormat(this._language(),{timeZone:zone,...options});
    const short=format({weekday:'short'}),date=format({day:'numeric',month:'short'});
    const full=format({weekday:'long',day:'numeric',month:'long'}),day=format({day:'numeric'});
    const known=this._weekKey===this._historyKey() && this._week;
    const values=known?this._week.slice():Array(6).fill(null);
    values.push(validState(this._state('mode'))?this._todayVolume():null);
    const max=Math.max(1,...values.filter(Number.isFinite));
    const selected=this._weekIndex??6;
    const available=values.filter(Number.isFinite);
    const loading=(!known&&this._lastFillPending)||this._todayPending;
    const sum=available.reduce((a,b)=>a+b,0);
    const summary=available.length===7 ? this._litres(sum)+' l'
      :loading?this._t('Načítavam'):available.length?this._t('Údaje za {n}/7 dní',{n:available.length}):this._t('História nedostupná');
    const exact=v=>v===null?this._t('Bez údajov'):this._fmt(v,2)+' ml';
    const title=this._t('Dopúšťanie za 7 dní');
    this._el('week-summary').textContent=summary;
    this._el('week-preview').setAttribute('aria-label',title+' · '+summary);
    this._el('week-range').textContent=date.format(starts[0])+' – '+date.format(starts[6]);
    this._el('week-total').textContent=available.length===7?this._t('Spolu {amount}',{amount:summary}):summary;
    this._el('week-gap').hidden=available.length===7||!!loading;
    for(const [i,t] of starts.entries()){
      const v=values[i],label=short.format(t).replace(/\.$/,'');
      for(const prefix of ['week-mini-','week-day-']){
        const el=this._el(prefix+i);
        el.style.setProperty('--level',((v??0)/max*100)+'%');
        el.classList.toggle('missing',v===null);
        el.classList.toggle('zero',v===0);
        this._el(prefix+i+'-label').textContent=label;
      }
      const button=this._el('week-day-'+i);
      button.setAttribute('aria-pressed',String(i===selected));
      button.setAttribute('aria-label',full.format(t)+' · '+exact(v));
      this._el('week-date-'+i).textContent=day.format(t);
      this._el('week-amount-'+i).textContent=v===null?'':this._litres(v);
    }
    this._el('week-selected').textContent=full.format(starts[selected]);
    this._el('week-volume').textContent=exact(values[selected]);
  }
  async _loadLastFill(force=false) {
    if(!this.isConnected || !this._hass || !this._map.pump || !this._map.total || !this._map.calibrating)return;
    const now=Date.now();this._observeFillStop(now);
    const scope=this._historyKey(now),key=this._fillQueryKey(now);
    const start=Math.min(now-7*86400000,this._weekWindow(now).starts[0]);
    if(this._lastFillPending){if(force)this._lastFillAgain=true;return;}
    if(!force && key===this._lastFillKey && now-this._lastFillAt<300000)return;
    this._lastFillKey=key;this._lastFillAt=now;
    const token={serial:++this._lastFillSerial,device:this._deviceId};this._lastFillPending=token;
    const pumpId=this._map.pump,totalId=this._map.total,calibrationId=this._map.calibrating;let timer;
    try {
      const history=await Promise.race([
        this._hass.callWS({type:'history/history_during_period',start_time:new Date(start).toISOString(),end_time:new Date(now).toISOString(),entity_ids:[pumpId,totalId,calibrationId],include_start_time_state:true,minimal_response:true,no_attributes:true}),
        new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('history timeout')),8000);}),
      ]);
      if(token.serial===this._lastFillSerial && token.device===this._deviceId && scope===this._historyKey()){
        const evaluatedAt=Date.now();
        // Reuse the Recorder query for the last fill. Today keeps its existing
        // settled counter so an active pump cannot be counted twice.
        this._week=weeklyTotals(history?.[totalId],this._weekWindow(evaluatedAt).starts);
        this._weekKey=scope;
        this._lastFill=lastFilling(history,pumpId,totalId,calibrationId,evaluatedAt);
        this._settledCounter=settledCounter(history,pumpId,totalId,evaluatedAt);this._lastFillError=false;
        // Recorder may lag behind the live OFF entity. An old successful
        // query must not suppress retries for five minutes. Calibration is
        // still excluded by lastFilling, even when its OFF is recorded.
        const stopRecorded=this._expectedFillStop&&historySamples(history?.[pumpId]).some(r=>r.v==='off'&&Math.abs(r.t-this._expectedFillStop)<1000);
        if(stopRecorded){this._expectedFillStop=0;this._lastFillAwaiting=false;this._fillRetryUntil=0;}
        this._loadToday();this._scheduleFillRefresh();
      }
    } catch {if(token.serial===this._lastFillSerial){this._lastFillError=true;this._lastFillAt=Date.now()-240000;this._scheduleFillRefresh();}}
    finally {
      clearTimeout(timer);
      if(this._lastFillPending===token){this._lastFillPending=null;this._lastDraw='';this._render();const again=this._lastFillAgain;this._lastFillAgain=false;if(again||key!==this._fillQueryKey())this._loadLastFill(again);}
    }
  }
  async _loadToday() {
    if(!this._hass || !this._map.total || !this._settledCounter)return;
    const now=Date.now(),zone=this._hass.config?.time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    let day;try{day=calendarWindow(now,zone);}catch{return;}
    const key=day.key+'|'+this._map.total,current=this._settledCounter.value;
    const changed=key!==this._todayKey, decreased=!changed&&current!==null&&this._todayLast!==null&&current<this._todayLast;
    this._todayLast=current;
    if(changed || decreased){this._todayKey=key;this._todayAnchor=null;this._todayRetryAt=0;++this._todaySerial;}
    if(this._todayPending){if(changed||decreased)this._todayAgain=true;return;}
    if(this._todayAnchor || now<this._todayRetryAt)return;
    const token={serial:++this._todaySerial,key};this._todayPending=token;
    const entity=this._map.total;let timer;
    try {
      const history=await Promise.race([
        this._hass.callWS({type:'history/history_during_period',start_time:day.start,end_time:new Date(Math.max(Date.parse(day.start),this._settledCounter.cutoff)).toISOString(),entity_ids:[entity],include_start_time_state:true,minimal_response:true,no_attributes:true}),
        new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('history timeout')),8000);}),
      ]);
      if(token.serial===this._todaySerial && token.key===this._todayKey){
        this._todayAnchor=historyAnchor(history?.[entity],day.start,current,now);
        this._todayRetryAt=this._todayAnchor?0:Date.now()+60000;
      }
    } catch {if(token.serial===this._todaySerial)this._todayRetryAt=Date.now()+60000;}
    finally {
      clearTimeout(timer);
      if(this._todayPending===token){this._todayPending=null;this._lastDraw='';this._render();}
      if(this._todayAgain){this._todayAgain=false;this._loadToday();}
    }
  }
  _todayVolume() {
    const total=this._settledCounter?.value;
    return this._todayAnchor && Number.isFinite(total)?Math.max(0,total+this._todayAnchor.offset-this._todayAnchor.base):null;
  }
  _state(field) { return this._hass?.states[this._map[field]]; }
  _number(field) { const s = this._state(field); return validState(s) && s.state.trim() !== '' && Number.isFinite(Number(s.state)) ? Number(s.state) : null; }
  _isOn(field) { return this._state(field)?.state === 'on'; }
  _webUrl() {
    const keys=['web_ip_high','web_ip_low','web_ip_check'];
    if(keys.some(key=>this._map[key])){
      if(!validState(this._state('mode')))return '';
      const [high,low,check]=keys.map(key=>this._number(key));
      if(![high,low,check].every(n=>Number.isInteger(n)&&n>=0&&n<=65535)||(high^low)!==check)return '';
      const octets=[high>>>8,high&255,low>>>8,low&255];if(octets[0]===0||octets[0]===127||octets[0]>=224)return '';
      return 'http://'+octets.join('.')+'/';
    }
    return webAddress(this._device?.configuration_url)||webAddress(this._config.web_url);
  }
  _language() { return CardLocale.resolve(this._config?.language === 'auto' ? '' : this._config?.language, this._hass?.locale?.language, this._hass?.language); }
  _t(source,values) { return CardLocale.t(this._language(),source,values); }
  _fmt(n, digits = 0) { return new Intl.NumberFormat(this._language(), {maximumFractionDigits: digits}).format(n); }
  _litres(n) { return n === null ? '—' : this._fmt(n / 1000, 2); }
  _setError(id,source){this._uiErrors||={};this._uiErrors[id]=source;this._el(id).textContent=this._t(source);}
  _el(id) { return this.shadowRoot.getElementById(id); }
  _create() {
    if (this._el('card')) return;
    this.shadowRoot.innerHTML = `<style>
:host{
  display:block;color-scheme:dark;--aqua:#63e8d1;--ink:#f4f9ff;--dim:#afc4d6;--line:#c4e7ff1c;--track:#294358;
  --gutter:clamp(16px,5cqw,30px);--font:var(--ha-font-family-body,system-ui,sans-serif);
}
*{box-sizing:border-box}
[hidden]{display:none!important}
ha-card{
  margin:clamp(8px,2.4vw,36px) auto 0;width:min(864px,calc(100% - 24px));max-width:100%;display:block;container-type:inline-size;overflow:hidden;
  color:var(--ink);font:500 15px/1.38 var(--font);font-variant-numeric:tabular-nums;overflow-wrap:anywhere;
  border:1px solid #b2e7ff36;border-radius:25px;box-shadow:0 12px 40px #0004;
  background:radial-gradient(ellipse at 30% 0%,#15354a 0%,transparent 66%),linear-gradient(112deg,#0f2437,#0b192a);
}
.sr{position:absolute;width:1px;height:1px;padding:0;clip-path:inset(50%);white-space:nowrap;overflow:hidden}
.icon{display:block;width:1.26em;height:1.26em;flex:none;vertical-align:middle}
h1,h2,h3,p{margin:0;font:inherit}
h2,h3{font-weight:690;font-size:19px;letter-spacing:-.03em;line-height:1.3}
h2,.brand,.pump-pill,.current,summary,.links,.metric,.alarm{display:flex;align-items:center;gap:10px}
h2 .icon,summary>.icon:first-child,.metric>.icon{color:var(--aqua)}
button,input{font:inherit;color:inherit;min-width:0;max-width:100%;border-radius:12px}
button{
  display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;min-height:44px;
  padding:9px 13px;background:#bcdcf609;border:1px solid #aecfe637;font-size:14px;font-weight:600;
  line-height:1.28;overflow-wrap:anywhere;transition:background .15s,filter .15s;touch-action:manipulation;
}
button:hover:enabled,summary:hover{background-color:#79dcd818}
button:active:enabled{filter:brightness(.85)}
button:disabled,input:disabled{opacity:.52;cursor:default}
button:focus-visible,input:focus-visible,a:focus-visible,summary:focus-visible{outline:2px solid var(--aqua);outline-offset:2px}
button.primary{color:#082323;font-weight:720;background:var(--aqua);border-color:transparent}
button.primary:hover:enabled{background:#96f8df}
button.stop{background:#662f3d;color:#ffefef;border-color:#ff838773}
button.stop:hover:enabled{background:#993449}
button.control{width:100%;color:#c0fff3;background:#11595f;border-color:#7ae9d761}
button.control:hover:enabled{background:#166a70}
a{color:var(--aqua);text-decoration:none;font-size:14px}
a:hover{text-decoration:underline}
header{
  position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:24px;
  padding:24px var(--gutter);background:radial-gradient(ellipse at 0% 40%,#236f74 0%,transparent 49%),linear-gradient(112deg,#123d50,#10283c 59%,#103650);
  border-bottom:1px solid var(--line);isolation:isolate;overflow:hidden;
}
.sea{position:absolute;width:100%;height:100%;inset:0;z-index:-1;pointer-events:none}
.portrait{width:clamp(84px,22cqw,126px);aspect-ratio:1;padding:5px;border-radius:50%;box-shadow:0 0 0 1px #b4fff785,0 0 0 9px #67ead915,0 0 48px #52ffdf39}
.disc{overflow:hidden;width:100%;height:100%;border-radius:50%;background:radial-gradient(circle at 54% 37%,white 8%,#d1fff6 49%,#6ac9c4 100%);box-shadow:inset 0 1px 5px white}
.disc svg{display:block;width:100%}
.brand,.eyebrow{font-size:12px;font-weight:800;letter-spacing:2.8px;color:var(--aqua)}
.brand{gap:5px}
.brand i{width:1px;height:13px;background:#a9dce466;margin:0 4px 0 2px}
.brand span{font-weight:500;letter-spacing:.1px;color:#c1d9ec}
.brand .icon{color:#93caff;width:15px;height:15px}
#signal,#pump-dot,#status:before{display:block;flex:none;width:8px;height:8px;border-radius:50%;background:currentColor}
#signal{margin-left:2px;color:#91aac4}
#signal.online{color:#51f59c;box-shadow:0 0 0 3px #51f59c1f,0 0 10px #51f59c8c}
#signal.offline{color:#ff8290;box-shadow:0 0 0 3px #ff58691f,0 0 10px #ff58698c}
h1{font-size:clamp(22px,5.75cqw,36px);font-weight:730;letter-spacing:-.04em;line-height:1.18;margin:7px 0 12px;text-wrap:balance}
h1 b{color:#a7cddc;font-weight:400}
.pump-pill{width:fit-content;max-width:100%;border-radius:24px;padding:5px 11px;background:#132d43ce;border:1px solid #c4e7ff2b;gap:5px;color:var(--dim);font-size:13px;flex-wrap:wrap}
.pump-pill strong{color:var(--ink);font-weight:610}
.pump-pill.running{background:#115654;border-color:#69f2cb55;color:var(--aqua)}
#pump-dot{margin-right:2px;width:7px;height:7px}
#pump-dot.on{box-shadow:0 0 10px currentColor}
#status{align-self:start;min-width:86px;min-height:44px;border-radius:9px;background:#233e51;color:#d9e6ef;font-size:14px;letter-spacing:.03em}
#status:before{content:'';box-shadow:0 0 10px currentColor}
#status.is-auto{background:#0e5148;color:#80ffc9;border-color:#66efbe70}
#status.is-service{background:#592b38;color:#ffb1b1;border-color:#ff889478}
#status:hover:enabled{filter:brightness(1.22)}
#status:disabled{opacity:1}
#status[aria-busy=true]:before{background:none;border:2px solid currentColor;border-right-color:transparent;animation:rotate .9s linear infinite}
@keyframes rotate{to{transform:rotate(360deg)}}
.tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;padding:4px;background:#0416278a;border-radius:14px;border:1px solid var(--line);margin:18px var(--gutter) 0}
.tabs button{font-size:14px;color:var(--dim);background:transparent;border:0;border-radius:10px;min-height:42px}
.tabs button[aria-selected=true]{color:#a1fff1;background:#15565f;box-shadow:inset 0 0 0 1px #65dcc35e}
.tabs button .icon{width:17px}
#panel-overview{display:grid;grid-template-columns:1.14fr 1fr;padding:24px 0}
.reserve,.activity{min-width:0;padding:0 var(--gutter)}
.reserve{display:flex;flex-direction:column;justify-content:space-between;gap:19px}
.dials{display:flex;justify-content:space-evenly;gap:14px}
.meter{text-align:center;width:47%;max-width:174px;min-width:0}
#tank{--start:#139fbc;--end:#71f6cf}
#budget{--start:#6888ff;--end:#79dcff}
#card .meter.alert{--start:#ff8456;--end:#ffdc7f}
#card .meter.danger{--start:#f55359;--end:#ffaaa7}
#card .meter.unknown{--start:var(--dim);--end:var(--dim)}
.dial{position:relative;container-type:inline-size}
.dial>svg{display:block;width:100%}
.dial path[id]{transition:stroke-dasharray .5s ease}
.reading{position:absolute;inset:auto 0 4%;text-align:center;line-height:1.05}
.reading .icon{color:var(--end);width:15cqw;height:15cqw;margin:0 auto 4cqw}
.reading strong{font-size:21cqw;font-weight:690;letter-spacing:-.045em}
.reading small{font-size:11cqw;color:var(--dim);margin-left:.15em}
.label{font-size:16px;font-weight:650;color:var(--end);margin:4px 0}
.volume{font-size:14px;color:#ccdaea;text-wrap:balance}
.activity{border-left:1px solid var(--line);display:flex;flex-direction:column;justify-content:space-between}
.activity h2{margin-bottom:6px}
.metric{font-size:14px;color:var(--dim);padding:13px 0;gap:12px}
.metric+.metric{border-top:1px solid var(--line)}
.metric>.icon{width:21px;height:21px;color:#8abde1}
.metric strong{color:var(--ink);font-weight:610;font-size:16px;display:block}
.metric small{display:block;font-size:13px}
.metric small:empty{display:none}
#float-metric .icon,#float{color:var(--aqua)}
#float-metric.request .icon,#float-metric.request strong{color:#ffdc7f}
#float-metric.unknown .icon,#float-metric.unknown strong{color:var(--dim)}
#float-metric.bad .icon,#float-metric.bad strong{color:#ffb1b1}
.today strong{font-size:19px;color:var(--aqua);margin-left:auto;text-align:right}
.last{padding-bottom:0}
.last strong{margin-top:3px;font-size:15px}
details{border-top:1px solid var(--line);background:#010a181e}
summary{cursor:pointer;list-style:none;padding:16px var(--gutter);color:#d5e7f2;font-size:14px;min-height:52px}
summary::-webkit-details-marker{display:none}
summary:focus-visible{outline-offset:-4px}
summary .icon:last-child{margin-left:auto}
details[open] summary .icon:last-child{transform:rotate(180deg)}
.extra{padding:0 var(--gutter) 18px;font-size:13px;color:var(--dim)}
.parameters{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.parameters b{display:block;margin-top:3px;font-size:17px;color:var(--ink)}
.links{margin-top:12px;justify-content:space-between;flex-wrap:wrap}
#card-version{text-align:right;font-size:12px;margin-top:10px}
#notice:not(:empty),#fault-box,.empty{padding:14px var(--gutter)}
.notice,.cal-status{background:#164258;color:#cff7ff;font-size:14px}
.notice:empty{display:none}
#fault-box,.notice.error{background:#482a2e;color:#ffe1dc}
#fault-box{display:grid;gap:8px;font-size:14px}
.alarm{color:#ffb6ab;font-size:16px}
#clear{background:#773b3e;border-color:#ffafa790;color:#fff4ea}
#clear:hover:enabled{background:#9e444d}
p{margin-top:12px;color:var(--dim);line-height:1.52}
label{display:block;font-size:14px;margin:17px 0 7px;color:var(--ink);font-weight:600}
input{display:block;width:100%;padding:11px 12px;background:#041628a1;border:1px solid #8ccbe773;text-align:center;font-size:21px;appearance:textfield;-moz-appearance:textfield}
input::-webkit-inner-spin-button,input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
dialog{background:linear-gradient(145deg,#14364a,#0d2032 55%,#0a1a2c);color:var(--ink);border:1px solid #84d9e644;border-radius:22px;width:min(458px,calc(100vw - 24px));max-width:calc(100vw - 24px);margin:auto;padding:22px;box-shadow:0 25px 95px #0008;max-height:90vh;max-height:90dvh;overflow:auto;overscroll-behavior:contain;font:500 14px/1.4 var(--font);overflow-wrap:anywhere}
dialog::backdrop{background:#010a17a6;backdrop-filter:blur(6px)}
.eyebrow{font-size:11px;margin-bottom:4px}
dialog h2{font-size:21px}
.current{justify-content:space-between;margin-top:15px;color:var(--dim)}
.current b{color:var(--aqua)}
.choices,.actions,.cal-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-top:10px}
.actions{grid-template-columns:minmax(0,1fr) minmax(0,2fr);margin-top:17px}
.actions button,.cal-actions button{min-height:48px}
.choices button[aria-pressed=true]{color:var(--aqua);background:#15565f;border-color:#65dcc35e}
#refill-preview:not(:empty){text-align:center;color:var(--aqua);margin-top:10px}
#panel-calibration{padding:22px var(--gutter);font-size:14px}
.cal-status,.cal-warning,#panel-calibration .notice,dialog .notice{border-radius:12px;padding:12px 14px;margin-top:13px}
.cal-warning{color:#ffdaae;background:#ffbb5612;border:1px solid #ffc87640}
.cal-link{display:inline-flex;align-items:center;min-height:40px}
.cal-finish,#cal-measure-row{padding-top:2px;margin-top:18px;border-top:1px solid var(--line)}
.cal-finish button{width:100%;margin-top:12px}
#cal-flow,#cal-candidate{color:var(--aqua)}
.stepper{display:grid;grid-template-columns:50px 1fr 50px;gap:9px}
.stepper button{font-size:23px}
#cal-stop.live{color:#fff;background:#b93245}
@container(max-width:655px){
  header{gap:17px;padding:22px var(--gutter)}
  .portrait{padding:4px}
  .brand,.brand span{font-size:11px}
  .brand{letter-spacing:2px}
  #panel-overview{grid-template-columns:1fr;padding:0}
  .reserve,.activity{padding:20px var(--gutter)}
  .activity{border:0;border-top:1px solid var(--line);padding-top:17px}
  .metric{padding:11px 0}
  .last{padding-bottom:0}
  .activity h2{margin-bottom:2px}
}
@container(max-width:460px){
  header{gap:15px;padding:22px var(--gutter)}
  .portrait{width:clamp(70px,21cqw,96px)}
  .brand{gap:4px;letter-spacing:1.9px}
  h1{font-size:clamp(19px,5.55cqw,25px);margin:7px 0 10px}
  #status{min-width:76px;padding:6px 10px;font-size:13px}
  .pump-pill{gap:4px;padding:5px 9px;font-size:12px}
  .tabs{margin-top:15px}
  .label{font-size:15px}
  h2{font-size:18px}
}
@container(max-width:386px){
  header{gap:13px;padding:20px 14px}
  .portrait{width:clamp(58px,19cqw,74px);padding:3px}
  .brand{letter-spacing:1.5px}
  .brand span{display:none}
  h1{font-size:clamp(17px,5.45cqw,21px)}
  #status{min-width:70px;font-size:12px;padding:6px 8px;gap:6px}
  .tabs button,.cal-actions button{font-size:13px;padding:8px 5px;gap:6px}
  .volume,.metric{font-size:13px}
  .label{font-size:14px}
  .dials{gap:9px}
  .pump-pill{padding:5px 7px;font-size:11.5px}
  .parameters b{font-size:15px}
}
@container(max-width:324px){
  header{gap:10px;padding:18px 12px}
  .pump-pill{border:0;background:transparent;padding:0}
  .brand i{display:none}
  #status{max-width:83px}
}
@media(max-width:640px){ha-card{width:calc(100% - 16px)}}
@media(max-width:420px){dialog{padding:17px}.actions button{padding:8px;font-size:14px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
#panel-calibration.in-progress .prep,#panel-calibration.in-progress .cal-finish,
#panel-calibration.has-sample .prep,#panel-calibration.has-sample .run-controls{display:none}
#panel-calibration.in-progress .run-controls{grid-template-columns:1fr}
#panel-calibration.in-progress #cal-stop{min-height:56px;font-size:17px}
@container(min-width:656px){
  #panel-calibration{display:grid;grid-template-columns:1fr 1fr;gap:26px}
  .cal-body{border-left:1px solid var(--line);padding-left:24px}
  .cal-body label{margin-top:0}
  #cal-measure-row{padding:0;margin:0;border:0}
}
@container(max-width:355px){
  .pump-pill{border:0;background:transparent;padding:0;gap:3px;font-size:11px}
}
#refill-service{width:100%;margin-top:10px}
button.today{width:100%;border:0;border-top:1px solid var(--line);border-radius:0;background:transparent;justify-content:flex-start;text-align:left;font-weight:500;line-height:1.38;min-height:0}
button.today>.icon:last-child{width:15px;height:15px;transform:rotate(-90deg);color:var(--dim)}
button.today strong{white-space:nowrap;flex:none}
#week-preview{width:100%;display:grid;grid-template-rows:auto 1fr;gap:8px;justify-content:stretch;align-items:stretch;color:var(--dim);background:#05172655;border:1px solid var(--line);border-radius:15px;padding:10px 12px 8px;text-align:left;font-size:13px;font-weight:520;line-height:1.2}
#week-preview:hover,button.today:hover{background:#75d9e40d}
.week-head,.week-heading,.week-info,.week-selection{display:flex;align-items:center;justify-content:space-between;gap:9px}
.week-head{color:var(--ink);font-weight:600}
.week-head .icon{width:15px;height:15px;color:var(--dim)}
#week-summary{font-weight:550;margin-left:auto;text-align:right;color:var(--aqua)}
.week-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));align-items:stretch}
.week-column{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;min-width:0;gap:5px;font-size:12px;line-height:1.2}
.week-track{width:100%;height:45px;display:flex;align-items:flex-end;justify-content:center;position:relative;background:linear-gradient(to top,var(--line) 1px,transparent 1px) left bottom/100% 50%}
.week-bar{display:block;width:46%;max-width:29px;height:var(--level);min-height:3px;border-radius:4px 4px 1px 1px;background:linear-gradient(#79caff,#3083ce)}
.week-label,#week-selected::first-letter{text-transform:capitalize}
#week-mini-6,.week-column[aria-pressed=true]{color:var(--aqua);font-weight:680}
#week-mini-6 .week-bar,.week-column[aria-pressed=true] .week-bar{background:linear-gradient(#77f6d8,#18b4ac)}
.week-column.zero .week-bar{min-height:2px;border-radius:1px}
.missing .week-bar{display:none}
.missing .week-track:after{content:"—";color:var(--dim);font-size:14px;align-self:center}
@container(min-width:420px) and (max-width:460px){.week-track{height:58px}}
@container(max-width:350px){
  #week-preview{padding:9px 7px;font-size:12px}
  .week-head,button.today{gap:6px}
  .week-head .icon,button.today>.icon:last-child{display:none}
  .week-column{font-size:11px}
}
#week-modal{width:min(560px,calc(100vw - 24px))}
#week-modal h2{margin:0}
#week-close{height:44px;width:44px;flex:none;padding:0;border-radius:50%;color:var(--dim)}
.week-info{color:var(--dim);flex-wrap:wrap;font-size:14px;margin:17px 0 11px}
#week-total{color:var(--aqua)}
#week-days{padding:4px 0 15px}
#week-days button{margin:0;background:none;color:var(--dim);border:0;padding:10px 0;gap:4px;font-size:14px;font-weight:500;border-radius:10px}
#week-days button:hover{background-color:#92d8ff0d}
#week-days button[aria-pressed=true]{background:#46dbc113;color:var(--aqua);box-shadow:inset 0 0 0 1px #77f6d848}
#week-days .week-track{height:clamp(72px,23vh,165px);background-size:100% 25%;margin:24px 0 6px}
#week-days .week-bar{width:56%;max-width:38px;border-radius:6px 6px 2px 2px}
.week-amount{position:absolute;bottom:calc(var(--level) + 4px);font-size:13px;font-weight:600;white-space:nowrap}
.week-date{font-size:12px}
.week-selection{border-top:1px solid var(--line);padding-top:15px;flex-wrap:wrap;font-size:15px}
#week-volume{color:var(--aqua);font-size:19px;white-space:nowrap}
#week-gap{font-size:13px;color:var(--dim);margin:10px 0 0}
@media(max-width:420px){
  #week-days button{font-size:12px}
  .week-amount{font-size:11px}
  .week-info{font-size:13px}
}
@media(max-width:360px){
  .week-amount{display:none}
  #week-days .week-track{margin-top:0}
}

</style><ha-card id="card">
  <header>
    ${lines()}
    <div class="portrait"><div class="disc">${portrait}</div></div>
    <div class="identity">
      <div class="brand">AQUIVO <i></i>${glyph('network')}<span>Zigbee</span><b id="signal" role="img"></b></div>
      <h1><span id="title"></span> <b id="product">ATO</b></h1>
      <div class="pump-pill" id="pump-pill" hidden><i id="pump-dot"></i><span data-i18n="Pumpa"></span><strong id="pump">—</strong></div>
    </div>
    <button id="status" type="button" disabled><span data-i18n="Načítavam"></span></button>
  </header>
  <div id="empty" class="empty" hidden></div>
  <div id="body" hidden>
    <div id="notice" class="notice" role="status"></div>
    <div id="fault-box" hidden>
      <div class="alarm">${glyph('warning')}<strong data-i18n="Alarm"></strong></div>
      <div id="fault-reason" role="alert"></div>
      <button id="clear" type="button" aria-describedby="fault-reason" data-i18n="Potvrdiť alarm" hidden></button>
    </div>
    <nav class="tabs" role="tablist" aria-label="ATO">
      <button id="tab-overview" type="button" role="tab" aria-controls="panel-overview" aria-selected="true">${glyph('grid')}<span data-i18n="Prehľad"></span></button>
      <button id="tab-calibration" type="button" role="tab" aria-controls="panel-calibration" aria-selected="false">${glyph('sliders')}<span data-i18n="Kalibrácia"></span></button>
    </nav>
    <section id="panel-overview" role="tabpanel" aria-labelledby="tab-overview">
      <div class="reserve">
        <div class="dials">
          ${dial('tank','drop','<span data-i18n="Zásobník"></span>','<span id="percent">—</span>','<span id="litres">—</span> l<span id="capacity"></span>')}
          ${dial('budget','shield','<span data-i18n="Z limitu za 24 h"></span>','<span id="used">—</span>','<span id="used-litres">—</span>')}
        </div>
        <button id="week-preview" type="button" aria-haspopup="dialog" aria-controls="week-modal">
          <span class="week-head"><span data-i18n="Dopúšťanie za 7 dní"></span><strong id="week-summary"></strong>${glyph('expandWeek')}</span>
          <span class="week-grid" aria-hidden="true">${weekColumns(false)}</span>
        </button>
        <button id="refill-open" class="control" aria-haspopup="dialog">${glyph('add')}<span data-i18n="Doplniť zásobník"></span></button>
      </div>
      <div class="activity">
        <h2>${glyph('fish')}<span data-i18n="Dopúšťanie"></span></h2>
        <div id="float-metric" class="metric" role="status" aria-live="polite">
          ${glyph('waves')}<div><div class="sr" data-i18n="Plavák"></div><strong id="float">—</strong><small id="float-note"></small></div>
        </div>
        <button id="week-open" type="button" class="metric today" aria-haspopup="dialog" aria-controls="week-modal">
          ${glyph('date')}<span><span data-i18n="Dopustené dnes"></span><small id="daily-note"></small></span>
          <strong><span id="daily">—</span> l</strong>${glyph('arrow')}
        </button>
        <div class="metric last">${glyph('clock')}<div><span data-i18n="Posledné dopúšťanie"></span><strong id="last-fill"></strong></div></div>
      </div>
    </section>
    ${CALIBRATION_PANEL}
    <details id="details">
      <summary>${glyph('sliders')}<span data-i18n="Podrobnosti"></span>${glyph('arrow')}</summary>
      <div class="extra">
        <div class="parameters">
          <div><span data-i18n="Prietok pumpy"></span><b id="flow-value"></b></div>
          <div><span data-i18n="Spotreba celkom"></span><b id="total-value"></b></div>
        </div>
        <p data-i18n="Odhad podľa kalibrácie. Dopúšťanie riadi lokálny plavák."></p>
        <p data-i18n="Ochranný limit platí pre 24-hodinové obdobie zariadenia. Dnešnú spotrebu počíta Home Assistant od polnoci."></p>
        <div class="links">
          <a id="web" target="_blank" rel="noopener noreferrer" hidden></a>
          <span id="web-missing" data-i18n="IP adresu webu nastav v úprave karty."></span>
          <button id="reset-open" aria-haspopup="dialog" data-i18n="Reset počítadla"></button>
        </div>
        <div id="card-version"></div>
      </div>
    </details>
  </div>
  <dialog id="modal" aria-labelledby="modal-title" hidden>
    <div class="eyebrow">AQUIVO · ATO</div>
    <h2 id="modal-title" data-i18n="Doplnil si vodu?"></h2>
    <div class="current"><span data-i18n="Aktuálny zostatok"></span><b id="modal-remaining"></b></div>
    <p data-i18n="Zadaj skutočný celkový zostatok po doplnení. Tento údaj nastav odhadom alebo podľa objemu nádoby."></p>
    <label for="refill-value" data-i18n="Voda v zásobníku (ml)"></label>
    <input id="refill-value" type="number" min="0" step="1" inputmode="numeric" aria-describedby="refill-preview modal-error">
    <div class="choices">
      <button id="refill-half">50 %</button>
      <button id="refill-full"><span data-i18n="Plná nádoba"></span></button>
    </div>
    <div id="refill-preview" role="status"></div>
    <div id="modal-error" class="notice error" role="status"></div>
    <div id="modal-state" class="notice" role="status"></div>
    <button id="refill-service" class="stop" data-i18n="SERVICE / zastaviť" hidden></button>
    <div class="actions">
      <button id="refill-cancel" data-i18n="Späť"></button>
      <button id="refill-save" class="primary" data-i18n="Uložiť skutočný zostatok" disabled></button>
    </div>
  </dialog>
  <dialog id="week-modal" aria-labelledby="week-title" hidden>
    <div class="week-heading">
      <div><div class="eyebrow">AQUIVO · ATO</div><h2 id="week-title" data-i18n="Dopúšťanie za 7 dní"></h2></div>
      <button id="week-close" type="button" data-i18n-label="Zavrieť graf">${glyph('closeWeek')}</button>
    </div>
    <div class="week-info"><span id="week-range"></span><strong id="week-total"></strong></div>
    <div class="week-grid" id="week-days">${weekColumns(true)}</div>
    <div class="week-selection" role="status" aria-atomic="true"><span id="week-selected"></span><strong id="week-volume"></strong></div>
    <p id="week-gap" data-i18n="Pomlčka označuje deň bez úplných údajov."></p>
  </dialog>
  <dialog id="reset-modal" aria-labelledby="reset-title" hidden>
    <div class="eyebrow">AQUIVO · ATO</div>
    <h2 id="reset-title" data-i18n="Reset počítadla limitu?"></h2>
    <p data-i18n="Vynuluje spotrebu ochranného 24-hodinového obdobia a otvorí nový rozpočet dopúšťania. Zostatok v bandaske, kalibrácia a celková spotreba zostanú zachované. AUTO sa samo nezapne."></p>
    <div id="reset-error" class="notice error" role="status"></div>
    <div class="actions">
      <button id="reset-cancel" data-i18n="Späť"></button>
      <button id="reset-confirm" class="stop" data-i18n="Vynulovať počítadlo limitu"></button>
    </div>
  </dialog>
</ha-card>`;
    this._bindWeek();
    this._el('modal').oncancel=e=>{e.preventDefault();this._closeRefill();};
    this._el('reset-modal').oncancel=e=>{e.preventDefault();this._closeReset();};
    this._el('reset-open').onclick=()=>this._openReset();
    this._el('reset-cancel').onclick=()=>this._closeReset();
    this._el('reset-confirm').onclick=()=>this._resetCounter();
    this._el('reset-modal').onkeydown=event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();this._closeReset();}if(event.key==='Tab'){const targets=[...this._el('reset-modal').querySelectorAll('button')].filter(e=>!e.disabled);const i=targets.indexOf(this.shadowRoot.activeElement);if(event.shiftKey&&i===0){event.preventDefault();targets.at(-1).focus();}else if(!event.shiftKey&&i===targets.length-1){event.preventDefault();targets[0].focus();}}};
    this._el('status').onclick=()=>this._toggleMode();
    for(const tab of ['overview','calibration'])this._el('tab-'+tab).onclick=()=>this._switchTab(tab);
    this._el('cal-start').onclick=()=>this._calStart();this._el('cal-save').onclick=()=>this._calSave();this._el('cal-discard').onclick=()=>this._calDiscard();this._el('cal-stop').onclick=()=>this._mode(false);this._el('cal-refill').onclick=()=>this._openRefill();this._el('cal-amount').oninput=()=>this._calPreview();
    this._el('clear').onclick = () => this._acknowledgeFault();
    this._el('refill-open').onclick = () => this._openRefill();
    this._el('refill-cancel').onclick = () => this._closeRefill();
    this._el('refill-save').onclick = () => this._refill();
    this._el('refill-full').onclick=()=>this._preset(1);
    this._el('refill-half').onclick=()=>this._preset(.5);
    this._el('refill-value').oninput=()=>{this._setError('modal-error','');this._refillPreview();};
    this._el('refill-service').onclick=async()=>{
      if(this._el('modal').hidden||this._command||!this._isOn('mode'))return;
      this._setError('modal-error','');
      if(!await this._mode(false)&&!this._el('modal').hidden)this._setError('modal-error',this._message);
    };
    this._el('duration-minus').onclick=()=>this._stepDuration(-5);
    this._el('duration-plus').onclick=()=>this._stepDuration(5);
    this._el('cal-duration').oninput=()=>this._durationControls();
    for(const tab of ['overview','calibration'])this._el('tab-'+tab).onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();
      const next=e.key==='Home'?'overview':e.key==='End'?'calibration':tab==='overview'?'calibration':'overview';
      this._switchTab(next);this._el('tab-'+next).focus();
    };
    this._el('modal').onkeydown = event => {
      if(event.key==='Escape') { event.preventDefault();event.stopPropagation(); this._closeRefill(); }
      if(event.key==='Tab') { const targets=[...this._el('modal').querySelectorAll('input,button')].filter(e=>!e.disabled&&!e.hidden); const i=targets.indexOf(this.shadowRoot.activeElement); if(event.shiftKey && i===0){event.preventDefault();targets.at(-1).focus();} else if(!event.shiftKey && i===targets.length-1){event.preventDefault();targets[0].focus();} }
    };
  }
  _render() {
    if(!this._config || !this._hass || !this._el('card')) return;
    if(this._command?.scope&&this._command.scope!==this._commandContext()){clearTimeout(this._commandTimer);this._command=null;this._message='Zariadenie sa zmenilo. Príkaz bol prerušený.';}
    const late=this._unconfirmed;
    if(late&&(late.scope!==this._commandContext()||this._confirmed(late.expected))){this._unconfirmed=null;this._message='';}
    const expected=this._command?.expected;
    if(expected && this._command?.sent && this._confirmed(expected)){clearTimeout(this._commandTimer);this._command=null;this._message='';}
    const language=this._language(); CardLocale.localize(this.shadowRoot,language); this._el('card').lang=language;
    for(const [id,source] of Object.entries(this._uiErrors||{}))this._el(id).textContent=this._t(source);
    const signature=JSON.stringify([language,this._config,this._deviceId,this._registryError,this._message,[this._command?.kind,this._command?.expected,!!this._command?.sent],this._historyKey(),this._week,!!this._todayPending,this._todayKey,this._todayAnchor,this._todayRetryAt,this._settledCounter,this._lastFill,this._lastFillError,this._lastFillPending,this._lastFillAwaiting,Object.entries(this._map).map(([k,id])=>[k,id,this._hass.states[id]?.state])]);
    if(signature===this._lastDraw) return; this._lastDraw=signature;
    this._el('card-version').textContent=this._t('Karta {version}',{version:VERSION});
    this._el('title').textContent=this._config.name || this._device?.name_by_user || this._t("Akvárium");
    this._el('product').hidden=/\bATO\b/i.test(this._el('title').textContent);
    const empty=this._registryError || (!this._registry?this._t("Načítavam dopúšťač…"):!this._device?this._t("V nastavení karty vyber dopúšťač Aquivo."):!this._map.mode?this._t("Entity dopúšťača sa ešte nenačítali. Skontroluj Zigbee2MQTT."):'');
    this._el('empty').textContent=this._t(empty);this._el('empty').hidden=!empty;this._el('body').hidden=!!empty;
    const online=validState(this._state('mode')); const automatic=this._isOn('mode');const fault=this._isOn('fault');const pumping=this._isOn('pump');
    const percent=this._number('percent'),remaining=this._number('remaining'),capacity=this._number('capacity');
    const mode=this._modeControl(),known=online&&['on','off'].includes(this._state('mode')?.state),status=this._el('status');
    const label=empty?this._t('Nastavenie'):known?(automatic?'AUTO':'SERVICE'):this._t('Offline');status.textContent=label;status.disabled=!mode.allowed;
    status.classList.toggle('is-auto',known&&automatic);status.classList.toggle('is-service',known&&!automatic);status.classList.toggle('is-unknown',!known);
    const hint=this._t(mode.stop?'SERVICE / zastaviť':!mode.allowed?'AUTO zatiaľ nie je pripravené. Podrobnosti sú na webe ATO.':'Zapnúť AUTO');status.setAttribute('aria-label',label+' — '+hint);status.title=hint;status.setAttribute('aria-busy',String(!!this._command));if(known)status.setAttribute('aria-pressed',String(automatic));else status.removeAttribute('aria-pressed');
    const signal=this._el('signal');
    signal.classList.toggle('online',!!known&&!empty);
    signal.classList.toggle('offline',!known&&!empty);
    signal.title=this._t(empty?'Načítavam':known?'Online':'Offline');
    signal.setAttribute('aria-label',signal.title);
    this._el('pump-pill').hidden=!!empty;
    this._el('pump-pill').classList.toggle('running',!!online&&pumping);
    this._el('litres').textContent=online?this._litres(remaining):'—';this._el('capacity').textContent=capacity!==null?' / '+this._litres(capacity)+' l':'';
    this._el('daily-note').hidden=!this._lastFillError&&!this._settledCounter?.pending;
    this._el('daily-note').textContent=this._lastFillError?this._t("História nedostupná"):this._settledCounter?.pending?this._t("Čakám"):'';
    this._el('daily').textContent=online?this._litres(this._todayVolume()):'—';this._el('daily').title=this._todayAnchor?this._t("Od polnoci podľa časového pásma Home Assistanta"):this._todayPending?this._t("Načítavam dnešnú spotrebu"):this._t("Dnešný údaj nie je dostupný v histórii");this._el('pump').textContent=!online||!validState(this._state('pump'))?this._t("Neznámy"):pumping?this._t("Dopúšťa"):this._t("Vypnutá");this._el('pump-dot').classList.toggle('on',online&&pumping);
    this._renderWeek();
    const busy=!!this._command;
    const code=this._number('faultCode'),daily=this._number('daily'),limit=this._number('dailyLimit');
    this._updateMeters(known,percent,daily,limit);
    const alarms={1:this._t("Pôvodný časový alarm. Potvrď alarm."),2:this._t("Zásobník je podľa odhadu prázdny."),3:this._t("Dosiahnutý limit dopúšťania. Skontroluj hladinu a počítadlo."),4:this._t("Chyba ukladania nastavení. Výstup je zablokovaný."),5:this._t("Dosiahnutý limit jedného dopúšťania. Skontroluj hladinu a plavák."),6:this._t("Čerpanie sa bezpečnostne zastavilo. Skontroluj hladinu a potvrď alarm."),7:this._t("Chyba plaváka alebo kábla. Skontroluj zapojenie 4k7 a potvrď alarm.")};
    // A positive balance can arrive before the fault report, or persist with
    // alarm 2 with firmware 1.2.0. The independent stock sensor is authoritative.
    if(code===2 && remaining>0)alarms[2]=this._map.clear
      ? this._t("Zostatok je uložený. Ak si doplnil vodu, potvrď alarm prázdnej nádoby. Potom môžeš zapnúť AUTO.")
      : this._t("Zostatok je uložený. Alarm prázdnej nádoby potvrď na webe ATO.");
    const reason=!online?this._t("Zariadenie je nedostupné. SERVICE sa môžeš pokúsiť odoslať."):fault?(alarms[code]||this._t("Dopúšťanie blokuje alarm. Podrobnosti skontroluj na zariadení.")):this._state('ready')?.state==='off'?(this._number('flow')===0?this._t("Najprv ulož kalibráciu pumpy."):this._number('calibration')>0?this._t("Ulož alebo zruš neukončenú kalibráciu."):remaining!==null&&remaining<=0?this._t("Zásobník je podľa odhadu prázdny."):daily!==null&&limit!==null&&daily>=limit?this._t("Dosiahnutý limit dopúšťania. Skontroluj hladinu a počítadlo."):this._t("AUTO zatiaľ nie je pripravené. Podrobnosti sú na webe ATO.")):'';
    const web=this._webUrl();
    this._el('web').hidden=!web;this._el('web-missing').hidden=!!web;
    this._el('web').href=web;this._el('web').textContent=web?this._t("Web ATO ↗ {host}",{host:new URL(web).host}):'';
    const fill=this._lastFillAwaiting?null:this._lastFill;
    this._el('last-fill').textContent=fill?new Intl.DateTimeFormat(this._language(),{timeZone:this._hass.config?.time_zone,day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'}).format(fill.end)+(fill.pending?' · '+this._t("Čakám"):fill.ml===null?' · '+this._t("objem neznámy"):' · '+this._t("približne {volume} ml",{volume:this._fmt(fill.ml)})):this._lastFillError?this._t("História nie je dostupná"):(this._lastFillPending||this._lastFillAwaiting)?this._t("Čakám"):this._t("Bez dokončeného dopúšťania v posledných 7 dňoch");
    this._el('last-fill').title=this._t("Čas ukončenia podľa histórie HASS. Objem je odhad podľa kalibrácie, nie meranie prietoku.");
    this._el('reset-open').disabled=!online||automatic||pumping||this._isOn('calibrating')||busy||!this._map.reset;
    this._el('reset-open').title=!this._map.reset?this._t("Vyžaduje obnovenie údajov Zigbee zariadenia."):automatic||pumping?this._t("Najprv zvoľ SERVICE."):this._t("Vynuluje iba počítadlo ochranného limitu.");
    this._el('reset-confirm').disabled=!online||automatic||pumping||this._isOn('calibrating')||busy||!this._map.reset;
    // Keep active alarms visible even during a command or after a timeout.
    const showFault=online && fault;
    this._el('fault-box').hidden=!showFault;
    const faultText=showFault?reason:'';
    if(this._el('fault-reason').textContent!==faultText)this._el('fault-reason').textContent=faultText;
    this._el('notice').textContent=this._t(this._message)||(showFault?'':reason);
    this._el('notice').classList.toggle('error',!!reason&&!showFault);
    // A latched float alarm takes priority over a stale/recovered LOW entity.
    // Other faults (e.g. the water budget) must not be attributed to the float.
    const floatFault=online&&code===7;
    const floatKnown=online&&validState(this._state('low'))&&(!fault||(Number.isInteger(code)&&code>0));
    this._el('float').textContent=floatFault?this._t("Chyba plaváka alebo kábla"):!floatKnown?this._t("Stav plaváka neznámy"):this._isOn('low')?this._t("Plavák žiada vodu"):this._t("Hladina je v poriadku");
    this._el('float-note').textContent=floatFault?this._t("Skontroluj kábel a konektor. Po oprave potvrď alarm."):!floatKnown?'':this._isOn('low')?this._t("Kontakt zopnutý"):this._t("Kontakt rozopnutý");
    this._el('float-metric').classList.toggle('bad',floatFault);

    this._el('float-metric').classList.toggle('request',!!floatKnown&&this._isOn('low'));
    this._el('float-metric').classList.toggle('unknown',!floatKnown);
    this._el('refill-open').disabled=!known||this._state('pump')?.state!=='off'||this._state('calibrating')?.state!=='off'||busy||!this._map.refill;
    this._el('refill-open').title=automatic?this._t('Najprv zvoľ SERVICE.'):'';
    this._el('clear').hidden=!showFault||!this._map.clear||code===4||(code===2&&!(remaining>0));
    this._el('clear').disabled=!this._canAcknowledge();
    if(!this._el('modal').hidden){
      if(pumping||this._isOn('calibrating'))this._closeRefill();else this._refillPanel();
    }
    this._calRender();
  }
  _updateMeters(online, percent, daily, limit) {
    // EP4 is device-period usage. Calendar-day usage comes from Recorder only.
    const usage=online && daily!==null && daily>=0 && limit>0 ? daily*100/limit : null;
    const reserve=online && percent!==null && percent>=0 && percent<=100 ? percent : null;
    for(const [id,value] of [['tank',reserve],['budget',usage]]) {
      const meter=this._el(id),arc=this._el(id+'-arc');
      const level=value===null?0:Math.min(100,value);
      arc.setAttribute('stroke-dasharray',level+' 100');
      arc.setAttribute('opacity',level>0?'1':'0');
      meter.classList.toggle('unknown',value===null);
      meter.classList.toggle('alert',value!==null&&(id==='tank'?value<=20:value>=80));
      meter.classList.toggle('danger',value!==null&&(id==='tank'?value<=5:value>=100));
    }
    this._el('percent').textContent=reserve===null?'—':this._fmt(reserve);
    this._el('used').textContent=usage===null?'—':usage>100?'>100':usage<100&&usage>=99.5?'<100':usage>0&&usage<.5?'<1':this._fmt(usage);
    this._el('used-litres').textContent=usage===null?'—':this._litres(daily)+' l / '+this._litres(limit)+' l';
    this._el('budget').title=this._t('Využitie limitu');
    const total=this._number('total'),flow=this._flowMlMin();
    this._el('total-value').textContent=online&&total!==null?this._litres(total)+' l':'—';
    this._el('flow-value').textContent=online&&flow>0?this._t('{flow} ml/min',{flow:this._fmt(flow,1)}):'—';
  }
  _stepDuration(delta) {
    const field=this._el('cal-duration');
    if(field.disabled)return;
    const value=Number(field.value);
    field.value=String(Number.isInteger(value)&&value>=5&&value<=60?Math.min(60,Math.max(5,value+delta)):5);
    this._setError('cal-error','');
    this._durationControls();
  }
  _durationControls() {
    const field=this._el('cal-duration'),value=Number(field.value);
    this._el('duration-minus').disabled=field.disabled||value<=5;
    this._el('duration-plus').disabled=field.disabled||value>=60;
  }
  _refillPreview() {
    const input=this._el('refill-value'),ml=Number(input.value),capacity=this._number('capacity');
    const valid=input.value.trim()!==''&&Number.isInteger(ml)&&ml>=0&&ml<=(capacity??200000);
    for(const [id,fraction] of [['refill-half',.5],['refill-full',1]]){
      const button=this._el(id);
      button.disabled=!(capacity>0)||!!this._command;
      button.setAttribute('aria-pressed',String(valid&&capacity>0&&ml===Math.round(capacity*fraction)));
    }
    this._el('refill-preview').textContent=valid ? this._fmt(ml/1000,3)+' l'+(capacity>0?' · '+this._fmt(100*ml/capacity,1)+' %':''):'';
  }
  _refillPanel() {
    const automatic=this._isOn('mode'),idle=['mode','pump','calibrating'].every(k=>this._state(k)?.state==='off');
    const busy=!!this._command,service=this._el('refill-service'),save=this._el('refill-save');
    const capacity=this._number('capacity'),remaining=this._number('remaining'),input=this._el('refill-value');
    const known=validState(this._state('mode'));
    service.hidden=!automatic;
    service.disabled=!automatic||busy||!this._map.mode;
    save.hidden=false;
    save.disabled=!idle||busy||!this._map.refill;
    input.disabled=busy;
    if(capacity!==null)input.max=capacity;else input.removeAttribute('max');
    this._el('modal-remaining').textContent=known&&remaining!==null?this._litres(remaining)+' l':'—';
    const prompt=automatic?'Na uloženie zostatku najprv prepni na SERVICE. Dopúšťanie sa pozastaví.':
      !known?'Zariadenie je nedostupné. SERVICE sa môžeš pokúsiť odoslať.':!idle?'Počkaj na zastavenie pumpy.':'';
    this._el('modal-state').textContent=this._t(this._command?.kind==='mode'||this._unconfirmed?.kind==='mode'?this._message:prompt);
    this._refillPreview();
  }
  _preset(fraction) {
    const n=this._number('capacity');
    if(n>0&&!this._command){
      this._el('refill-value').value=String(Math.round(n*fraction));
      this._setError('modal-error','');
      this._refillPreview();
    }
  }
  _commandContext(){return JSON.stringify([this._deviceId,this._map,this._hass?.user?.id,this._connectionEpoch]);}
  _token(kind,expected){return {kind,expected,scope:this._commandContext(),targets:new Set(Object.values(this._map))};}
  _active(token){return !!this._device&&this._command===token&&token.scope===this._commandContext();}
  _switchTab(tab){this._tab=tab;for(const name of ['overview','calibration']){this._el('panel-'+name).hidden=name!==tab;this._el('tab-'+name).setAttribute('aria-selected',String(name===tab));this._el('tab-'+name).tabIndex=name===tab?0:-1;}}
  _modeControl(){const stop=this._state('mode')?.state!=='off'||!!this._command||this._state('pump')?.state!=='off'||this._state('calibrating')?.state!=='off';const stopping=this._command?.kind==='mode'&&this._command.expected?.state==='off';return {stop,allowed:stop?!!this._map.mode&&!stopping:validState(this._state('mode'))&&this._state('ready')?.state==='on'&&this._state('fault')?.state==='off'};}
  _toggleMode(){const m=this._modeControl();return m.allowed?this._mode(!m.stop):Promise.resolve(false);}
  _calSupported(){return ['calDuration','calVolume','calToggle','calDiscard','calRemaining','calibration','calibrating','pump','mode','flow'].every(k=>!!this._map[k]);}
  _flowMlMin(){const n=this._number('flow');return n===null?null:/\/\s*min/i.test(this._state('flow')?.attributes?.unit_of_measurement||'')?n:n*60;}
  _calReady(token){const code=this._number('faultCode');return this._calSupported()&&this._state('mode')?.state==='off'&&this._state('pump')?.state==='off'&&this._state('calibrating')?.state==='off'&&validState(this._state('fault'))&&(!this._isOn('fault')||code!==null&&![4,7].includes(code))&&(!this._command||this._command===token);}
  _calRender(){
    const set=(id,value)=>{const node=this._el(id),text=String(value??'');if(node.textContent!==text)node.textContent=text;};
    const supported=this._calSupported(),mode=this._state('mode')?.state,seconds=this._number('calibration'),running=this._isOn('calibrating'),pump=this._isOn('pump'),remaining=this._number('calRemaining'),flow=this._flowMlMin(),ready=this._calReady();
    set('cal-flow',flow!==null&&flow>0?this._t('{flow} ml/min',{flow:this._fmt(flow,1)}):this._t('Neznámy'));
    const key=!supported?'Kalibrácia v karte vyžaduje dostupné Zigbee entity. Použi zatiaľ web ATO.':!validState(this._state('mode'))?'Zariadenie je nedostupné. SERVICE sa môžeš pokúsiť odoslať.':mode!=='off'?'Pre kalibráciu zapni SERVICE.':running?'Meranie prebieha. Výtok nechaj v odmernej nádobe.':pump?'Počkaj na zastavenie pumpy.':seconds>0?'Meranie je ukončené. Zadaj nameraný objem a ulož kalibráciu.':flow>0&&this._number('remaining')===0?'Kalibrácia je uložená. Zadaj skutočný zostatok vody v zásobníku.':'Priprav hadicu a odmernú nádobu. Začni krátkym meraním.';
    set('cal-status',this._t(key)+(running&&remaining!==null?' '+this._t('Zostáva {seconds} s.',{seconds:this._fmt(Math.ceil(remaining))}):seconds>0?' '+this._t('Čas merania: {seconds} s.',{seconds:this._fmt(seconds,2)}):''));
    this._el('cal-start').disabled=!ready||seconds!==0||!Number.isFinite(this._number('calDuration'));
    this._el('cal-stop').disabled=!this._map.mode||(this._command?.kind==='mode'&&this._command.expected?.state==='off');
    this._el('cal-measure-row').hidden=!(seconds>0&&!running&&!pump);
    for(const id of ['cal-save','cal-discard'])this._el(id).disabled=!ready||!(seconds>0);
    this._el('cal-amount').disabled=!ready;this._el('cal-duration').disabled=!ready||seconds!==0;
    this._el('cal-refill').disabled=!ready||!(flow>0)||seconds!==0||!this._map.refill;
    const web=this._webUrl();this._el('cal-web').hidden=!web;if(web)this._el('cal-web').href=web;
    this._durationControls();
    this._el('panel-calibration').classList.toggle('in-progress',running||pump);
    this._el('panel-calibration').classList.toggle('has-sample',seconds>0&&!running&&!pump);
    this._el('cal-stop').classList.toggle('live',running||pump);
    this._calPreview();
  }
  _calPreview(){const raw=this._el('cal-amount').value.trim().replace(',','.'),ml=Number(raw),seconds=this._number('calibration');const rate=raw&&ml>0&&seconds>0?ml*60/seconds:null;const text=rate!==null&&rate>=1&&rate<=3000?this._t('Vypočítaný prietok: {flow} ml/min',{flow:this._fmt(rate,1)}):'';if(this._el('cal-candidate').textContent!==text)this._el('cal-candidate').textContent=text;}
  async _calCall(token,field,domain,service,values={}){
    const id=this._map[field];if(!this._active(token)||typeof id!=='string'||!id.startsWith(domain+'.')||!token.targets.has(id))throw Error('Zariadenie sa zmenilo. Príkaz bol prerušený.');
    let timer;try{await Promise.race([this._hass.callService(domain,service,{entity_id:id,...values}),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Odpoveď neprišla. Stav over na zariadení.')),10000);})]);}finally{clearTimeout(timer);}
    if(!this._active(token))throw Error('Zariadenie sa zmenilo. Príkaz bol prerušený.');
  }
  async _calWait(token,confirmed,timeout=20000){const end=Date.now()+timeout;while(this._active(token)){if(confirmed())return;if(Date.now()>=end)throw Error('Stav sa nepotvrdil. Skontroluj spojenie so zariadením.');await new Promise(resolve=>setTimeout(resolve,120));}throw Error('Zariadenie sa zmenilo. Príkaz bol prerušený.');}
  async _calTransaction(operation,message){
    if(this._command)return false;const token=this._token('calibration');this._command=token;this._unconfirmed=null;this._setError('cal-error','');this._message='Odosielam príkaz…';this._lastDraw='';this._render();
    try{await operation(token);if(!this._active(token))return false;this._message=message;return true;}
    catch(error){if(this._active(token)){this._message=error.message;this._setError('cal-error',error.message);}return false;}
    finally{if(this._command===token){this._command=null;this._lastDraw='';this._render();}}
  }
  async _calStart(){
    const raw=this._el('cal-duration').value.trim(),seconds=Number(raw);
    if(!raw||!Number.isInteger(seconds)||seconds<5||seconds>60){this._setError('cal-error','Zadaj čas merania 5–60 sekúnd.');return false;}
    if(!this._calReady()||this._number('calibration')!==0)return false;
    this._el('cal-amount').value='';
    return this._calTransaction(async token=>{
      await this._calCall(token,'calDuration','number','set_value',{value:seconds});
      await this._calWait(token,()=>this._number('calDuration')===seconds);
      if(!this._calReady(token)||this._number('calibration')!==0)throw Error('Stav sa zmenil. Meranie nebolo spustené.');
      await this._calCall(token,'calToggle','switch','turn_on');
      await this._calWait(token,()=>this._isOn('calibrating')||this._number('calibration')>0);
    },'Zariadenie potvrdilo meranie. Sleduj odmernú nádobu.');
  }
  async _calSave(){
    const raw=this._el('cal-amount').value.trim().replace(',','.'),ml=Number(raw),seconds=this._number('calibration'),rate=seconds>0?ml*60/seconds:0;
    if(!raw||!Number.isFinite(ml)||ml<.1||ml>5000||Math.abs(ml*10-Math.round(ml*10))>1e-6||rate<1||rate>3000){this._setError('cal-error','Zadaj nameraný objem 0,1–5000 ml. Prietok musí byť 1–3000 ml/min.');return false;}
    if(!this._calReady()||!(seconds>=1))return false;
    const success=await this._calTransaction(async token=>{
      await this._calCall(token,'calVolume','number','set_value',{value:ml});
      await this._calWait(token,()=>this._number('calibration')===0&&Math.abs((this._number('calVolume')??-1)-ml)<.051&&this._flowMlMin()!==null&&Math.abs(this._flowMlMin()-rate)<=Math.max(.61,rate*.002));
    },'Kalibrácia bola uložená. Teraz zadaj skutočný zostatok vody v zásobníku.');
    if(success)this._el('cal-refill').focus();return success;
  }
  async _calDiscard(){if(!this._calReady()||!(this._number('calibration')>0))return false;return this._calTransaction(async token=>{await this._calCall(token,'calDiscard','switch','turn_on');await this._calWait(token,()=>this._number('calibration')===0);},'Neuložené meranie bolo zrušené. Skontroluj zostatok vody v zásobníku.');}

  _showDialog(id,focusId) {
    const dialog=this._el(id),opener=this.shadowRoot.activeElement;
    this._dialogReturnFocus||={};this._dialogReturnFocus[id]=opener?.tagName==='BUTTON'?opener:null;
    dialog.hidden=false;
    if(typeof dialog.showModal==='function'){if(!dialog.open)dialog.showModal();}
    else dialog.setAttribute('open','');
    this._el(focusId).focus();
  }
  _hideDialog(id,fallbackId,restoreFocus=true) {
    const dialog=this._el(id);if(!dialog)return;
    const opener=this._dialogReturnFocus?.[id];
    if(dialog.open&&typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');
    dialog.hidden=true;if(this._dialogReturnFocus)delete this._dialogReturnFocus[id];
    if(restoreFocus)(opener?.isConnected?opener:this._el(fallbackId))?.focus();
  }
  _closeDialogs(){for(const id of ['modal','reset-modal','week-modal'])this._hideDialog(id,null,false);}

  _openReset() {
    if(!validState(this._state('mode'))||this._isOn('mode')||this._isOn('pump')||this._isOn('calibrating')||this._command||!this._map.reset)return;
    this._setError('reset-error','');this._showDialog('reset-modal','reset-cancel');
  }
  _closeReset() {this._hideDialog('reset-modal','reset-open');}
  async _resetCounter() {
    if(this._el('reset-modal').hidden||!validState(this._state('mode'))||this._isOn('mode')||this._isOn('pump')||this._isOn('calibrating')||!this._map.reset){this._setError('reset-error',"Reset vyžaduje SERVICE a vypnutú pumpu.");return;}
    if(await this._send('reset','switch','turn_on',{entity_id:this._map.reset},{field:'daily',state:'0'}))this._closeReset();
    else this._setError('reset-error',this._message);
  }
  async _mode(on) {
    if(!this._map.mode) return false;
    if(!on&&this._command?.kind==='mode'&&this._command.expected?.state==='off')return false;
    if(on && (this._state('mode')?.state!=='off'||this._state('ready')?.state!=='on'||this._state('fault')?.state!=='off'||this._state('pump')?.state!=='off'||this._state('calibrating')?.state!=='off'||this._command)) return false;
    return await this._send('mode','switch',on?'turn_on':'turn_off',{entity_id:this._map.mode},{field:'mode',state:on?'on':'off'});
  }
  async _send(kind,domain,service,data,expected) {
    if(!this._hass || !data.entity_id) return false;
    if(this._command && !(kind==='mode'&&service==='turn_off')) return false;
    if(!this._device||typeof data.entity_id!=='string'||!data.entity_id.startsWith(domain+'.')||!Object.values(this._map).includes(data.entity_id))return false;
    const token=this._token(kind,expected); clearTimeout(this._commandTimer);this._command=token;this._unconfirmed=null;this._message="Odosielam príkaz…";this._lastDraw='';this._render();
    try {
      // A frontend timeout limits the wait; it does not claim to cancel a command already sent.
      let timer;await Promise.race([this._hass.callService(domain,service,data),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Odpoveď neprišla. Stav over na zariadení.')),10000);})]).finally(()=>clearTimeout(timer));
      if(!this._active(token)) return false;
      token.sent=true;
      if(!expected || this._confirmed(expected)){this._command=null;this._message=expected?'':"Príkaz bol odoslaný.";}
      else {this._message="Čakám na potvrdenie stavu…";this._commandTimer=setTimeout(()=>{if(this._command===token){this._unconfirmed=token;this._command=null;this._message="Stav sa nepotvrdil. Skontroluj spojenie so zariadením.";this._render();}},10000);}
      this._lastDraw='';this._render();return true;
    } catch(error) {if(this._command===token){this._command=null;this._message=error.message||"Príkaz sa nepodaril.";this._lastDraw='';this._render();}return false;}
  }
  _confirmed(expected) {
    // EP21 is writable and can be optimistic. Read the actual balance on EP3.
    if(expected.field==='remaining')return this._number('remaining')===expected.ml;
    return this._state(expected.field)?.state===expected.state;
  }
  _canAcknowledge() {
    const code=this._number('faultCode');
    return !!this._map.clear && !this._command && this._isOn('fault') &&
      ['mode','pump','calibrating'].every(field=>this._state(field)?.state==='off') &&
      Number.isInteger(code) && code>=1 && code<=7 && code!==4 &&
      (code!==2 || this._number('remaining')>0);
  }
  _acknowledgeFault() {
    if(!this._canAcknowledge())return false;
    // EP30 acknowledges ANY alarm and resets cycle_ml. Only a separate
    // explicit click may issue that command. Wait for the alarm, not the pulse.
    return this._send('clear','switch','turn_on',{entity_id:this._map.clear},{field:'fault',state:'off'});
  }
  _openRefill() {
    if(this._el('refill-open').disabled||this._command||!this._map.refill||
       !['on','off'].includes(this._state('mode')?.state)||this._state('pump')?.state!=='off'||this._state('calibrating')?.state!=='off')return;
    this._el('refill-value').value='';
    this._el('refill-service').hidden=true;
    this._setError('modal-error','');
    this._refillPanel();
    this._showDialog('modal','refill-value');
  }
  _closeRefill() {this._hideDialog('modal','refill-open');}
  async _refill() {
    const input=this._el('refill-value'),value=Number(input.value),max=this._number('capacity');
    if(this._el('modal').hidden||input.value.trim()===''||!Number.isInteger(value)||value<0||value>(max??200000)||!['mode','pump','calibrating'].every(k=>this._state(k)?.state==='off')){this._setError('modal-error',"Zadaj platný zostatok a ponechaj SERVICE s vypnutou pumpou.");return;}
    if(await this._send('refill','number','set_value',{entity_id:this._map.refill,value},{field:'remaining',ml:value})){
      this._closeRefill();
      if(this._isOn('fault') && this._number('faultCode')===2) this._el('fault-box').scrollIntoView?.({block:'nearest'});
    }
    else this._setError('modal-error',this._message);
  }
}
class AquivoAtoCardEditor extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'});this._registry=null;}
  setConfig(config){this._config={...config};this._render();}
  set hass(hass){const previous=this._language();this._hass=hass;if(previous!==this._language())this._render();if(!this._loading&&!this._registry){this._loading=true;getRegistry(hass).then(r=>{this._registry=r;this._render();}).catch(()=>{this._error="Nepodarilo sa načítať zariadenia.";this._render();}).finally(()=>this._loading=false);}}
  _language(){return CardLocale.resolve(this._config?.language==='auto'?'':this._config?.language,this._hass?.locale?.language,this._hass?.language);}
  _t(source,values){return CardLocale.t(this._language(),source,values);}
  _changed(key,value){this._config={...this._config,[key]:value};this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:this._config},bubbles:true,composed:true}));}
  _render(){
    if(!this._config)return;
    const devices=this._registry?devicesFor(this._registry):[];
    this.shadowRoot.innerHTML=`<style>:host{display:block;padding:8px}label{display:block;margin:0 0 16px;font-size:13px}input,select{display:block;width:100%;margin-top:8px;padding:12px;box-sizing:border-box;border:1px solid var(--divider-color,#ccc);border-radius:8px;color:var(--primary-text-color);background:var(--card-background-color);font:inherit}p{font-size:12px;color:var(--secondary-text-color);line-height:1.6}</style><label>${escape(this._t('Jazyk'))}<select id="language"><option value="auto" ${!this._config.language||this._config.language==='auto'?'selected':''}>${escape(this._t('Podľa jazyka HASS'))}</option>${Object.entries(CardLocale.languages).map(([code,name])=>`<option value="${code}" ${this._config.language===code?'selected':''}>${name}</option>`).join('')}</select></label><label><span data-i18n="Názov karty">Názov karty</span><input id="name" placeholder="${escape(this._t('Akvárium'))}" value="${escape(this._config.name||'')}"></label><label><span data-i18n="Dopúšťač">Dopúšťač</span><select id="device"><option value="" data-i18n="Automaticky (ak je iba jeden)">Automaticky (ak je iba jeden)</option>${devices.map(d=>`<option value="${escape(d.id)}" ${d.id===this._config.device_id?'selected':''}>${escape(d.name_by_user||d.name||'Aquivo ATO')}</option>`).join('')}</select></label><label><span data-i18n="Náhradná adresa webu ATO">Náhradná adresa webu ATO</span><input id="web-url" data-i18n-placeholder="Automaticky zo zariadenia" placeholder="Automaticky zo zariadenia" value="${escape(this._config.web_url||'')}"></label><p>${escape(this._t(this._error)||(!this._registry?this._t("Načítavam zariadenia…"):!devices.length?this._t("Dopúšťač Aquivo ATO sa ešte nenašiel. Najprv ho pridaj cez Zigbee2MQTT."):this._t("Karta sama nájde entity vybraného dopúšťača. Kalibrácia a ochrany ostávajú vo firmvéri.")))}</p>`;
    CardLocale.localize(this.shadowRoot,this._language());
    this.shadowRoot.getElementById('language').onchange=e=>{this._changed('language',e.target.value);this._render();};
    this.shadowRoot.getElementById('name').onchange=e=>this._changed('name',e.target.value);
    this.shadowRoot.getElementById('web-url').onchange=e=>{const raw=e.target.value.trim(),url=webAddress(raw);if(raw&&!url){e.target.setCustomValidity(this._t("Zadaj platnú HTTP alebo HTTPS adresu."));e.target.reportValidity();return;}e.target.setCustomValidity('');this._changed('web_url',url);};
    this.shadowRoot.getElementById('device').onchange=e=>this._changed('device_id',e.target.value);
  }
}
if(!customElements.get('aquivo-ato-card'))customElements.define('aquivo-ato-card',AquivoAtoCard);
if(!customElements.get('aquivo-ato-card-editor'))customElements.define('aquivo-ato-card-editor',AquivoAtoCardEditor);
window.customCards=window.customCards||[];
if(!window.customCards.some(c=>c.type==='aquivo-ato-card'))window.customCards.push({type:'aquivo-ato-card',name:'Aquivo ATO Card',description:'Aquarium top-up, water reserve and AUTO / SERVICE controls.',preview:true});
console.info(`%c AQUIVO ATO CARD %c ${VERSION} `,'background:#158a7d;color:white;padding:4px','background:#153d44;color:white;padding:4px');
