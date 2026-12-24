// Pages pratiques du site : une page par besoin, en quatre langues. Les mots entre guillemets sont ceux de l'application.
// app : lien direct dans l'application ; img : décor ; shot : capture du téléphone (img/app-<shot>-<langue>.webp)
export const UI = {
  fr: { how: "Comment faire", q: "Questions", more: "Onyx sait aussi", free: "Gratuit, sans compte et sans publicité. Rien à installer.", home: "Accueil", see: "Comment ça marche" },
  en: { how: "How to do it", q: "Questions", more: "Onyx can also", free: "Free, no account, no ads. Nothing to install.", home: "Home", see: "How it works" },
  de: { how: "So geht's", q: "Fragen", more: "Onyx kann auch", free: "Gratis, ohne Konto und ohne Werbung. Nichts zu installieren.", home: "Start", see: "So geht's" },
  it: { how: "Come si fa", q: "Domande", more: "Onyx sa anche", free: "Gratis, senza account e senza pubblicità. Niente da installare.", home: "Home", see: "Come funziona" }
};
export const G = [
  {
    id: "call", app: "?do=new", img: "app:b_dusk.webp", shot: "call",
    fr: {
      slug: "rappel-qui-appelle", nav: "T'appeler pour un rappel", title: "Un rappel qui t'appelle, gratuit et sans compte | Onyx Rix",
      desc: "Écris « appeler maman demain à 18 h ». À 18 h, ton écran sonne comme un appel et un chat noir te parle. Gratuit, sans compte.",
      h1: "Un rappel qui t'appelle", cta: "Créer mon premier rappel",
      lead: "Une notification, on la balaie sans la lire. Onyx Rix fait sonner ton écran comme un appel : tu décroches, et un chat noir te dit ce que tu avais promis de faire.",
      steps: ["Ouvre l'application et toque trois fois pour réveiller Onyx.", "Écris ta phrase comme tu parles, par exemple « appeler maman demain à 18 h ». Tu peux aussi la dicter.", "Touche le rappel et choisis « Il appelle ».", "À l'heure dite, ton écran sonne. Décroche, écoute, c'est fait."],
      more: [["Toquer, appeler ou réveiller", "Pour une petite chose, Onyx donne deux coups sur l'écran. Pour ce qui compte, il appelle. Pour te lever, le guerrier Carillon frappe sa cloche. Tu choisis pour chaque rappel."], ["La limite à connaître", "Un site ne peut pas sonner quand il est fermé. Laisse Onyx ouvert, ou touche « Ajouter au calendrier du téléphone » : le calendrier, lui, sonne toujours."]],
      faq: [["Est-ce un vrai appel téléphonique ?", "Non. Aucun numéro n'est composé et rien n'est facturé. C'est ton écran qui sonne, avec un bouton pour décrocher et un bouton pour refuser."], ["Faut-il donner son numéro ou son e-mail ?", "Non. Il n'y a pas de compte, et tes rappels restent sur ton appareil."], ["Onyx comprend quelles langues ?", "Le français, l'anglais, l'allemand et l'italien."]]
    },
    en: {
      slug: "reminder-that-calls-you", nav: "Call you with a reminder", title: "A reminder that calls you, free, no account | Onyx Rix",
      desc: "Type “call mum tomorrow at 6pm”. At 6pm your screen rings like a phone call and a black cat talks to you. Free, no account.",
      h1: "A reminder that calls you", cta: "Create my first reminder",
      lead: "Notifications get swiped away unread. Onyx Rix makes your screen ring like a phone call: you pick up, and a black cat tells you what you promised to do.",
      steps: ["Open the app and knock three times to wake Onyx.", "Type it the way you'd say it, for example “call mum tomorrow at 6pm”. You can also dictate it.", "Tap the reminder and choose “He calls”.", "When it's time, your screen rings. Pick up, listen, done."],
      more: [["Knock, call or wake", "For small things, Onyx knocks twice on the screen. For what matters, he calls. To get you out of bed, Carillon the warrior strikes his bell. You choose for each reminder."], ["One limit to know", "A website can't ring once it's closed. Leave Onyx open, or tap “Add to your phone's calendar”: the calendar always rings."]],
      faq: [["Is it a real phone call?", "No. No number is dialled and nothing is charged. Your screen rings, with one button to answer and one to decline."], ["Do I have to give my number or email?", "No. There is no account, and your reminders stay on your device."], ["Which languages does Onyx understand?", "English, French, German and Italian."]]
    },
    de: {
      slug: "erinnerung-mit-anruf", nav: "Dich an etwas erinnern und anrufen", title: "Eine Erinnerung, die dich anruft: gratis | Onyx Rix",
      desc: "Schreib «Mama anrufen morgen um 18 Uhr». Um 18 Uhr klingelt dein Bildschirm wie ein Anruf und ein schwarzer Kater spricht. Gratis, ohne Konto.",
      h1: "Eine Erinnerung, die dich anruft", cta: "Erste Erinnerung erstellen",
      lead: "Mitteilungen wischt man ungelesen weg. Onyx Rix lässt deinen Bildschirm klingeln wie bei einem Anruf: Du nimmst ab, und ein schwarzer Kater sagt dir, was du versprochen hast.",
      steps: ["Öffne die App und klopfe dreimal, um Onyx zu wecken.", "Schreib so, wie du sprichst, zum Beispiel «Mama anrufen morgen um 18 Uhr». Du kannst es auch diktieren.", "Tippe auf die Erinnerung und wähle «Er ruft an».", "Zur richtigen Zeit klingelt dein Bildschirm. Abnehmen, zuhören, erledigt."],
      more: [["Klopfen, anrufen oder wecken", "Für Kleines klopft Onyx zweimal an den Bildschirm. Für Wichtiges ruft er an. Zum Aufstehen schlägt Krieger Carillon seine Glocke. Du wählst es für jede Erinnerung."], ["Eine Grenze", "Eine Website kann nicht läuten, wenn sie geschlossen ist. Lass Onyx offen oder tippe auf «In den Handy-Kalender»: Der Kalender läutet immer."]],
      faq: [["Ist das ein echter Telefonanruf?", "Nein. Es wird keine Nummer gewählt und nichts verrechnet. Dein Bildschirm klingelt, mit einer Taste zum Abnehmen und einer zum Ablehnen."], ["Muss ich Nummer oder E-Mail angeben?", "Nein. Es gibt kein Konto, und deine Erinnerungen bleiben auf deinem Gerät."], ["Welche Sprachen versteht Onyx?", "Deutsch, Französisch, Englisch und Italienisch."]]
    },
    it: {
      slug: "promemoria-che-chiama", nav: "Chiamarti per un promemoria", title: "Un promemoria che ti chiama, gratis | Onyx Rix",
      desc: "Scrivi «chiamare mamma domani alle 18». Alle 18 lo schermo squilla come una chiamata e un gatto nero ti parla. Gratis, senza account.",
      h1: "Un promemoria che ti chiama", cta: "Creare il primo promemoria",
      lead: "Le notifiche si scartano senza leggerle. Onyx Rix fa squillare lo schermo come una chiamata: rispondi, e un gatto nero ti dice che cosa avevi promesso di fare.",
      steps: ["Apri l'app e bussa tre volte per svegliare Onyx.", "Scrivi come parli, per esempio «chiamare mamma domani alle 18». Puoi anche dettarlo.", "Tocca il promemoria e scegli «Chiama».", "All'ora giusta lo schermo squilla. Rispondi, ascolta, fatto."],
      more: [["Bussare, chiamare o svegliare", "Per una piccola cosa, Onyx dà due colpi sullo schermo. Per quello che conta, chiama. Per farti alzare, il guerriero Carillon batte la campana. Scegli tu per ogni promemoria."], ["Il limite da conoscere", "Un sito non può suonare quando è chiuso. Lascia Onyx aperto, oppure tocca «Aggiungi al calendario del telefono»: il calendario suona sempre."]],
      faq: [["È una vera telefonata?", "No. Nessun numero viene composto e non si paga nulla. È lo schermo che squilla, con un tasto per rispondere e uno per rifiutare."], ["Devo dare il numero o l'e-mail?", "No. Non c'è nessun account, e i tuoi promemoria restano sul tuo dispositivo."], ["Quali lingue capisce Onyx?", "Italiano, francese, tedesco e inglese."]]
    }
  },
  {
    id: "alarm", app: "?do=night", img: "aube.webp", shot: "alarm",
    fr: {
      slug: "reveil-qui-parle", nav: "Te réveiller et te lire la météo", title: "Réveil en ligne qui parle et horloge de nuit | Onyx Rix",
      desc: "Un réveil gratuit pour téléphone, tablette ou ordinateur : grande horloge la nuit, cloche le matin, puis l'heure, la météo et ta journée à voix haute.",
      h1: "Un réveil qui te parle", cta: "Ouvrir l'horloge de nuit",
      lead: "Le soir, ton écran devient une grande horloge et Onyx dort dessus. Le matin, un guerrier frappe sa cloche, puis Onyx te dit l'heure, le temps qu'il fait et ce qui t'attend.",
      steps: ["Ouvre « Veilleuse et réveil » et touche « Régler un réveil ».", "Pose l'appareil près du lit, branché, avec Onyx ouvert.", "Le matin, touche la cloche trois fois pour l'arrêter, ou « Encore 9 minutes ».", "Écoute ta journée : l'heure, la météo de ta ville et tes rappels."],
      more: [["Une vraie horloge de chevet", "L'heure s'affiche en grand sur fond noir et l'écran reste allumé. Un vieux téléphone ou une tablette au fond d'un tiroir fait un très bon réveil."], ["Dors tranquille", "Un site ne peut pas sonner quand il est fermé ou quand l'appareil est éteint. Pour un matin important, touche aussi « Ajouter au calendrier du téléphone »."]],
      faq: [["Est-ce que ça marche sans internet ?", "Oui, sauf la météo. Une fois ouvert, Onyx garde l'heure et sonne sans réseau."], ["Peut-on changer la voix ?", "Oui. Dans les réglages, tu choisis la voix, sa vitesse et le volume."], ["Faut-il créer un compte ?", "Non. Tu ouvres la page et tu règles ton réveil."]]
    },
    en: {
      slug: "talking-alarm-clock", nav: "Wake you and read the weather", title: "Talking online alarm clock and night clock | Onyx Rix",
      desc: "A free alarm for phone, tablet or computer: a big clock at night, a bell in the morning, then the time, the weather and your day read aloud.",
      h1: "An alarm clock that talks to you", cta: "Open the night clock",
      lead: "At night your screen becomes a big clock with Onyx asleep on it. In the morning a warrior strikes his bell, then Onyx tells you the time, the weather and what's waiting for you.",
      steps: ["Open “Night stand and alarm” and tap “Set an alarm”.", "Leave the device by your bed, plugged in, with Onyx open.", "In the morning, tap the bell three times to stop it, or tap “9 more minutes”.", "Listen to your day: the time, your city's weather and your reminders."],
      more: [["A real bedside clock", "The time shows in large digits on black and the screen stays on. An old phone or a tablet from the back of a drawer makes a very good alarm clock."], ["Sleep easy", "A website can't ring when it's closed or when the device is off. For an important morning, also tap “Add to your phone's calendar”."]],
      faq: [["Does it work without internet?", "Yes, except for the weather. Once open, Onyx keeps time and rings offline."], ["Can I change the voice?", "Yes. In the settings you choose the voice, its speed and the volume."], ["Do I need an account?", "No. Open the page and set your alarm."]]
    },
    de: {
      slug: "sprechender-wecker", nav: "Dich wecken und das Wetter vorlesen", title: "Sprechender Online-Wecker mit Nachtuhr | Onyx Rix",
      desc: "Ein Gratis-Wecker für Handy, Tablet oder Computer: nachts eine grosse Uhr, morgens eine Glocke, dann Uhrzeit, Wetter und dein Tag zum Anhören.",
      h1: "Ein Wecker, der mit dir spricht", cta: "Nachtuhr öffnen",
      lead: "Am Abend wird dein Bildschirm zur grossen Uhr, auf der Onyx schläft. Am Morgen schlägt ein Krieger seine Glocke, dann sagt dir Onyx die Uhrzeit, das Wetter und was dich erwartet.",
      steps: ["Öffne «Nachttisch und Wecker» und tippe auf «Wecker stellen».", "Leg das Gerät neben das Bett, am Strom, mit offenem Onyx.", "Berühre am Morgen die Glocke dreimal, um sie zu stoppen, oder tippe auf «Noch 9 Minuten».", "Hör dir deinen Tag an: Uhrzeit, Wetter in deiner Stadt und deine Erinnerungen."],
      more: [["Eine richtige Nachttischuhr", "Die Zeit steht gross auf schwarzem Grund und der Bildschirm bleibt an. Ein altes Handy oder ein Tablet aus der Schublade wird zum guten Wecker."], ["Schlaf ruhig", "Eine Website kann nicht läuten, wenn sie geschlossen oder das Gerät aus ist. Tippe für einen wichtigen Morgen auch auf «In den Handy-Kalender»."]],
      faq: [["Funktioniert das ohne Internet?", "Ja, ausser dem Wetter. Einmal geöffnet, zeigt Onyx die Zeit und läutet auch ohne Netz."], ["Kann ich die Stimme ändern?", "Ja. In den Einstellungen wählst du Stimme, Tempo und Lautstärke."], ["Brauche ich ein Konto?", "Nein. Seite öffnen, Wecker stellen, fertig."]]
    },
    it: {
      slug: "sveglia-che-parla", nav: "Svegliarti e leggerti il meteo", title: "Sveglia online che parla e orologio notturno | Onyx Rix",
      desc: "Una sveglia gratuita per telefono, tablet o computer: orologio grande di notte, campana al mattino, poi ora, meteo e giornata a voce alta.",
      h1: "Una sveglia che ti parla", cta: "Aprire l'orologio notturno",
      lead: "La sera lo schermo diventa un grande orologio e Onyx ci dorme sopra. Al mattino un guerriero batte la campana, poi Onyx ti dice l'ora, che tempo fa e che cosa ti aspetta.",
      steps: ["Apri «Comodino e sveglia» e tocca «Imposta sveglia».", "Lascia il dispositivo vicino al letto, in carica, con Onyx aperto.", "Al mattino tocca la campana tre volte per fermarla, oppure «Altri 9 minuti».", "Ascolta la tua giornata: l'ora, il meteo della tua città e i promemoria."],
      more: [["Un vero orologio da comodino", "L'ora appare in grande su sfondo nero e lo schermo resta acceso. Un vecchio telefono o un tablet in fondo a un cassetto diventa un'ottima sveglia."], ["Dormi tranquillo", "Un sito non può suonare quando è chiuso o quando il dispositivo è spento. Per una mattina importante tocca anche «Aggiungi al calendario del telefono»."]],
      faq: [["Funziona senza internet?", "Sì, tranne il meteo. Una volta aperto, Onyx tiene l'ora e suona anche senza rete."], ["Si può cambiare la voce?", "Sì. Nelle impostazioni scegli la voce, la velocità e il volume."], ["Serve un account?", "No. Apri la pagina e imposti la sveglia."]]
    }
  },
  {
    id: "money", app: "?do=money", img: "jour.webp", shot: "money",
    fr: {
      slug: "budget-du-mois", nav: "Garder ton budget du mois", title: "Budget du mois simple, sans compte ni banque | Onyx Rix",
      desc: "Écris « café 4.50 » et c'est noté. Onyx affiche ce qu'il te reste ce mois et combien tu peux dépenser par jour. Gratuit, sans relier ta banque.",
      h1: "Ton budget du mois, en une phrase", cta: "Noter ma première dépense",
      lead: "Tu écris « café 4.50 », et c'est noté. Onyx te montre ce qu'il te reste ce mois et ce que tu peux dépenser chaque jour jusqu'à la fin.",
      steps: ["Ouvre l'onglet « Argent » et indique ton « Budget du mois ».", "Après un achat, écris-le en bas : « courses 62.40 » ou « train 18.60 ».", "Regarde le grand chiffre : « Il te reste ce mois ». Juste dessous, ton budget par jour.", "En fin de mois, vois d'un coup d'œil où part l'argent."],
      more: [["Pas de banque à relier", "Aucun mot de passe bancaire, aucun relevé à importer. Tes dépenses restent sur ton appareil, et personne d'autre ne les voit."], ["Et la crypto ?", "Le deuxième onglet suit le cours des principales cryptos et des monnaies. Les prix sont indicatifs, et Onyx ne donne aucun conseil financier."]],
      faq: [["Quelles monnaies sont possibles ?", "Le franc suisse, l'euro, le dollar et la livre : tu choisis dans les réglages."], ["Puis-je corriger une dépense ?", "Oui. Touche la corbeille à côté de la dépense pour l'enlever, puis écris-la de nouveau."], ["C'est payant plus tard ?", "Non. Le suivi du budget est gratuit, sans période d'essai."]]
    },
    en: {
      slug: "monthly-budget", nav: "Keep your monthly budget", title: "Simple monthly budget, no account, no bank | Onyx Rix",
      desc: "Type “coffee 4.50” and it's saved. Onyx shows what's left this month and how much you can spend a day. Free, no bank connection.",
      h1: "Your monthly budget in one sentence", cta: "Add my first expense",
      lead: "Type “coffee 4.50” and it's saved. Onyx shows what's left this month and what you can spend each day until it ends.",
      steps: ["Open the “Money” tab and set your “Monthly budget”.", "After a purchase, type it at the bottom: “groceries 62.40” or “train 18.60”.", "Look at the big number: “Left this month”. Right below it, your amount per day.", "At the end of the month, see at a glance where the money goes."],
      more: [["No bank to connect", "No banking password, no statement to import. Your spending stays on your device, and nobody else sees it."], ["What about crypto?", "The second tab follows the main cryptocurrencies and exchange rates. Prices are indicative, and Onyx gives no financial advice."]],
      faq: [["Which currencies can I use?", "Swiss franc, euro, US dollar and pound: choose yours in the settings."], ["Can I correct an expense?", "Yes. Tap the bin next to the expense to remove it, then type it again."], ["Will it cost something later?", "No. The budget tracker is free, with no trial period."]]
    },
    de: {
      slug: "monatsbudget", nav: "Dein Monatsbudget hüten", title: "Einfaches Monatsbudget ohne Konto und Bank | Onyx Rix",
      desc: "Schreib «Kaffee 4.50» und es ist notiert. Onyx zeigt, was diesen Monat übrig ist und wie viel du pro Tag ausgeben kannst. Gratis.",
      h1: "Dein Monatsbudget in einem Satz", cta: "Erste Ausgabe notieren",
      lead: "Du schreibst «Kaffee 4.50», und es ist notiert. Onyx zeigt dir, was diesen Monat übrig ist und was du bis zum Monatsende pro Tag ausgeben kannst.",
      steps: ["Öffne den Tab «Geld» und gib dein «Monatsbudget» ein.", "Schreib nach jedem Kauf unten: «Einkauf 62.40» oder «Zug 18.60».", "Schau auf die grosse Zahl: «Diesen Monat übrig». Gleich darunter steht dein Betrag pro Tag.", "Am Monatsende siehst du auf einen Blick, wohin das Geld geht."],
      more: [["Keine Bank verbinden", "Kein Bankpasswort, kein Auszug zum Importieren. Deine Ausgaben bleiben auf deinem Gerät, und niemand sonst sieht sie."], ["Und Krypto?", "Der zweite Tab zeigt die wichtigsten Kryptowährungen und Wechselkurse. Die Preise sind Richtwerte, Onyx gibt keine Finanzberatung."]],
      faq: [["Welche Währungen gehen?", "Franken, Euro, Dollar und Pfund: Du wählst in den Einstellungen."], ["Kann ich eine Ausgabe korrigieren?", "Ja. Tippe auf den Papierkorb neben der Ausgabe, um sie zu entfernen, und schreib sie neu."], ["Kostet es später etwas?", "Nein. Das Budget ist gratis, ohne Probezeit."]]
    },
    it: {
      slug: "budget-mensile", nav: "Custodire il tuo budget mensile", title: "Budget mensile semplice, senza account né banca | Onyx Rix",
      desc: "Scrivi «caffè 4.50» ed è segnato. Onyx mostra quanto ti resta questo mese e quanto puoi spendere al giorno. Gratis, senza collegare la banca.",
      h1: "Il tuo budget mensile in una frase", cta: "Segnare la prima spesa",
      lead: "Scrivi «caffè 4.50», ed è segnato. Onyx ti mostra quanto ti resta questo mese e quanto puoi spendere ogni giorno fino alla fine.",
      steps: ["Apri la scheda «Soldi» e indica il tuo «Budget mensile».", "Dopo un acquisto scrivilo in basso: «spesa 62.40» o «treno 18.60».", "Guarda il numero grande: «Ti restano questo mese». Subito sotto, il tuo importo al giorno.", "A fine mese vedi a colpo d'occhio dove vanno i soldi."],
      more: [["Nessuna banca da collegare", "Nessuna password bancaria, nessun estratto da importare. Le tue spese restano sul tuo dispositivo e nessun altro le vede."], ["E le cripto?", "La seconda scheda segue le principali criptovalute e i cambi. I prezzi sono indicativi e Onyx non dà consigli finanziari."]],
      faq: [["Quali valute si possono usare?", "Franco svizzero, euro, dollaro e sterlina: scegli nelle impostazioni."], ["Posso correggere una spesa?", "Sì. Tocca il cestino accanto alla spesa per toglierla, poi scrivila di nuovo."], ["Diventerà a pagamento?", "No. Il budget è gratuito, senza periodo di prova."]]
    }
  },
  {
    id: "relax", app: "?do=relax", img: "app:b_night.webp", shot: "relax",
    fr: {
      slug: "respiration-2-minutes", nav: "Te faire respirer deux minutes", title: "Exercice de respiration guidé de 2 minutes | Onyx Rix",
      desc: "Deux minutes pour souffler : le cercle grandit, tu inspires ; il rétrécit, tu expires. Un renard dans un bain chaud sous les étoiles t'accompagne.",
      h1: "Respire deux minutes", cta: "Commencer maintenant",
      lead: "Le cercle grandit, tu inspires. Il rétrécit, tu expires. Goupil le renard garde le rythme dans son bain chaud, sous les étoiles, pendant deux minutes.",
      steps: ["Installe-toi, les épaules basses, le téléphone devant toi.", "Touche « Commencer maintenant », puis toque trois fois.", "Inspire quatre secondes quand le cercle grandit, expire quatre secondes quand il rétrécit.", "Au bout de deux minutes, Onyx te prévient. Tu peux arrêter quand tu veux."],
      more: [["Quand le faire ?", "Avant de dormir, entre deux réunions, dans le train, avant un appel difficile. Le son de l'eau et du feu aide à oublier le reste ; mets un casque si tu en as un."], ["À garder en tête", "C'est un moment de détente, pas un soin. Si tu as la tête qui tourne, reprends ton souffle normal. Pour un problème de santé, parle à un professionnel."]],
      faq: [["Combien de respirations en deux minutes ?", "Quinze : quatre secondes pour inspirer, quatre secondes pour expirer."], ["Faut-il créer un compte ?", "Non. La page s'ouvre et l'exercice commence."], ["Est-ce que ça marche en avion ?", "Oui. Une fois l'application ouverte, elle marche sans réseau."]]
    },
    en: {
      slug: "two-minute-breathing", nav: "Help you breathe for two minutes", title: "Guided 2-minute breathing exercise, free | Onyx Rix",
      desc: "Two minutes to slow down: the circle grows, you breathe in; it shrinks, you breathe out. A fox in a hot bath under the stars keeps you company.",
      h1: "Breathe for two minutes", cta: "Start now",
      lead: "The circle grows, you breathe in. It shrinks, you breathe out. Goupil the fox keeps the rhythm from his hot bath under the stars, for two minutes.",
      steps: ["Get comfortable, shoulders down, phone in front of you.", "Tap “Start now”, then knock three times.", "Breathe in for four seconds as the circle grows, out for four seconds as it shrinks.", "After two minutes, Onyx lets you know. You can stop whenever you like."],
      more: [["When to do it", "Before sleep, between two meetings, on the train, before a difficult call. The sound of water and fire helps you forget the rest; use headphones if you have them."], ["Keep in mind", "This is a moment of rest, not a treatment. If you feel dizzy, go back to your normal breathing. For a health problem, talk to a professional."]],
      faq: [["How many breaths in two minutes?", "Fifteen: four seconds in, four seconds out."], ["Do I need an account?", "No. The page opens and the exercise starts."], ["Does it work on a plane?", "Yes. Once the app is open, it works offline."]]
    },
    de: {
      slug: "atemuebung-2-minuten", nav: "Zwei Minuten mit dir atmen", title: "Geführte Atemübung, 2 Minuten, gratis | Onyx Rix",
      desc: "Zwei Minuten zum Durchatmen: Der Kreis wächst, du atmest ein; er schrumpft, du atmest aus. Ein Fuchs im heissen Bad unter den Sternen begleitet dich.",
      h1: "Zwei Minuten durchatmen", cta: "Jetzt anfangen",
      lead: "Der Kreis wächst, du atmest ein. Er schrumpft, du atmest aus. Goupil der Fuchs hält in seinem heissen Bad unter den Sternen zwei Minuten lang den Takt.",
      steps: ["Setz dich bequem hin, Schultern locker, das Handy vor dir.", "Tippe auf «Jetzt anfangen» und klopfe dreimal.", "Atme vier Sekunden ein, wenn der Kreis wächst, und vier Sekunden aus, wenn er schrumpft.", "Nach zwei Minuten meldet sich Onyx. Du kannst jederzeit aufhören."],
      more: [["Wann passt es?", "Vor dem Einschlafen, zwischen zwei Sitzungen, im Zug, vor einem schwierigen Anruf. Das Geräusch von Wasser und Feuer hilft beim Abschalten; mit Kopfhörern noch besser."], ["Gut zu wissen", "Das ist ein Moment der Ruhe, keine Behandlung. Wird dir schwindlig, atme normal weiter. Bei gesundheitlichen Problemen frag eine Fachperson."]],
      faq: [["Wie viele Atemzüge sind das?", "Fünfzehn: vier Sekunden ein, vier Sekunden aus."], ["Brauche ich ein Konto?", "Nein. Die Seite öffnet sich und die Übung beginnt."], ["Geht das im Flugzeug?", "Ja. Einmal geöffnet, läuft die App ohne Netz."]]
    },
    it: {
      slug: "respirazione-2-minuti", nav: "Farti respirare due minuti", title: "Esercizio di respirazione guidato di 2 minuti | Onyx Rix",
      desc: "Due minuti per rallentare: il cerchio cresce, inspiri; si stringe, espiri. Una volpe in un bagno caldo sotto le stelle ti tiene compagnia. Gratis.",
      h1: "Respira due minuti", cta: "Iniziare adesso",
      lead: "Il cerchio cresce, inspiri. Si stringe, espiri. Goupil la volpe tiene il ritmo nel suo bagno caldo, sotto le stelle, per due minuti.",
      steps: ["Mettiti comodo, spalle basse, telefono davanti a te.", "Tocca «Iniziare adesso», poi bussa tre volte.", "Inspira quattro secondi quando il cerchio cresce, espira quattro secondi quando si stringe.", "Dopo due minuti Onyx ti avvisa. Puoi fermarti quando vuoi."],
      more: [["Quando farlo?", "Prima di dormire, tra due riunioni, in treno, prima di una chiamata difficile. Il suono dell'acqua e del fuoco aiuta a dimenticare il resto; usa le cuffie, se le hai."], ["Da tenere a mente", "È un momento di riposo, non una cura. Se ti gira la testa, torna al respiro normale. Per un problema di salute parla con un professionista."]],
      faq: [["Quanti respiri in due minuti?", "Quindici: quattro secondi per inspirare, quattro per espirare."], ["Serve un account?", "No. La pagina si apre e l'esercizio comincia."], ["Funziona in aereo?", "Sì. Una volta aperta, l'app funziona senza rete."]]
    }
  }
];
