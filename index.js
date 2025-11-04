const express = require('express');
const admin = require('firebase-admin');
const cors = require('cors');

// Inizializza Firebase Admin con Service Account
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: 'fantafattoni-hubapp'
});

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: [
    'https://fantafattoni-hubapp.web.app',
    'https://fantafattoni-hubapp--test-kc9en6or.web.app',
    'http://localhost:5500',
    'http://127.0.0.1:5500'
  ]
}));
app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    status: 'online', 
    service: 'Fantafattoni Push Server',
    version: '1.0.0'
  });
});

// Endpoint per inviare push notifications
app.post('/send-push', async (req, res) => {
  try {
    console.log('📤 [PushServer] Richiesta invio push:', req.body);
    
    const { tokens, title, body, category, priority } = req.body;
    
    // Validazione
    if (!tokens || !Array.isArray(tokens) || tokens.length === 0) {
      return res.status(400).json({ 
        error: 'Token FCM mancanti o invalidi' 
      });
    }
    
    if (!title || !body) {
      return res.status(400).json({ 
        error: 'Titolo e messaggio sono obbligatori' 
      });
    }
    
    // Prepara il messaggio FCM
    const message = {
      notification: {
        title: title,
        body: body
      },
      data: {
        category: category || 'info',
        priority: priority || 'normal',
        timestamp: Date.now().toString()
      },
      webpush: {
        fcmOptions: {
          link: '/'
        },
        notification: {
          icon: '/logo.png',
          badge: '/logo.png',
          vibrate: [200, 100, 200],
          requireInteraction: priority === 'high'
        }
      }
    };
    
    // Invia a tutti i token
    let sent = 0;
    let failed = 0;
    const errors = [];
    
    for (const token of tokens) {
      try {
        await admin.messaging().send({
          ...message,
          token: token
        });
        sent++;
        console.log(`✅ [PushServer] Push inviata a token: ${token.substring(0, 20)}...`);
      } catch (error) {
        failed++;
        errors.push(error.message);
        console.error(`❌ [PushServer] Errore token ${token.substring(0, 20)}:`, error.message);
      }
    }
    
    console.log(`📊 [PushServer] Risultato: ${sent}/${tokens.length} inviate`);
    
    res.json({
      success: true,
      sent,
      failed,
      total: tokens.length,
      errors: errors.length > 0 ? errors : undefined
    });
    
  } catch (error) {
    console.error('❌ [PushServer] Errore:', error);
    res.status(500).json({ 
      error: 'Errore interno del server',
      message: error.message 
    });
  }
});

// Avvia server
app.listen(PORT, () => {
  console.log(`🚀 Push Server online su porta ${PORT}`);
  console.log(`📡 Pronto per inviare push notifications`);
});
