# AboTracker 📊

Eine moderne Web-App zur Verwaltung deiner Abonnements, gebaut mit Next.js 14, React und TypeScript.

## ✨ Features

- **📅 Kalender-Ansicht**: Visualisiere alle deine Zahlungen in einem übersichtlichen Monatskalender
- **📋 Listen-Ansicht**: Detaillierte Übersicht all deiner Abonnements
- **💰 Kostenübersicht**: Automatische Berechnung monatlicher und jährlicher Gesamtkosten
- **⏰ Kündigungserinnerungen**: Warnungen für anstehende Kündigungsfristen bei Verträgen mit Mindestlaufzeit
- **🎨 Anpassbare Abos**: Wähle Icons und Farben für jedes Abo
- **📱 Responsive Design**: Funktioniert perfekt auf Desktop und Mobil
- **🌙 Dark Mode**: Automatische Anpassung an System-Theme
- **💾 Lokale Speicherung**: Alle Daten werden sicher im Browser gespeichert

## 🚀 Installation

1. **Abhängigkeiten installieren:**
```bash
npm install
```

2. **Entwicklungsserver starten:**
```bash
npm run dev
```

3. **Im Browser öffnen:**
Öffne [http://localhost:3000](http://localhost:3000)

## 📦 Weitere Befehle

```bash
# Produktions-Build erstellen
npm run build

# Produktions-Server starten
npm start

# Linting
npm run lint
```

## 🛠️ Technologie-Stack

- **Framework**: Next.js 14 (App Router)
- **UI**: React 18 mit TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Datum-Handling**: date-fns
- **Speicherung**: LocalStorage (clientseitig)

## 📖 Verwendung

### Neues Abo hinzufügen

1. Klicke auf den Button "Neues Abo"
2. Wähle eine Vorlage (Netflix, Spotify, etc.) oder erstelle ein eigenes Abo
3. Fülle die erforderlichen Felder aus:
   - Name
   - Betrag
   - Zahlungsintervall (monatlich, quartalsweise, jährlich)
   - Abschlussdatum
   - Kategorie
4. Optional: Icon, Farbe, Mindestlaufzeit und Kündigungserinnerung
5. Klicke auf "Hinzufügen"

### Abo bearbeiten oder löschen

- Klicke auf das Stift-Icon zum Bearbeiten
- Klicke auf das Papierkorb-Icon zum Löschen

### Ansichten wechseln

- **Kalender**: Zeigt alle Zahlungen in einem monatlichen Kalender
- **Liste**: Zeigt alle Abos in einer sortierten Liste

## 🎯 Geplante Features

- [ ] Export/Import von Abos (JSON, CSV)
- [ ] Benachrichtigungen per E-Mail oder Push
- [ ] Statistiken und Charts
- [ ] Kategorien-Filter
- [ ] Suchfunktion
- [ ] Multi-Device-Sync (mit Backend)
- [ ] Kostenvergleich und Optimierungs-Tipps
- [ ] Historische Daten und Trends
- [ ] Budget-Limits setzen

## 📝 Projekt-Struktur

```
AboTracker/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root Layout
│   ├── page.tsx           # Hauptseite
│   └── globals.css        # Globale Styles
├── components/            # React Komponenten
│   ├── Calendar.tsx       # Kalender-Ansicht
│   ├── SubscriptionForm.tsx  # Formular zum Hinzufügen/Bearbeiten
│   ├── SubscriptionList.tsx  # Listen-Ansicht
│   └── StatsOverview.tsx     # Statistik-Karten
├── lib/                   # Hilfsfunktionen
│   ├── subscriptionTemplates.ts  # Vordefinierte Abo-Vorlagen
│   └── subscriptionUtils.ts      # Berechnungs-Funktionen
├── types/                 # TypeScript Type Definitions
│   └── subscription.ts    # Abo-Datenmodelle
└── public/               # Statische Assets
```

## 🤝 Beitragen

Contributions sind willkommen! Fühle dich frei, Issues zu erstellen oder Pull Requests einzureichen.

## 📄 Lizenz

Siehe [LICENSE](LICENSE) Datei für Details.

## 🎨 Anpassungen

### Neue Abo-Vorlagen hinzufügen

Bearbeite `lib/subscriptionTemplates.ts` und füge neue Vorlagen zum `SUBSCRIPTION_TEMPLATES` Objekt hinzu:

```typescript
'my-service': {
  name: 'My Service',
  icon: 'Star',  // Lucide Icon Name
  color: '#FF5733',
  category: 'software',
  billingCycle: 'monthly',
}
```

### Styling anpassen

Die Farben und das Theme können in `tailwind.config.js` angepasst werden.

---

**Viel Erfolg beim Sparen! 💰**
