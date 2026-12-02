# Hub Formativo Pre-Partenza, Co-design Agri-Hub, Valori UE & Contest Logo · S.A.L.E.N.T.O. 4.0

Portale digitale per il progetto **Erasmus+ Azione KA122-VET – Call 2026 "S.A.L.E.N.T.O. 4.0"** (`2026-1-IT01-KA122-VET-000411680` · OID `E10341221` · CUP `D74C26000170006`) dell'**I.T.E. "A. De Viti De Marco" – Casarano (LE)** (`C.M. LETD140007` · `C.F. 90058490757`), integrato con lo stesso progetto **Supabase** di Agri-Hub e pronto per **Vercel**.

## Funzionalità principali
1. **Fascia Istituzionale Ufficiale (`assets/`):** loghi *Cofinanziato dall'Unione europea*, *Erasmus+ (Arricchisce la vita, apre la mente.)* e *I.T.E. "A. De Viti De Marco"*, dati di progetto (Codice, OID, CUP), recapiti scolastici e disclaimer INAPP obbligatorio.
2. **Corso Preliminare a 4 Moduli con Quiz di Verifica (12 domande)**, **9 Laboratori Pratici & Agri-Startup Lab** (`labs/`) e **Laboratorio Co-design Idee per Agri-Hub** (`Pilota`, `Esperienze`, `Inclusione`):
   * `labs/startup-lab.html` – **🚀 Agri-Startup Lab & Simulatore d'Impresa Agricola 4.0** (Business Plan Wizard 5 step + Tutor AI, calcolatori BEP/Ammortamenti/Cuneo Fiscale ispirati a ContaScuola, forme giuridiche art. 2135 c.c., bandi ISMEA/CSR Puglia/Resto al Sud 2.0/Erasmus EYE, salvataggio su Supabase);
   * `labs/best-practices.html` – Studio comparato 4 mercati europei (FloraHolland, Mercabarna, Rungis, New Covent Garden – Polo 10M€ Taviano);
   * `labs/action-plan.html` – Roadmap operativa dalle 19 schede di audit sul campo degli studenti;
   * `labs/escape-salento.html` – Escape Room *"Le 3 Sfide del Salento"* con 3 prove LearningApps e timer 45 min;
   * `labs/escape-marketing.html` – Marketing Challenge 4 stanze (Buyer Persona, HREC, ROAS, Storyboard 360°);
   * `labs/crisis-builder.html` – Crisis Marketing *"Emergenza Fragole"* (Landing Page Builder live + Peer Review SWOT salvata su Supabase);
   * `labs/passaporto.html` – Passaporto del Territorio (Taviano: Ulivo Secolare, Mercato Storico, Serre Floricole);
   * `labs/vr-inclusion.html` – Laboratorio VR 360° Sensoriale con viewer 3D Pannellum (salvataggio su Supabase);
   * `labs/guida-team.html` – Guide Operative stampabili in PDF per 3 squadre aziendali.
3. **Guida Destinazioni & Tips (Spagna, Portogallo, Irlanda):** fuso, prese (Tipo G Irlanda), clima, cultura aziendale, note Percorso Protetto PT (7 gg) ed ErasmusPro (92 gg), mini-frasari con pronuncia audio e Check-list Pre-Partenza.
4. **Valori UE (Art. 2 TUE) & Role Play:** 6 Carte dei Valori, quiz, bacheca storie e 4 scenari decisionali.
5. **Mostra "Europa è..." & 🏆 Contest Logo Ufficiale S.A.L.E.N.T.O. 4.0:**
   * caricamento proposte logo (PNG/JPG/WebP/SVG, ridimensionate automaticamente dal browser, senza bucket Storage da configurare);
   * moderazione obbligatoria docente prima della pubblicazione in galleria;
   * **votazione democratica** online (1 voto per dispositivo, classifica in tempo reale tramite RPC sicura su Supabase).
6. **OLS, Monitoraggio & Area Docente INAPP:** login **Supabase Auth** per moderare Idee Agri-Hub, produzioni VR/Crisis, Storie, Poster e Loghi + export **Verbale Evidenza INAPP** completo con CUP e Codice Progetto.

## Aggiornamento rapido
1. Esegui `supabase_schema.sql` nell'**SQL Editor** di Supabase *(crea/aggiorna `erasmus_valori_contributi`, `erasmus_logo_contest` e `vota_logo_erasmus`, senza toccare le altre tabelle Agri-Hub)*.
2. *(Opzionale per il Tutor Gemini nell'Agri-Startup Lab)* Su **Vercel → Settings → Environment Variables** aggiungi:
   * `GEMINI_API_KEY` = la tua API Key di Google AI Studio *(rimane solo lato server in `api/tutor.js`, mai visibile nel browser)*;
   * `GEMINI_MODEL` *(opzionale)* = `gemini-3.5-flash-lite` *(valore di default con fallback automatico su `gemini-3.8-flash`; modificabile in futuro senza toccare il codice)*.
3. Estrai i file nella tua cartella locale `salento40-valori-vercel` *(inclusi `.gitignore`, `api/`, `labs/` e `assets/`)* e lancia:
```bash
git add index.html supabase_schema.sql README.md .gitignore vercel.json api labs assets
git status
git commit -m "Agri-Startup Lab + Tutor Gemini (3.5 Flash-Lite), loghi UE/Erasmus+/ITE e dati CUP"
git push
```
