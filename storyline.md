Das ist eine geniale Geschenkidee! Durch die Kombination aus Rätselseite, physischen Zwischengeschenken und der finalen symbolischen 3D-Druck-Croc wird das Auspacken zu einem echten Erlebnis.

Hier ist ein durchdachtes Konzept für die Storyline, inklusive der einzelnen Rätsel und Tipps für die Umsetzung auf deiner GitHub-Website.

---

## 🎭 Die Rahmenstory: **"Projekt: Level-Up"**

**Das Narrative Thema:**

Deine Freundin betritt eine digitale Test-Fazilität ("Agenten-Training" oder "Lebens-Level-Up"). Um ihren Hauptgewinn (das finale Upgrade für ihre Füße) freizuschalten, muss sie nacheinander verschiedene **Fähigkeiten unter Beweis stellen**:

1. **Mindset & Intuition** *(The Mind)*
2. **Adleraugen & Kombination** *(MicroMacro)*
3. **Alltagseffizienz & Technik** *(Zahnpastaquetscher)*
4. **Geschwindigkeit & Bewegung** *(Gutschein / Croc)*

---

## 🧩 Die 4 Level im Detail

### Level 1: "Die Gedankensynchronisation"

* **Fähigkeit:** Intuition & Verbindung
* **Freizuschaltendes Geschenk:** **The Mind** (Kartenspiel)

#### Das Website-Rätsel:

Auf dem Bildschirm sieht sie 4 verdeckte Karten oder Zahlenfelder.

* **Aufgabe:** Sie muss 4 Zahlen in der richtigen aufsteigenden Reihenfolge anklicken (angelehnt an das Spielprinzip von *The Mind*).
* **Der Clou/Hinweis:** Die Zahlen sind persönliche Daten eurer Beziehung (z. B. euer Jahrestag, ihr Geburtstag, die Hausnummer eurer ersten gemeinsamen Wohnung etc.).
* **Text auf der Website:**
> *"Um das System zu hacken, brauchst du keine Worte. Nur perfekte Intuition. Bringe unsere Schlüsselzahlen in die richtige Reihenfolge von klein nach groß!"*



#### Die Belohnung:

Nach richtiger Eingabe erscheint ein Schloss-Öffnen-Effekt und der Text:

👉 **"Test bestanden! Telepathie-Level erhöht. Öffne die Schublade [X], um dein erstes Tool abzuholen!"**

---

### Level 2: "Die Spurensuche"

* **Fähigkeit:** Beobachtungsgabe & Fokus
* **Freizuschaltendes Geschenk:** **MicroMacro: Crime City**

#### Das Website-Rätsel:

Auf der Website ist ein detailreiches Wimmelbild (oder ein zusammengesetztes Foto von euren Ausflügen/eurer Wohnung) eingebunden.

* **Aufgabe:** Sie muss ein verstecktes Symbol, eine Koordinate oder ein Lösungswort im Bild finden.
* **Text auf der Website:**
> *"Ein wahrer Meister sieht die Details, die anderen entgehen. Wo hat sich das Geheimwort 'DETEKTIV' im Bild versteckt?"* (Alternativ ein Rätsel zu einem eurer Urlaube).


* **Eingabefeld:** Ein einfaches Textfeld zur Passworteingabe (z. B. `LUPENREIN` oder das versteckte Wort).

#### Die Belohnung:

👉 **"Fall gelöst! Deine Beobachtungsgabe ist legendär. Öffne Schrank [Y] für dein zweites Ausrüstungsstück!"**

---

### Level 3: "Der Druck-Test"

* **Fähigkeit:** Maximale Effizienz & Ingenieurskunst
* **Freizuschaltendes Geschenk:** **Ratchet Toothpaste Tube Squeezer** (3D-Druck)

#### Das Website-Rätsel:

Ein interaktives Element auf der Website (z. B. ein Slider oder ein Button, den man gedrückt halten muss).

* **Aufgabe:** "Auspressen bis zum letzten Tropfen". Ein Ladebalken muss auf 100 % gebracht werden, aber der Balken fällt langsam wieder ab, wenn man nicht rythmisch klickt oder einen Regler präzise einstellt.
* **Text auf der Website:**
> *"Manchmal muss man im Leben etwas unter Druck setzen, um auch noch das allerletzte bisschen herauszuholen. Hol dir die 100% Effizienz!"*


* **Alternative als Reintext-Rätsel:** Ein Worträtsel: *"Was wird immer kleiner, je öfter man es nutzt, sorgt aber jeden Morgen für Frische?"* -> Antwort: `ZAHNPASTA`.

#### Die Belohnung:

👉 **"Effizienz-Test mit Auszeichnung bestanden! Schau unter [Z] nach – ab jetzt wird nichts mehr verschwendet!"**

---

### Level 4: "Das Finale: Das Fußwerk der Champions"

* **Fähigkeit:** Agilität, Sportlichkeit & Style
* **Freizuschaltendes Geschenk:** **3D-gedruckte Mini-Croc** + **Der Gutschein für Volleyball-/Laufschuhe**

#### Das Website-Rätsel:

Das finale Rätsel kombiniert die Themen Laufen und Volleyball.

* **Aufgabe:** Ein Anagramm oder ein Schieberegler/Entscheidungs-Tool.
* **Text auf der Website:**
> *"Du hast Geist, Blick und Alltagseffizienz gemeistert. Jetzt fehlt nur noch die richtige Ausrüstung für deinen nächsten Schritt. Welcher Untergrund erwartet dich als Nächstes?"*


* **Interaktive Wahl:** Auf der Website sieht man zwei Buttons zur Auswahl:
* 🏐 **"Hallenboden & Netz"** (Volleyball)
* 🏃‍♀️ **"Asphalt & Trail"** (Laufen)


* Sobald sie einen auswählt (oder beides markiert), schlägt die Seite "Digitales Konfetti" (z. B. mit `canvas-confetti` JS) und schaltet die Gutscheinkarte frei!

#### Die Belohnung & Übergabe:

Auf dem Bildschirm erscheint eine schön gestaltete digitale Gutscheinkarte.

Gleichzeitig reichst du ihr **die 3D-gedruckte Mini-Croc**, in der ein zusammengerollter Zettel steckt:

> *"Gutschein für 1 Paar Sportschuhe deiner Wahl – wahlweise für maximale Sprungkraft am Netz oder perfekte Dämpfung auf der Laufstrecke!"*

---

## 🛠️ Technische Tipps für GitHub Pages (HTML/JS)

Da GitHub Pages statisches HTML/CSS/JS hostet, lässt sich das super einfach und ohne Datenbank umsetzen:

* **Struktur (Single Page App):**
Nutze eine HTML-Datei mit verschiedenen `<div>`-Sektionen für die Level. Wenn ein Rätsel richtig gelöst wird, blendet JavaScript das aktuelle Level aus (`display: none`) und das nächste ein.
* **Passwort-Überprüfung:**
Mit einfachem JavaScript kannst du den Input prüfen:
```javascript
function checkAnswer() {
  let input = document.getElementById("answerInput").value.toLowerCase().trim();
  if (input === "telepathie") {
    document.getElementById("level1").style.display = "none";
    document.getElementById("level2").style.display = "block";
  } else {
    alert("Falsch! Versuch es nochmal.");
  }
}

```


* **Konfetti-Effekt für das Finale:**
Binde einfach die kostenlose Library [canvas-confetti](https://www.npmjs.com/package/canvas-confetti) via CDN ein, um beim Erreichen des Ziels eine Konfetti-Explosion auf dem Bildschirm auszulösen.
