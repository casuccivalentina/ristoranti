export const legalDocuments = {
  privacy: {
    slug: "privacy-policy",
    title: "Bozza Privacy Policy — da validare",
    description: "Bozza non definitiva delle informazioni sul trattamento dei dati personali nel sito Scaligera Food.",
    updatedAt: "2 dicembre 2026",
    sections: [
      {
        title: "Titolare e contatti",
        paragraphs: [
          "Il sito pubblica i seguenti dati aziendali: VALFIORITA S.R.L., Viale Postumia 73, 37069 Villafranca di Verona, P. IVA 04975150238.",
          "È pubblicato l’indirizzo info@pizzerialagreca.it. Prima della pubblicazione definitiva deve essere confermato che VALFIORITA S.R.L. sia il titolare del trattamento per l’intero sito e per entrambi i ristoranti, e che questo indirizzo possa ricevere richieste privacy.",
        ],
      },
      {
        title: "Navigazione e infrastruttura",
        paragraphs: [
          "Il sito è ospitato su Vercel e il dominio utilizza servizi DNS Aruba. Durante la navigazione i fornitori infrastrutturali possono trattare dati tecnici necessari a consegnare le pagine e garantire sicurezza e affidabilità, come indirizzo IP, data e ora, risorsa richiesta, browser e informazioni sul dispositivo.",
          "Ruoli privacy, localizzazione dei trattamenti, accordi applicabili e tempi di conservazione dei log infrastrutturali devono essere verificati dal titolare nei rispettivi contratti e pannelli di controllo.",
        ],
      },
      {
        title: "Statistiche facoltative",
        paragraphs: [
          "Solo dopo il consenso alla categoria Statistiche viene caricato Google Analytics 4, identificativo di misurazione G-3TKJ7B6TTP. Il sito invia visualizzazioni di pagina e interazioni con ristorante, telefono, menu, indicazioni, pulsanti di prenotazione, WhatsApp se disponibile, email, social e mappa.",
          "Nei parametri personalizzati non vengono inviati intenzionalmente numero di telefono, indirizzo email, testo dei messaggi o altri dati direttamente identificativi. Google può comunque ricevere dati tecnici del browser e della connessione. Le impostazioni di conservazione della proprietà GA4 e gli eventuali trasferimenti internazionali devono essere verificati dal titolare.",
        ],
      },
      {
        title: "Google Maps e collegamenti esterni",
        paragraphs: [
          "La mappa incorporata di Google Maps viene caricata soltanto dopo il consenso alla categoria Servizi esterni. Al caricamento Google può ricevere dati tecnici, incluso l’indirizzo IP, e applicare le proprie tecnologie.",
          "I collegamenti a Google Maps, Facebook, Instagram, TikTok e WhatsApp, quando presenti, si attivano solo per scelta dell’utente e conducono a servizi di terzi soggetti alle rispettive informative. Il semplice caricamento delle pagine Scaligera Food non incorpora i social network.",
        ],
      },
      {
        title: "Contatti e prenotazioni",
        paragraphs: [
          "Il sito non contiene moduli di contatto e non trasmette direttamente dati a un database. I collegamenti telefonici, email e WhatsApp aprono le applicazioni scelte dall’utente; l’eventuale comunicazione viene quindi gestita tramite il relativo canale esterno.",
          "Finalità, base giuridica, soggetti autorizzati e tempi di conservazione dei dati ricevuti attraverso telefono, email o WhatsApp devono essere definiti e confermati dal titolare.",
        ],
      },
      {
        title: "Diritti e informazioni da completare",
        paragraphs: [
          "L’interessato può chiedere informazioni ed esercitare i diritti applicabili previsti dalla normativa sulla protezione dei dati e può rivolgersi all’autorità di controllo competente.",
        ],
        items: [
          "Confermare identità e dati di contatto del titolare per entrambi i ristoranti.",
          "Confermare l’indirizzo dedicato alle richieste privacy e l’eventuale DPO.",
          "Definire basi giuridiche e tempi di conservazione per contatti e prenotazioni.",
          "Verificare impostazioni di conservazione, condivisione dati e trasferimenti nella proprietà GA4.",
          "Verificare ruoli e accordi con Vercel, Aruba, Google e gli altri fornitori utilizzati.",
        ],
      },
    ],
  },
  cookie: {
    slug: "cookie-policy",
    title: "Bozza Cookie Policy — da validare",
    description: "Bozza non definitiva delle informazioni sui cookie e sulle preferenze utilizzate dal sito Scaligera Food.",
    updatedAt: "2 dicembre 2026",
    sections: [
      {
        title: "Cosa viene memorizzato",
        paragraphs: [
          "Il sito usa una preferenza tecnica denominata sf_cookie_consent per ricordare le scelte espresse nel banner. È necessaria, è disponibile sul dominio del sito e scade dopo 182 giorni; una nuova revisione dell’informativa può richiedere nuovamente la scelta.",
          "Le categorie facoltative Statistiche e Servizi esterni sono disattivate per impostazione predefinita.",
        ],
      },
      {
        title: "Cookie necessari",
        paragraphs: [
          "Il cookie sf_cookie_consent conserva le categorie accettate o rifiutate. Non viene utilizzato per pubblicità o profilazione e non può essere disattivato dal pannello perché serve a rispettare la scelta dell’utente.",
        ],
      },
      {
        title: "Statistiche — Google Analytics 4",
        paragraphs: [
          "Con il consenso, il sito carica Google Analytics 4 e possono essere creati cookie il cui nome inizia con _ga. Servono a distinguere le visite e produrre statistiche aggregate sull’utilizzo delle pagine e delle interazioni.",
          "Quando il consenso viene revocato, i successivi invii vengono disabilitati e il sito tenta di cancellare i cookie _ga accessibili dal dominio. Durata effettiva dei cookie, conservazione degli eventi e configurazioni della proprietà GA4 devono essere verificate nel pannello Google Analytics.",
        ],
      },
      {
        title: "Servizi esterni — Google Maps",
        paragraphs: [
          "L’iframe Google Maps non viene richiesto prima del consenso. Se la categoria viene accettata e la mappa viene aperta, Google può utilizzare cookie o tecnologie analoghe secondo le proprie condizioni. La revoca rimuove immediatamente l’iframe dalla pagina.",
          "I normali collegamenti esterni vengono aperti solo dopo un’azione dell’utente e non caricano preventivamente contenuti dei relativi fornitori nella pagina.",
        ],
      },
      {
        title: "Modificare o revocare il consenso",
        paragraphs: [
          "Il pulsante Gestisci preferenze cookie nel footer riapre il pannello in qualsiasi momento. È possibile accettare o rifiutare le categorie facoltative e salvare una nuova scelta.",
          "Questa soluzione conserva la preferenza nel browser ma non crea autonomamente un registro server delle prove di consenso. Il titolare deve valutare con il proprio consulente se sia necessario un sistema aggiuntivo di registrazione.",
        ],
      },
    ],
  },
}
