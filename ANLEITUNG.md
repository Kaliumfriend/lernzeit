# Lernzeit – Einrichtung

Am bequemsten am PC, dauert ca. 15 Minuten. Danach läuft die App auf iPad und Handy ohne Signieren und ohne Ablaufdatum.

## 1. App online stellen (GitHub Pages, kostenlos)

1. Auf github.com ein neues Repository anlegen, Name z. B. `lernzeit`, Sichtbarkeit **Public**.
   (Im Repo liegt nur der App-Code, deine Lerndaten landen dort nicht.)
2. Im Repo auf **Add file → Upload files** gehen und alle Dateien aus diesem Ordner reinziehen, auch den Ordner `icons`. Dann auf **Commit changes** klicken.
3. **Settings → Pages**: Bei Source „Deploy from a branch“ wählen, Branch `main`, Ordner `/ (root)`, dann **Save**.
4. Nach 1–2 Minuten ist die App erreichbar unter `https://DEINNAME.github.io/lernzeit/`.

Ab hier funktioniert sie schon, speichert aber erst mal nur auf dem jeweiligen Gerät.

## 2. Sync einrichten (Firebase, kostenlos)

1. Auf console.firebase.google.com ein **Projekt hinzufügen**, Name z. B. `lernzeit`. Google Analytics kannst du ausschalten.
2. **Authentication → Loslegen → Anmeldemethode**: **E-Mail/Passwort** aktivieren.
3. **Authentication → Einstellungen → Autorisierte Domains**: `DEINNAME.github.io` hinzufügen.
4. **Firestore Database → Datenbank erstellen**: Standort `europe-west3 (Frankfurt)`, Modus „Produktion“.
5. Bei Firestore auf den Reiter **Regeln** gehen, alles ersetzen durch den Text unten und auf **Veröffentlichen** klicken:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

   So kann nur dein eigenes Konto deine Daten lesen und schreiben.
6. Über das **Zahnrad → Projekteinstellungen → Meine Apps** auf das Web-Symbol `</>` tippen, einen Namen eingeben und registrieren (Hosting nicht nötig).
7. Firebase zeigt dann einen `firebaseConfig`-Block an. Daraus die vier Werte `apiKey`, `authDomain`, `projectId` und `appId` in die Datei **config.js** kopieren.
   (Der apiKey ist bei Firebase kein Geheimnis. Geschützt werden deine Daten durch die Regeln aus Schritt 5.)
8. Die geänderte `config.js` auf GitHub hochladen und dabei die alte ersetzen.

## 3. Auf die Geräte holen

- **iPad:** In Safari die Adresse öffnen, auf **Teilen → Zum Home-Bildschirm** tippen.
- **Handy (Xiaomi):** In Chrome die Adresse öffnen, auf **⋮ → App installieren** (bzw. „Zum Startbildschirm hinzufügen“) tippen.
- In der App unter **Einstellungen** einmal **Konto erstellen**, auf dem zweiten Gerät mit denselben Daten **anmelden**. Oben rechts steht dann „● Synchron“.

## Gut zu wissen

- Der Timer rechnet mit der Uhrzeit: Wenn du die App schließt, stimmt die Zeit beim Wiederöffnen trotzdem, und fertige Einheiten werden nachgetragen.
- Den Ton am Ende gibt es nur, wenn die App offen ist. Deshalb lässt sie den Bildschirm an, solange der Timer läuft (abschaltbar).
- Ohne Internet läuft die App weiter. Sie synchronisiert, sobald du wieder online bist.
- **Update einspielen:** neue Dateien hochladen und in `sw.js` die Versionsnummer `lernzeit-v1` hochzählen (v2, v3 …).
