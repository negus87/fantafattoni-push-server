# Fantafattoni Push Server

Backend Node.js per invio push notifications FCM tramite Service Account.

## Deploy su Render.com (GRATIS)

### 1. Crea account Render
- Vai su: https://render.com
- Clicca "Get Started for Free"
- Registrati con GitHub o email

### 2. Crea nuovo Web Service
- Dashboard → "New +" → "Web Service"
- Opzione: "Public Git repository"
- URL repository: Inserisci URL GitHub del progetto (o carica manualmente)

### 3. Configurazione
- **Name**: `fantafattoni-push-server`
- **Environment**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Plan**: `Free`

### 4. Deploy
- Clicca "Create Web Service"
- Attendi 2-3 minuti per il deploy
- Copia l'URL generato (es: `https://fantafattoni-push-server.onrender.com`)

### 5. Aggiorna frontend
Modifica `js/push-sender-client.js` con l'URL del server:
```javascript
const PUSH_SERVER_URL = 'https://fantafattoni-push-server.onrender.com';
```

## Test locale

```bash
cd push-server
npm install
npm start
```

Server disponibile su: http://localhost:3000

## Endpoint

- `GET /` - Health check
- `POST /send-push` - Invia push notification

### Esempio richiesta:
```json
{
  "tokens": ["token1", "token2"],
  "title": "Test Push",
  "body": "Messaggio di test",
  "category": "info",
  "priority": "normal"
}
```

## Note

- Piano Free Render: 750 ore/mese (sempre online)
- Server si riavvia automaticamente dopo 15 min di inattività
- Prima richiesta dopo riavvio: ~10-15 secondi
