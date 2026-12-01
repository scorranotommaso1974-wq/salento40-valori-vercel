# Hub Formativo Pre-Partenza, Co-design Agri-Hub & Valori UE · S.A.L.E.N.T.O. 4.0

Portale digitale per il progetto **Erasmus+ KA122-VET "S.A.L.E.N.T.O. 4.0"** (`KA122-VET-BB856F22`) dell'**ITE "A. De Viti De Marco" – Casarano (LE)**, integrato con lo stesso progetto **Supabase** di Agri-Hub e pronto per **Vercel**.

## Funzionalità principali
1. **Corso Preliminare a 4 Moduli con Quiz di Verifica (12 domande):**
   * *Modulo 1:* Riqualificazione Mercati & Agricoltura 4.0 (`agrihub-pilota`)
   * *Modulo 2:* Marketing Territoriale & Realtà Immersiva (`agrihub-esperienze`)
   * *Modulo 3:* Inclusione, Universal Design & Autonomie (`agrihub-inclusione`)
   * *Modulo 4:* Pronti a Partire – Regole Erasmus+, Sicurezza & Destinazioni
   * Ogni modulo si sblocca come **"Superato"** superando il mini-quiz di verifica (almeno 2/3 risposte corrette) con feedback formativo immediato.
2. **Laboratorio Idee Studenti per Arricchire Agri-Hub (Co-progettazione):**
   * Gli studenti possono inviare proposte concrete (nuove funzioni IA, tappe 360°, miglioramenti accessibili, best practice osservate all'estero) scegliendo la piattaforma target (`Pilota`, `Esperienze`, `Inclusione`), con bacheca filtrabile e moderazione docente su Supabase.
3. **Guida Destinazioni & Tips (Spagna, Portogallo, Irlanda):** fuso, prese (Tipo G Irlanda), clima, cultura aziendale, note per Percorso Protetto PT (7 gg) ed ErasmusPro (92 gg), mini-frasari con pronuncia audio e Check-list Pre-Partenza interattiva.
4. **Valori UE (Art. 2 TUE), Role Play & Mostra "Europa è...":** Carte dei Valori, quiz di abbinamento, bacheca storie, 4 scenari Role Play e generatore poster/podcast/video 360° per la mostra finale.
5. **OLS, Monitoraggio & Area Docente INAPP:** login **Supabase Auth** per approvare idee, storie e poster in un clic + export **Verbale Evidenza INAPP** completo (moduli superati, idee Agri-Hub, check-list, valori UE e mostra).

## Aggiornamento rapido (se già pubblicato)
1. Rilancia `supabase_schema.sql` nell'**SQL Editor** di Supabase *(aggiorna in sicurezza il vincolo `tipo` aggiungendo `idea_agrihub`, senza cancellare nessun dato)*.
2. Sostituisci i file nella tua cartella `salento40-valori-vercel` ed esegui:
```bash
git add .
git commit -m "Aggiunti 4 moduli con quiz verifica e laboratorio idee Agri-Hub"
git push
```
