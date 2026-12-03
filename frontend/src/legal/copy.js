const NAV = {
  de: [
    { to: "/impressum", label: "Impressum" },
    { to: "/disclaimer", label: "Nutzungsbedingungen" },
    { to: "/datenschutz", label: "Datenschutz" },
  ],
  en: [
    { to: "/impressum", label: "Imprint" },
    { to: "/disclaimer", label: "Terms and Conditions" },
    { to: "/datenschutz", label: "Privacy" },
  ],
  es: [
    { to: "/impressum", label: "Aviso legal" },
    { to: "/disclaimer", label: "Términos y condiciones" },
    { to: "/datenschutz", label: "Privacidad" },
  ],
  ru: [
    { to: "/impressum", label: "Выходные данные" },
    { to: "/disclaimer", label: "Условия использования" },
    { to: "/datenschutz", label: "Конфиденциальность" },
  ],
};

const PAGES = {
  de: {
    impressum: {
      title: "Impressum",
      sections: [
        {
          heading: "Anbieter",
          paragraphs: [
            "SoulMap ist ein Angebot von Andre Kubasch und Guillermo Rodini unter https://app.mithertz.online erreichbar.",
            "E-Mail: intouch@mithertz.online",
            "Adresse: Karlstr. 2, 12557 Berlin",
            "Telefon: +49 (0)155 62689541",
            "Internet: sutilviajero.space",
            "E-Mail: guillermo.rodini@sutilviajero.space"
          ],
        },
        {
          heading: "Inhalt",
          paragraphs: [
            "SoulMap zeigt nach einem kurzen Ritual Orte aus einem kuratierten Atlas und einen Reiseassistenten. Der Assistent ist eine künstliche Intelligenz. Der Hinweis dazu erscheint auf der Ergebnisseite, sobald sie geladen ist.",
            "Die Vorschläge sind unverbindlich. Sie sind keine Reise-, Rechts-, Gesundheits- oder Sicherheitsberatung.",
          ],
        },
        {
          heading: "Werbung",
          paragraphs: [
            "„Unterkunft suchen“ ist als Anzeige gekennzeichnet und führt zu Booking.com. Ein Vertrag entsteht nur mit dem jeweiligen Anbieter, nicht mit SoulMap.",
          ],
        },
      ],
    },
    disclaimer: {
      title: "Nutzungsbedingungen",
      paragraphs: [
        "SoulMap bietet ein Ritual und unverbindliche Ortsimpulse. Das ist keine Reise-, Rechts-, Gesundheits- oder Sicherheitsberatung.",
        "Antworten des Reiseassistenten erzeugt eine KI. Angaben zu Orten, Anreise, Unterkünften, Aktivitäten und Preisen können unvollständig, veraltet oder unzutreffend sein. Dafür wird keine Gewähr übernommen.",
        "„Unterkunft suchen“ ist eine gekennzeichnete Anzeige und führt zu Booking.com. Ein Vertrag entsteht ausschließlich mit dem jeweiligen Anbieter, nicht mit SoulMap.",
        "Die Nutzung erfolgt auf eigene Verantwortung. Reisehinweise, Einreisebestimmungen und die Verhältnisse vor Ort prüfst du selbst.",
        "IP-Adressen werden höchstens für eine sechsmonatige Geolokalisations-Statistik benötigt, um die Anwendung benutzerfreundlich auszubauen.",
      ],
    },
    privacy: {
      title: "Datenschutz",
      sections: [
        {
          heading: "Verantwortlicher",
          paragraphs: [
            "Verantwortlich für die Verarbeitung ist Andre Kubasch, E-Mail intouch@mithertz.online.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Was im Browser bleibt",
          paragraphs: [
            "Es gibt kein Nutzerkonto und kein Login. Ritual und Sprache liegen im sessionStorage dieses Browsers, unter den Schlüsseln soulmap.ritual und soulmap.language. Sie verlassen das Gerät erst, wenn eine Funktion sie ausdrücklich mitsendet, und entfallen, wenn der Tab geschlossen oder das Ritual neu begonnen wird.",
            "Ob das Intro schon gesehen wurde, merkt sich localStorage unter dem Schlüssel soulmap_splash_seen_v1.",
            "Die öffentliche Seite setzt keine Cookies.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Reiseassistent",
          paragraphs: [
            "Wenn du den Reiseassistenten nutzt, werden deine Nachricht und der dafür nötige Gesprächsverlauf über OpenRouter (USA) an OpenAI oder Anthropic übermittelt, um die Antwort zu erzeugen. Das ist ein Drittlandtransfer. Grundlage: [AVV/SCC-Grundlage eintragen].",
            "Dieselben Inhalte können zur technischen Überwachung an Langfuse übermittelt werden, aber nur wenn beide Langfuse-Schlüssel gesetzt sind. Ohne diese Schlüssel verlässt der Chat das System nicht dorthin. Sind die Schlüssel gesetzt, werden Nutzereingaben im Trace maskiert, solange das nicht abgeschaltet ist.",
            "Die letzte Nutzernachricht wird zusätzlich gekürzt auf 500 Zeichen in der eigenen Nutzungsstatistik gespeichert. Assistentenantworten und der übrige Verlauf werden dort nicht gespeichert. Zweck sind Missbrauchsschutz, das Token-Limit und der interne Monatsreport. Rechtsgrundlage ist Artikel 6 Absatz 1 Buchstabe f DSGVO (berechtigtes Interesse). Diese Speicherung endet 6 Monate nach dem Ereignis.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Nutzungsstatistik und Standort",
          paragraphs: [
            "IP-Adresse, der daraus lokal abgeleitete Ländercode und die primäre Sprache des Browsers, zum Beispiel de-DE, werden in der Nutzungsstatistik gespeichert. Die Länderermittlung nutzt GeoLite2-Daten von MaxMind auf dem eigenen Server. Die IP-Adresse wird dafür nicht an MaxMind gesendet. Auf der Ergebnisseite kann daraus ein ungefährer Standort für die Karte entstehen.",
            "Die volle IP-Adresse bleibt höchstens IP_RAW_RETENTION_DAYS Tage gespeichert, Voreinstellung 14 Tage, und dient der Missbrauchsabwehr, darunter dem Token-Deckel. Danach wird sie gekürzt: bei IPv4 fällt das letzte Oktett weg, bei IPv6 bleibt das Netz /48. Ländercode und Systemsprache bleiben unverändert. Gelöscht wird die Zeile 6 Monate nach dem Ereignis. Rechtsgrundlage ist Artikel 6 Absatz 1 Buchstabe f DSGVO (berechtigtes Interesse).",
            "Ein Ortsname kann zur Positionierung auf der Karte an den Geocoding-Dienst von Open-Meteo gesendet werden. Die IP-Adresse der Nutzerin oder des Nutzers wird dabei nicht mitgeschickt.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Feedback",
          paragraphs: [
            "Zu einer Assistentenantwort kannst du eine Bewertung und eine optionale Notiz hinterlassen. Gespeichert wird die Notiz, nicht der Gesprächsverlauf. E-Mail-Adressen und Telefonnummern werden vor dem Speichern durch „[entfernt]“ ersetzt. Die Notiz liegt in der Nutzungsstatistik und wird nach 6 Monaten gelöscht.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Kartenkacheln",
          paragraphs: [
            "Die Karte auf der Ergebnisseite und im Terrain-Dialog lädt Kacheln über den eigenen Server. Dein Browser verbindet sich dafür nicht direkt mit OpenStreetMap. Die Kacheln stammen von OpenStreetMap-Mitwirkenden. Der Hinweis „© OpenStreetMap contributors“ bleibt sichtbar.",
          ],
        },
        {
          heading: "Booking.com",
          paragraphs: [
            "Ein Klick auf „Unterkunft suchen“ ist eine Anzeige und leitet zu Booking.com weiter. Ab dort verarbeitet Booking.com die Anfrage nach eigenen Regeln.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Deine Rechte",
          paragraphs: [
            "Du kannst Auskunft, Berichtigung, Löschung und Einschränkung verlangen und der Verarbeitung auf Grundlage des berechtigten Interesses widersprechen. Dafür genügt eine E-Mail an intouch@mithertz.online. Außerdem besteht ein Beschwerderecht bei einer Datenschutzaufsichtsbehörde.",
            "Postalische Anschrift: [postalische Anschrift eintragen].",
          ],
        },
        {
          heading: "Kennzeichnung der KI",
          paragraphs: [
            "Auf der Ergebnisseite kannst du mit einer KI interagieren. Der Hinweis erscheint, nachdem die Seite geladen ist, und zusätzlich im Gespräch.",
          ],
        },
      ],
    },
  },
  en: {
    impressum: {
      title: "Imprint",
      sections: [
        {
          heading: "Provider",
          paragraphs: [
            "SoulMap is offered by Andre Kubasch and Guillermo Rodini and is available at https://app.mithertz.online.",
            "Email: intouch@mithertz.online",
            "Address: Karlstr. 2, 12557 Berlin",
            "Phone: +49 (0)155 62689541",
            "Email: guillermo.rodini@sutilviajero.space",
            "Internet: sutilviajero.space",
          ],
        },
        {
          heading: "Content",
          paragraphs: [
            "After a short ritual, SoulMap shows places from a curated atlas and a travel assistant. The assistant is an artificial intelligence. The notice appears on the results page once it has loaded.",
            "The suggestions are non-binding. They are not travel, legal, health or safety advice.",
          ],
        },
        {
          heading: "Advertising",
          paragraphs: [
            "“Find a stay” is labelled as an advertisement and leads to Booking.com. Any contract is formed only with that provider, not with SoulMap.",
          ],
        },
      ],
    },
    disclaimer: {
      title: "Terms and Conditions",
      paragraphs: [
        "SoulMap offers a ritual and non-binding place suggestions. It is not travel, legal, health or safety advice.",
        "Replies from the travel assistant are produced by an AI. Details about places, getting there, lodging, activities and prices may be incomplete, out of date or wrong. No warranty is given.",
        "“Find a stay” is a labelled advertisement and leads to Booking.com. Any contract is formed only with that provider, not with SoulMap.",
        "You use the service at your own responsibility. Check travel advice, entry rules and local conditions yourself.",
        "IP addresses are needed for at most a six-month geolocation statistic, so the application can be developed in a more user-friendly way.",
      ],
    },
    privacy: {
      title: "Privacy",
      sections: [
        {
          heading: "Controller",
          paragraphs: ["The controller is Andre Kubasch, email intouch@mithertz.online."],
        },
        // TODO: juristisch prüfen
        {
          heading: "What stays in the browser",
          paragraphs: [
            "There is no user account and no login. The ritual and the language stay in this browser’s session storage, under the keys soulmap.ritual and soulmap.language. They leave the device only when a function explicitly sends them, and they disappear when the tab is closed or the ritual is started again.",
            "Whether the intro has already been seen is remembered in localStorage under the key soulmap_splash_seen_v1.",
            "The public site does not set cookies.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Travel assistant",
          paragraphs: [
            "When you use the travel assistant, your message and the conversation needed for the reply are sent via OpenRouter (United States) to OpenAI or Anthropic in order to produce the answer. This is a transfer to a third country. Basis: [AVV/SCC-Grundlage eintragen].",
            "The same content can be sent to Langfuse for technical monitoring, but only when both Langfuse keys are set. Without those keys the chat does not leave the system for Langfuse. When the keys are set, user input is masked in the trace unless that is switched off.",
            "The latest user message is also stored, shortened to 500 characters, in SoulMap’s own usage statistics. Assistant replies and the rest of the thread are not stored there. The purpose is abuse prevention, the token limit and the internal monthly report. The legal basis is Article 6(1)(f) GDPR (legitimate interest). This storage ends 6 months after the event.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Usage statistics and location",
          paragraphs: [
            "The IP address, the country code derived from it locally, and the primary language of the browser, for example de-DE, are stored in the usage statistics. Country lookup uses MaxMind GeoLite2 data on SoulMap’s own server. The IP address is not sent to MaxMind for this. On the results page an approximate location for the map can be derived from it.",
            "The full IP address is kept for at most IP_RAW_RETENTION_DAYS days, 14 days by default, for abuse prevention, including the token cap. After that it is shortened: for IPv4 the last octet is removed, for IPv6 the /48 network remains. Country code and system language stay unchanged. The row is deleted 6 months after the event. The legal basis is Article 6(1)(f) GDPR (legitimate interest).",
            "A place name can be sent to the Open-Meteo geocoding service in order to position it on the map. The visitor’s IP address is not included.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Feedback",
          paragraphs: [
            "You can leave a rating and an optional note on an assistant reply. The note is stored, not the conversation. Email addresses and phone numbers are replaced with “[entfernt]” before storage. The note sits in the usage statistics and is deleted after 6 months.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Map tiles",
          paragraphs: [
            "The map on the results page and in the terrain dialog loads tiles through SoulMap’s own server. Your browser does not connect directly to OpenStreetMap for this. The tiles come from OpenStreetMap contributors. The notice “© OpenStreetMap contributors” stays visible.",
          ],
        },
        {
          heading: "Booking.com",
          paragraphs: [
            "A click on “Find a stay” is an advertisement and continues to Booking.com. From there, Booking.com processes the request under its own rules.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Your rights",
          paragraphs: [
            "You can request access, rectification, erasure and restriction, and you can object to processing based on legitimate interest. An email to intouch@mithertz.online is enough. You also have the right to lodge a complaint with a data protection authority.",
            "Postal address: [postalische Anschrift eintragen].",
          ],
        },
        {
          heading: "AI labelling",
          paragraphs: [
            "On the results page you can interact with an AI. The notice appears after the page has loaded, and again in the conversation.",
          ],
        },
      ],
    },
  },
  es: {
    impressum: {
      title: "Aviso legal",
      sections: [
        {
          heading: "Prestador",
          paragraphs: [
            "SoulMap es una oferta de Andre Kubasch y Guillermo Rodini y está disponible en https://app.mithertz.online.",
            "Correo: intouch@mithertz.online",
            "Correo: guillermo.rodini@sutilviajero.space",
            "Dirección: Karlstr. 2, 12557 Berlin",
            "Teléfono: +49 (0)155 62689541",
            "Internet: sutilviajero.space",
          ],
        },
        {
          heading: "Contenido",
          paragraphs: [
            "Tras un ritual breve, SoulMap muestra lugares de un atlas seleccionado y un asistente de viaje. El asistente es una inteligencia artificial. El aviso aparece en la página de resultados en cuanto ha cargado.",
            "Las sugerencias no son vinculantes. No son asesoramiento de viaje, jurídico, sanitario ni de seguridad.",
          ],
        },
        {
          heading: "Publicidad",
          paragraphs: [
            "«Buscar alojamiento» está identificado como anuncio y lleva a Booking.com. El contrato se celebra solo con el proveedor, no con SoulMap.",
          ],
        },
      ],
    },
    disclaimer: {
      title: "Términos y condiciones",
      paragraphs: [
        "SoulMap ofrece un ritual y sugerencias de lugares sin compromiso. No es asesoramiento de viaje, jurídico, sanitario ni de seguridad.",
        "Las respuestas del asistente de viaje las genera una IA. Los datos sobre lugares, cómo llegar, alojamiento, actividades y precios pueden estar incompletos, desactualizados o ser incorrectos. No hay garantía.",
        "«Buscar alojamiento» es un anuncio identificado y lleva a Booking.com. El contrato se celebra solo con el proveedor, no con SoulMap.",
        "El uso es bajo tu propia responsabilidad. Comprueba los avisos de viaje, los requisitos de entrada y las condiciones locales.",
        "Las direcciones IP se necesitan como máximo durante seis meses para una estadística de geolocalización, con el fin de ampliar la aplicación de forma más fácil de usar.",
      ],
    },
    privacy: {
      title: "Privacidad",
      sections: [
        {
          heading: "Responsable",
          paragraphs: ["El responsable del tratamiento es Andre Kubasch, correo intouch@mithertz.online. Guillermo Rodini, correo guillermo.rodini@sutilviajero.space.",
            "Dirección: Karlstr. 2, 12557 Berlin",
            "Teléfono: +49 (0)155 62689541",
            "Email: guillermo.rodini@sutilviajero.space",
            "Internet: sutilviajero.space",
          ],
        },
        {
          heading: "Asistente de viaje",
          paragraphs: [
            "Si usas el asistente de viaje, tu mensaje y la conversación necesaria para la respuesta se envían a través de OpenRouter (EE. UU.) a OpenAI o Anthropic para generarla. Es una transferencia a un tercer país. Base: [AVV/SCC-Grundlage eintragen].",
            "Los mismos contenidos pueden enviarse a Langfuse para la supervisión técnica, pero solo si están configuradas las dos claves de Langfuse. Sin esas claves el chat no sale del sistema hacia Langfuse. Con las claves, las entradas de la persona usuaria se enmascaran en el rastro, salvo que eso esté desactivado.",
            "Además se guarda el último mensaje de la persona usuaria, abreviado a 500 caracteres, en la estadística de uso propia. Las respuestas del asistente y el resto del hilo no se guardan allí. La finalidad es prevenir abusos, aplicar el límite de tokens y elaborar el informe mensual interno. La base jurídica es el artículo 6, apartado 1, letra f, del RGPD (interés legítimo). Este almacenamiento termina 6 meses después del evento.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Estadística de uso y ubicación",
          paragraphs: [
            "La dirección IP, el código de país derivado localmente y el idioma principal del navegador, por ejemplo de-DE, se guardan en la estadística de uso. El país se obtiene con datos GeoLite2 de MaxMind en el propio servidor. La dirección IP no se envía a MaxMind para ello. En la página de resultados puede calcularse una ubicación aproximada para el mapa.",
            "La IP completa se conserva como máximo IP_RAW_RETENTION_DAYS días, 14 días por defecto, para prevenir abusos, incluido el límite de tokens. Después se acorta: en IPv4 se quita el último octeto y en IPv6 queda la red /48. El código de país y el idioma del sistema no cambian. La fila se borra 6 meses después del evento. La base jurídica es el artículo 6, apartado 1, letra f, del RGPD (interés legítimo).",
            "Un nombre de lugar puede enviarse al servicio de geocodificación de Open-Meteo para situarlo en el mapa. La dirección IP de la persona visitante no se incluye.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Comentarios",
          paragraphs: [
            "Puedes dejar una valoración y una nota opcional sobre una respuesta del asistente. Se guarda la nota, no la conversación. Las direcciones de correo y los números de teléfono se sustituyen por «[entfernt]» antes de guardar. La nota está en la estadística de uso y se elimina a los 6 meses.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Teselas del mapa",
          paragraphs: [
            "El mapa de la página de resultados y del diálogo del terreno carga las teselas a través del propio servidor. Tu navegador no se conecta directamente a OpenStreetMap para ello. Las teselas proceden de quienes contribuyen a OpenStreetMap. El aviso «© OpenStreetMap contributors» permanece visible.",
          ],
        },
        {
          heading: "Booking.com",
          paragraphs: [
            "Un clic en «Buscar alojamiento» es un anuncio y continúa en Booking.com. A partir de ahí, Booking.com trata la solicitud según sus propias reglas.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Tus derechos",
          paragraphs: [
            "Puedes solicitar acceso, rectificación, supresión y limitación, y oponerte al tratamiento basado en el interés legítimo. Basta un correo a intouch@mithertz.online. También tienes derecho a reclamar ante una autoridad de protección de datos.",
            "Dirección postal: [postalische Anschrift eintragen].",
          ],
        },
        {
          heading: "Identificación de la IA",
          paragraphs: [
            "En la página de resultados puedes interactuar con una IA. El aviso aparece cuando la página ha cargado y, además, en la conversación.",
          ],
        },
      ],
    },
  },
  ru: {
    impressum: {
      title: "Выходные данные",
      sections: [
        {
          heading: "Поставщик",
          paragraphs: [
            "SoulMap — предложение Andre Kubasch и Guillermo Rodini, доступное по адресу https://app.mithertz.online.",
            "Эл. почта: intouch@mithertz.online",
            "Адрес: Karlstr. 2, 12557 Berlin",
            "Телефон: +49 (0)155 62689541",
            "Сайт: sutilviajero.space",
            "Эл. почта: guillermo.rodini@sutilviajero.space",
          ],
        },
        {
          heading: "Содержание",
          paragraphs: [
            "После короткого ритуала SoulMap показывает места из собранного атласа и помощника в пути. Помощник — искусственный интеллект. Указание об этом появляется на странице результатов, как только она загрузилась.",
            "Предложения ни к чему не обязывают. Они не являются консультацией по путешествиям, праву, здоровью или безопасности.",
          ],
        },
        {
          heading: "Реклама",
          paragraphs: [
            "«Найти жильё» обозначено как реклама и ведёт на Booking.com. Договор заключается только с соответствующим поставщиком, а не с SoulMap.",
          ],
        },
      ],
    },
    disclaimer: {
      title: "Условия использования",
      paragraphs: [
        "SoulMap предлагает ритуал и необязательные подсказки мест. Это не туристическая, юридическая, медицинская или иная консультация по безопасности.",
        "Ответы ассистента путешествий создаёт ИИ. Сведения о местах, дороге, жилье, занятиях и ценах могут быть неполными, устаревшими или неверными. Гарантия не даётся.",
        "«Найти жильё» — помеченная реклама и ведёт на Booking.com. Договор заключается только с соответствующим поставщиком, не с SoulMap.",
        "Ты пользуешься сервисом на свою ответственность. Рекомендации для поездки, правила въезда и местные условия проверяй сам.",
        "IP-адреса нужны не дольше шести месяцев для статистики геолокации, чтобы развивать приложение так, чтобы им было удобнее пользоваться.",
      ],
    },
    privacy: {
      title: "Конфиденциальность",
      sections: [
        {
          heading: "Ответственный",
          paragraphs: ["Ответственный за обработку — Andre Kubasch, эл. почта intouch@mithertz.online."],
        },
        // TODO: juristisch prüfen
        {
          heading: "Что остаётся в браузере",
          paragraphs: [
            "Учётной записи и входа нет. Ритуал и язык лежат в sessionStorage этого браузера, в ключах soulmap.ritual и soulmap.language. Они покидают устройство только тогда, когда функция явно их отправляет, и исчезают, когда вкладка закрыта или ритуал начат заново.",
            "Видел ли посетитель вступление, запоминает localStorage в ключе soulmap_splash_seen_v1.",
            "Публичный сайт не ставит cookie.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Помощник в пути",
          paragraphs: [
            "Если ты пользуешься помощником, твоё сообщение и переписка, нужная для ответа, передаются через OpenRouter (США) в OpenAI или Anthropic, чтобы создать ответ. Это передача в третью страну. Основание: [AVV/SCC-Grundlage eintragen].",
            "Те же данные могут передаваться в Langfuse для технического наблюдения, но только если заданы оба ключа Langfuse. Без этих ключей чат туда не уходит. Если ключи заданы, ввод пользователя в трейсе маскируется, пока это не отключено.",
            "Последнее сообщение пользователя дополнительно хранится в собственной статистике использования, сокращённое до 500 знаков. Ответы помощника и остальной ход разговора там не сохраняются. Цель — защита от злоупотреблений, лимит токенов и внутренний месячный отчёт. Правовое основание — статья 6 абзац 1 буква f GDPR (законный интерес). Это хранение заканчивается через 6 месяцев после события.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Статистика и местоположение",
          paragraphs: [
            "IP-адрес, полученный из него локально код страны и основной язык браузера, например de-DE, сохраняются в статистике использования. Страна определяется по данным GeoLite2 от MaxMind на собственном сервере. IP-адрес для этого в MaxMind не отправляется. На странице результатов из этого может получиться приблизительное место для карты.",
            "Полный IP-адрес хранится не дольше IP_RAW_RETENTION_DAYS дней, по умолчанию 14, для защиты от злоупотреблений, в том числе для потолка токенов. Затем он сокращается: у IPv4 убирается последний октет, у IPv6 остаётся сеть /48. Код страны и язык системы не меняются. Строка удаляется через 6 месяцев после события. Правовое основание — статья 6 абзац 1 буква f GDPR (законный интерес).",
            "Название места может отправляться в геокодер Open-Meteo, чтобы поставить точку на карте. IP-адрес посетителя при этом не передаётся.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Отзыв",
          paragraphs: [
            "К ответу помощника можно оставить оценку и необязательную заметку. Сохраняется заметка, не ход разговора. Адреса почты и номера телефонов перед сохранением заменяются на «[entfernt]». Заметка лежит в статистике использования и удаляется через 6 месяцев.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Тайлы карты",
          paragraphs: [
            "Карта на странице результатов и в диалоге местности загружает тайлы через собственный сервер. Браузер для этого не соединяется с OpenStreetMap напрямую. Тайлы принадлежат участникам OpenStreetMap. Пометка «© OpenStreetMap contributors» остаётся видимой.",
          ],
        },
        {
          heading: "Booking.com",
          paragraphs: [
            "Нажатие «Найти жильё» — это реклама и переход на Booking.com. Дальше запрос обрабатывает Booking.com по своим правилам.",
          ],
        },
        // TODO: juristisch prüfen
        {
          heading: "Твои права",
          paragraphs: [
            "Ты можешь запросить доступ, исправление, удаление и ограничение обработки и возразить против обработки на основании законного интереса. Достаточно письма на intouch@mithertz.online. Также можно подать жалобу в надзорный орган по защите данных.",
            "Почтовый адрес: [postalische Anschrift eintragen].",
          ],
        },
        {
          heading: "Обозначение ИИ",
          paragraphs: [
            "На странице результатов ты можешь взаимодействовать с ИИ. Указание появляется после загрузки страницы и дополнительно в разговоре.",
          ],
        },
      ],
    },
  },
};

export function legalNav(language) {
  return NAV[language] || NAV.de;
}

export function legalCopy(language) {
  return PAGES[language] || PAGES.de;
}

export function pageBlocks(page) {
  if (page.sections) {
    return page.sections;
  }
  return [{ paragraphs: page.paragraphs }];
}

export function pageText(page) {
  return pageBlocks(page)
    .flatMap((section) => section.paragraphs)
    .join(" ");
}
