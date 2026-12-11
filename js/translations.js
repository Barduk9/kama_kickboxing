(function () {
  "use strict";

  const translations = {
    en: {
      meta: {
        title: "Kama Kickboxing Nijmegen | Fight Culture",
        description:
          "Train kickboxing in Nijmegen with Kama Kickboxing. Build strength, develop discipline and improve your technique. Discipline over everything.",
        ogTitle: "Kama Kickboxing Nijmegen | Fight Culture",
        ogDescription:
          "Train kickboxing in Nijmegen with Kama Kickboxing. Build strength, develop discipline and improve your technique.",
        twitterTitle: "Kama Kickboxing Nijmegen | Fight Culture",
        twitterDescription:
          "Train kickboxing in Nijmegen with Kama Kickboxing. Build strength, develop discipline and improve your technique.",
        ogLocale: "en_GB",
        ogImageAlt: "Kama Kickboxing logo",
        twitterImageAlt: "Kama Kickboxing logo",
        jsonLdWebsite:
          "Focused kickboxing training built around technique, fitness and discipline.",
        jsonLdClub:
          "A kickboxing club focused on developing technique, fitness and discipline through training.",
      },
      header: {
        home: "Home",
        club: "Club",
        coach: "Coach",
        schedule: "Schedule",
        contact: "Contact",
        join: "Join the Club",
        language: "Language",
        openMenu: "Open menu",
        closeMenu: "Close menu",
      },
      hero: {
        fight: "FIGHT",
        culture: "CULTURE<span>.</span>",
        tagline: "Discipline over everything.",
        description: "Build strength. Develop discipline. Become better.",
        location: "<span>KAMA</span> Kickboxing — Nijmegen, <span>NL</span>",
        start: "Start Training",
        discover: "Discover The Club",
      },
      marquee: {
        precision: "Precision",
        fightCulture: "Fight Culture",
        technique: "Technique",
        kickboxing: "Kickboxing",
        kamaNijmegen: "Kama Nijmegen",
        nijmegen: "Nijmegen",
        respect: "Respect",
        discipline: "Discipline",
        values: "Kama Kickboxing values",
      },
      club: {
        eyebrow: "THE CLUB",
        moreThan: "More than",
        justSport: "just a sport<span>.</span>",
        imageAlt: "Kickboxer training in a gym",
        description:
          "<span>K</span>ickboxing is not just about fighting. It is about discipline, confidence, respect and becoming stronger every single day.",
        discipline: "Discipline",
        disciplineDescription: "Show up. Put in the rounds. Repeat.",
        respect: "Respect",
        respectDescription: "For your coach, your partner and yourself.",
        confidence: "Confidence",
        confidenceDescription: "Earned on the mat, carried everywhere.",
        growth: "Growth",
        growthDescription: "Better than yesterday — every session.",
      },
      training: {
        eyebrow: "TRAINING",
        findYour: "Find your",
        strength: "strength<span>.</span>",
        description:
          "Three ways in. One standard: show up, work hard and respect the people you train with.",
        allLevels: "All levels",
        kickboxingTitle: "Kickboxing",
        kickboxingImageAlt: "Two kickboxers in a ring",
        kickboxingDescription:
          "Build your technique through focused rounds that develop combinations, footwork, defence and conditioning.",
        kickboxingFocus: "Kickboxing training focus",
        technique: "Technique",
        combinations: "Combinations",
        footwork: "Footwork",
        conditioning: "Conditioning",
        beginnersCategory: "Start here",
        beginnersTitle: "Beginners",
        beginnersImageAlt: "Athlete training in a kickboxing gym",
        beginnersDescription:
          "Learn stance, guard and basic strikes step by step, with coaching that meets you at your level.",
        beginnerFundamentals: "Beginner fundamentals",
        stance: "Stance",
        balance: "Balance",
        fundamentals: "Fundamentals",
        confidence: "Confidence",
        youthCategory: "Young athletes",
        youthTitle: "Youth training",
        youthImageAlt: "Athlete practicing kickboxing in a gym",
        youthDescription:
          "A supportive introduction to kickboxing that helps young athletes build coordination, focus, confidence and respect.",
        skillsDeveloped: "Skills developed",
        coordination: "Coordination",
        focus: "Focus",
        respect: "Respect",
      },
      coach: {
        eyebrow: "THE COACH",
        title: "Coach",
        name: "Igor Alexandrovich<span>.</span>",
        imageAlt: "Kickboxer training in a gym",
        headCoach: "Head Coach — <span>KAMA</span> Kickboxing",
        background: "Background",
        backgroundDescription:
          "Doing kickboxing since I was 4, various competitions and tournaments",
        achievements: "Achievements",
        achievementsDescription:
          "Champion of Ukraine, silver medalist of Europe, and bronze medalist of the world",
        philosophy: "Coaching philosophy",
        philosophyDescription:
          "I believe in discipline, hard work, and consistency. My goal is to help every athlete become stronger, more confident, and better with every training session. I don't just train fighters — I build character.",
        quote: '"Hard work beats talent when talent doesn\'t work hard."',
      },
      philosophy: {
        eyebrow: "THE PHILOSOPHY",
        strength: "Strength",
        isBuilt: "Is built<span>.</span>",
        discipline: "Discipline",
        isEarned: "Is earned<span>.</span>",
        quote: "Every round you finish is a promise kept to yourself.",
        values: "Our values",
        valueDiscipline: "Discipline",
        valueStrength: "Strength",
        valuePrecision: "Precision",
        valueRespect: "Respect",
        valueDetermination: "Determination",
      },
      schedule: {
        eyebrow: "THE SCHEDULE",
        showUp: "Show up",
        everySaturday: "Every <span>Saturday.</span>",
        scheduleLabel: "Saturday training schedule",
        kidsTraining: "Kids training",
        children: "Children",
        kickboxingTraining: "Kickboxing training",
        teensAdults: "Teens & Adults",
        womensTraining: "Women's training",
        womenGirls: "Women & Girls",
      },
      join: {
        eyebrow: "Join KAMA KICKBOXING",
        nextRound: "Your next round",
        startsHere: "starts here<span>.</span>",
        location: "Take the first step. Join KAMA Kickboxing.",
        getInTouch: "Get in Touch",
      },
      contact: {
        eyebrow: "Contact",
        questions: "Questions before your first session?",
        getInTouch: "Get in touch<span>.</span>",
        telegramAria: "Message us on Telegram",
        telegramWrite: "Click here to write",
        whatsappAria: "Message us on WhatsApp",
        whatsappWrite: "Click here to write",
        instagramAria: "Open Instagram",
        instagramFollow: "Follow the club",
        visit: "Visit",
        openMaps: "Open in Maps ↗",
        mapTitle: "The Boxing Arena on Google Maps",
        mapAria: "Open The Boxing Arena location in Google Maps",
        openMap: "Open map ↗",
        follow: "Follow",
        footerNav: "Footer navigation",
        navigate: "Navigate",
        home: "Home",
        club: "The Club",
        training: "Training",
        coach: "The Coach",
        schedule: "Schedule",
        backHome: "Back to Home",
      },
    },
    uk: {
      meta: {
        title: "Kama Kickboxing Неймеген | Борцівська культура",
        description:
          "Тренуйся з кікбоксингу в Неймегені разом із Kama Kickboxing. Розвивай силу, дисципліну та техніку. Дисципліна — понад усе.",
        ogTitle: "Kama Kickboxing Неймеген | Борцівська культура",
        ogDescription:
          "Тренуйся з кікбоксингу в Неймегені разом із Kama Kickboxing. Розвивай силу, дисципліну та техніку.",
        twitterTitle: "Kama Kickboxing Неймеген | Борцівська культура",
        twitterDescription:
          "Тренуйся з кікбоксингу в Неймегені разом із Kama Kickboxing. Розвивай силу, дисципліну та техніку.",
        ogLocale: "uk_UA",
        ogImageAlt: "Логотип Kama Kickboxing",
        twitterImageAlt: "Логотип Kama Kickboxing",
        jsonLdWebsite:
          "Зосереджене тренування з кікбоксингу, що розвиває техніку, фізичну підготовку та дисципліну.",
        jsonLdClub:
          "Клуб кікбоксингу, який допомагає розвивати техніку, фізичну підготовку та дисципліну через тренування.",
      },
      header: {
        home: "Головна",
        club: "Клуб",
        coach: "Тренер",
        schedule: "Розклад",
        contact: "Контакти",
        join: "Приєднатися",
        language: "Мова",
        openMenu: "Відкрити меню",
        closeMenu: "Закрити меню",
      },
      hero: {
        fight: "FIGHT",
        culture: "CULTURE<span>.</span>",
        tagline: "Дисципліна — понад усе.",
        description: "Розвивай силу. Формуй дисципліну. Ставай краще.",
        location: "<span>KAMA</span> Kickboxing — Неймеген, <span>NL</span>",
        start: "Почати тренування",
        discover: "Дізнатися про клуб",
      },
      marquee: {
        precision: "Точність",
        fightCulture: "Борцівська культура",
        technique: "Техніка",
        kickboxing: "Кікбоксинг",
        kamaNijmegen: "Kama Неймеген",
        nijmegen: "Неймеген",
        respect: "Повага",
        discipline: "Дисципліна",
        values: "Цінності Kama Kickboxing",
      },
      club: {
        eyebrow: "КЛУБ",
        moreThan: "Більше, ніж",
        justSport: "просто спорт<span>.</span>",
        imageAlt: "Кікбоксер тренується в залі",
        description:
          "<span>К</span>ікбоксинг — це не лише про бій. Це дисципліна, впевненість, повага та бажання щодня ставати сильніше.",
        discipline: "Дисципліна",
        disciplineDescription: "Приходь. Відпрацюй раунди. Повторюй.",
        respect: "Повага",
        respectDescription: "Повага до тренера, партнера та себе.",
        confidence: "Впевненість",
        confidenceDescription:
          "Впевненість, здобута на рингу, йде з тобою всюди.",
        growth: "Розвиток",
        growthDescription: "Краще, ніж учора, — на кожному тренуванні.",
      },
      training: {
        eyebrow: "ТРЕНУВАННЯ",
        findYour: "Знайди свою",
        strength: "силу<span>.</span>",
        description:
          "Три способи почати. Один стандарт: приходь, важко працюй і поважай тих, з ким тренуєшся.",
        allLevels: "Усі рівні",
        kickboxingTitle: "Кікбоксинг",
        kickboxingImageAlt: "Два кікбоксери в рингу",
        kickboxingDescription:
          "Розвивай техніку у зосереджених раундах, що удосконалюють комбінації, роботу ніг, захист і фізичну підготовку.",
        kickboxingFocus: "Основні напрямки тренування з кікбоксингу",
        technique: "Техніка",
        combinations: "Комбінації",
        footwork: "Робота ніг",
        conditioning: "Фізична підготовка",
        beginnersCategory: "Почни тут",
        beginnersTitle: "Початківці",
        beginnersImageAlt: "Спортсмен тренується в залі кікбоксингу",
        beginnersDescription:
          "Навчися стійки, захисту та базових ударів крок за кроком разом із тренером, який враховує твій рівень.",
        beginnerFundamentals: "Основи для початківців",
        stance: "Стійка",
        balance: "Рівновага",
        fundamentals: "Основи",
        confidence: "Впевненість",
        youthCategory: "Юні спортсмени",
        youthTitle: "Тренування для юнаків",
        youthImageAlt: "Спортсмен практикує кікбоксинг у залі",
        youthDescription:
          "Підтримуючий старт у кікбоксингу допомагає юним спортсменам розвивати координацію, концентрацію, впевненість і повагу.",
        skillsDeveloped: "Набуті навички",
        coordination: "Координація",
        focus: "Концентрація",
        respect: "Повага",
      },
      coach: {
        eyebrow: "ТРЕНЕР",
        title: "Тренер",
        name: "Ігор Олександрович<span>.</span>",
        imageAlt: "Кікбоксер тренується в залі",
        headCoach: "Головний тренер — <span>KAMA</span> Kickboxing",
        background: "Досвід",
        backgroundDescription:
          "Займаюся кікбоксингом із 4 років. Брав участь у різних змаганнях і турнірах.",
        achievements: "Досягнення",
        achievementsDescription:
          "Чемпіон України, срібний призер Європи та бронзовий призер світу",
        philosophy: "Тренерська філософія",
        philosophyDescription:
          "Я вірю в дисципліну, наполегливу працю та послідовність. Моя мета — допомогти кожному спортсмену стати сильніше, впевненіше та краще на кожному тренуванні. Я треную не лише бійців — я формую характер.",
        quote: "«Наполеглива праця перемагає талант, коли талант не працює».",
      },
      philosophy: {
        eyebrow: "ФІЛОСОФІЯ",
        strength: "Сила",
        isBuilt: "будується<span>.</span>",
        discipline: "Дисципліна",
        isEarned: "здобувається<span>.</span>",
        quote:
          "Кожен завершений раунд — це обіцянка, яку ти дотримав перед собою.",
        values: "Наші цінності",
        valueDiscipline: "Дисципліна",
        valueStrength: "Сила",
        valuePrecision: "Точність",
        valueRespect: "Повага",
        valueDetermination: "Рішучість",
      },
      schedule: {
        eyebrow: "РОЗКЛАД",
        showUp: "Приходь",
        everySaturday: "Щосуботи<span>.</span>",
        scheduleLabel: "Розклад тренувань у суботу",
        kidsTraining: "Тренування для дітей",
        children: "Діти",
        kickboxingTraining: "Тренування з кікбоксингу",
        teensAdults: "Підлітки та дорослі",
        womensTraining: "Жіночі тренування",
        womenGirls: "Жінки та дівчата",
      },
      join: {
        eyebrow: "ПРИЄДНУЙСЯ ДО KAMA KICKBOXING",
        nextRound: "Твій наступний раунд",
        startsHere: "починається тут<span>.</span>",
        location: "Зроби перший крок. Приєднуйся до KAMA Kickboxing.",
        getInTouch: "Зв'язатися",
      },
      contact: {
        eyebrow: "Контакти",
        questions: "Є запитання перед першим тренуванням?",
        getInTouch: "Зв'яжіться з нами<span>.</span>",
        telegramAria: "Написати нам у Telegram",
        telegramWrite: "Натисніть, щоб написати",
        whatsappAria: "Написати нам у WhatsApp",
        whatsappWrite: "Натисніть, щоб написати",
        instagramAria: "Відкрити Instagram",
        instagramFollow: "Слідкуйте за клубом",
        visit: "Відвідайте",
        openMaps: "Відкрити в Картах ↗",
        mapTitle: "The Boxing Arena у Google Картах",
        mapAria: "Відкрити розташування The Boxing Arena у Google Картах",
        openMap: "Відкрити карту ↗",
        follow: "Слідкуйте",
        footerNav: "Навігація у підвалі",
        navigate: "Навігація",
        home: "Головна",
        club: "Клуб",
        training: "Тренування",
        coach: "Тренер",
        schedule: "Розклад",
        backHome: "Повернутися на головну",
      },
    },
    nl: {
      meta: {
        title: "Kama Kickboxing Nijmegen | Vechtcultuur",
        description:
          "Train kickboksen in Nijmegen bij Kama Kickboxing. Bouw kracht op, ontwikkel discipline en verbeter je techniek. Discipline boven alles.",
        ogTitle: "Kama Kickboxing Nijmegen | Vechtcultuur",
        ogDescription:
          "Train kickboksen in Nijmegen bij Kama Kickboxing. Bouw kracht op, ontwikkel discipline en verbeter je techniek.",
        twitterTitle: "Kama Kickboxing Nijmegen | Vechtcultuur",
        twitterDescription:
          "Train kickboksen in Nijmegen bij Kama Kickboxing. Bouw kracht op, ontwikkel discipline en verbeter je techniek.",
        ogLocale: "nl_NL",
        ogImageAlt: "Logo van Kama Kickboxing",
        twitterImageAlt: "Logo van Kama Kickboxing",
        jsonLdWebsite:
          "Gerichte kickbokstraining rond techniek, conditie en discipline.",
        jsonLdClub:
          "Een kickboksclub die techniek, conditie en discipline ontwikkelt door middel van training.",
      },
      header: {
        home: "Home",
        club: "Club",
        coach: "Trainer",
        schedule: "Schema",
        contact: "Contact",
        join: "Word lid van de club",
        language: "Taal",
        openMenu: "Menu openen",
        closeMenu: "Menu sluiten",
      },
      hero: {
        fight: "FIGHT",
        culture: "CULTURE<span>.</span>",
        tagline: "Discipline boven alles.",
        description: "Bouw kracht op. Ontwikkel discipline. Word beter.",
        location: "<span>KAMA</span> Kickboxing — Nijmegen, <span>NL</span>",
        start: "Begin met trainen",
        discover: "Ontdek de club",
      },
      marquee: {
        precision: "Precisie",
        fightCulture: "Vechtcultuur",
        technique: "Techniek",
        kickboxing: "Kickboksen",
        kamaNijmegen: "Kama Nijmegen",
        nijmegen: "Nijmegen",
        respect: "Respect",
        discipline: "Discipline",
        values: "Waarden van Kama Kickboxing",
      },
      club: {
        eyebrow: "DE CLUB",
        moreThan: "Meer dan",
        justSport: "alleen een sport<span>.</span>",
        imageAlt: "Kickbokser traint in een zaal",
        description:
          "<span>K</span>ickboksen gaat niet alleen over vechten. Het gaat over discipline, zelfvertrouwen, respect en elke dag sterker worden.",
        discipline: "Discipline",
        disciplineDescription: "Kom opdagen. Maak je rondes. Herhaal.",
        respect: "Respect",
        respectDescription: "Respect voor je trainer, je partner en jezelf.",
        confidence: "Zelfvertrouwen",
        confidenceDescription:
          "Verdiend op de mat, overal meegenomen.",
        growth: "Groei",
        growthDescription: "Beter dan gisteren — elke training.",
      },
      training: {
        eyebrow: "TRAINING",
        findYour: "Vind jouw",
        strength: "kracht<span>.</span>",
        description:
          "Drie manieren om te beginnen. Eén standaard: kom opdagen, werk hard en respecteer de mensen waarmee je traint.",
        allLevels: "Alle niveaus",
        kickboxingTitle: "Kickboksen",
        kickboxingImageAlt: "Twee kickboksers in een ring",
        kickboxingDescription:
          "Ontwikkel je techniek in gerichte rondes waarin combinaties, voetwerk, verdediging en conditie worden verbeterd.",
        kickboxingFocus: "Focus van kickbokstraining",
        technique: "Techniek",
        combinations: "Combinaties",
        footwork: "Voetwerk",
        conditioning: "Conditie",
        beginnersCategory: "Begin hier",
        beginnersTitle: "Beginners",
        beginnersImageAlt: "Sporter traint in een kickbokszaal",
        beginnersDescription:
          "Leer stap voor stap houding, dekking en basisstoten, met coaching die bij jouw niveau past.",
        beginnerFundamentals: "Basis voor beginners",
        stance: "Houding",
        balance: "Balans",
        fundamentals: "Basisvaardigheden",
        confidence: "Zelfvertrouwen",
        youthCategory: "Jonge sporters",
        youthTitle: "Jeugdtraining",
        youthImageAlt: "Sporter oefent kickboksen in een zaal",
        youthDescription:
          "Een steunend begin in kickboksen helpt jonge sporters hun coördinatie, concentratie, zelfvertrouwen en respect te ontwikkelen.",
        skillsDeveloped: "Ontwikkelde vaardigheden",
        coordination: "Coördinatie",
        focus: "Concentratie",
        respect: "Respect",
      },
      coach: {
        eyebrow: "DE TRAINER",
        title: "Trainer",
        name: "Igor Alexandrovich<span>.</span>",
        imageAlt: "Kickbokser traint in een zaal",
        headCoach: "Hoofdtrainer — <span>KAMA</span> Kickboxing",
        background: "Achtergrond",
        backgroundDescription:
          "Ik beoefen kickboksen sinds mijn vierde. Ik heb deelgenomen aan verschillende wedstrijden en toernooien.",
        achievements: "Prestaties",
        achievementsDescription:
          "Kampioen van Oekraïne, zilveren medaillewinnaar op het Europees kampioenschap en bronzen medaillewinnaar op het WK",
        philosophy: "Trainingsfilosofie",
        philosophyDescription:
          "Ik geloof in discipline, hard werken en consistentie. Mijn doel is om iedere sporter sterker, zelfverzekerder en beter te maken bij elke training. Ik train niet alleen vechters — ik bouw karakter.",
        quote:
          "«Hard werken verslaat talent wanneer talent niet hard werkt».",
      },
      philosophy: {
        eyebrow: "DE FILOSOFIE",
        strength: "Kracht",
        isBuilt: "wordt opgebouwd<span>.</span>",
        discipline: "Discipline",
        isEarned: "wordt verdiend<span>.</span>",
        quote:
          "Elke ronde die je afmaakt, is een belofte die je aan jezelf hebt gehouden.",
        values: "Onze waarden",
        valueDiscipline: "Discipline",
        valueStrength: "Kracht",
        valuePrecision: "Precisie",
        valueRespect: "Respect",
        valueDetermination: "Vastberadenheid",
      },
      schedule: {
        eyebrow: "HET SCHEMA",
        showUp: "Kom opdagen",
        everySaturday: "Elke <span>zaterdag.</span>",
        scheduleLabel: "Trainingsschema voor zaterdag",
        kidsTraining: "Training voor kinderen",
        children: "Kinderen",
        kickboxingTraining: "Kickbokstraining",
        teensAdults: "Tieners & volwassenen",
        womensTraining: "Vrouwentraining",
        womenGirls: "Vrouwen & meisjes",
      },
      join: {
        eyebrow: "WORD LID VAN KAMA KICKBOXING",
        nextRound: "Jouw volgende ronde",
        startsHere: "begint hier<span>.</span>",
        location: "Neem de eerste stap. Word lid van KAMA Kickboxing.",
        getInTouch: "Neem contact op",
      },
      contact: {
        eyebrow: "Contact",
        questions: "Vragen voor je eerste training?",
        getInTouch: "Neem contact op<span>.</span>",
        telegramAria: "Stuur ons een bericht via Telegram",
        telegramWrite: "Klik hier om te schrijven",
        whatsappAria: "Stuur ons een bericht via WhatsApp",
        whatsappWrite: "Klik hier om te schrijven",
        instagramAria: "Instagram openen",
        instagramFollow: "Volg de club",
        visit: "Bezoek",
        openMaps: "Openen in Kaarten ↗",
        mapTitle: "The Boxing Arena op Google Maps",
        mapAria: "Open de locatie van The Boxing Arena in Google Maps",
        openMap: "Kaart openen ↗",
        follow: "Volgen",
        footerNav: "Navigatie in de footer",
        navigate: "Navigeren",
        home: "Home",
        club: "De club",
        training: "Training",
        coach: "De trainer",
        schedule: "Schema",
        backHome: "Terug naar Home",
      },
    },
  };

  const storageKey = "kama-language";
  const supportedLanguages = ["en", "nl", "uk"];
  const trustedPolicy =
    window.trustedTypes?.createPolicy("kama-content", {
      createScript: (value) => value,
      createHTML: (value) => value,
    });

  const getTranslation = (language, key) =>
    key.split(".").reduce((value, part) => value?.[part], translations[language]);

  const getStoredLanguage = () => {
    try {
      const storedLanguage = window.localStorage.getItem(storageKey);
      if (storedLanguage === "uk") {
        return "nl";
      }
      return supportedLanguages.includes(storedLanguage) ? storedLanguage : "en";
    } catch (error) {
      console.warn("Language preference storage is unavailable.", error);
      return "en";
    }
  };

  const storeLanguage = (language) => {
    try {
      window.localStorage.setItem(storageKey, language);
    } catch (error) {
      console.warn("Language preference could not be saved.", error);
    }
  };

  const applyLanguage = (language) => {
    const normalizedLanguage = supportedLanguages.includes(language)
      ? language
      : "en";
    const dictionary = translations[normalizedLanguage];

    document.documentElement.lang =
      normalizedLanguage === "nl"
        ? "nl-NL"
        : normalizedLanguage === "uk"
          ? "uk"
          : "en-GB";
    document.documentElement.dataset.language = normalizedLanguage;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = getTranslation(normalizedLanguage, element.dataset.i18n);
      if (value !== undefined) {
        element.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
      const value = getTranslation(
        normalizedLanguage,
        element.dataset.i18nHtml,
      );
      if (value !== undefined) {
        element.innerHTML = trustedPolicy
          ? trustedPolicy.createHTML(value)
          : value;
      }
    });

    ["aria", "alt", "title"].forEach((attribute) => {
      document
        .querySelectorAll(`[data-i18n-${attribute}]`)
        .forEach((element) => {
          const key = element.dataset[`i18n${attribute[0].toUpperCase()}${attribute.slice(1)}`];
          const value = getTranslation(normalizedLanguage, key);
          if (value !== undefined) {
            element.setAttribute(attribute, value);
          }
        });
    });

    const metaValues = {
      "meta[name='description']": "meta.description",
      "meta[property='og:title']": "meta.ogTitle",
      "meta[property='og:description']": "meta.ogDescription",
      "meta[name='twitter:title']": "meta.twitterTitle",
      "meta[name='twitter:description']": "meta.twitterDescription",
      "meta[property='og:locale']": "meta.ogLocale",
      "meta[property='og:image:alt']": "meta.ogImageAlt",
      "meta[name='twitter:image:alt']": "meta.twitterImageAlt",
    };

    Object.entries(metaValues).forEach(([selector, key]) => {
      const element = document.querySelector(selector);
      const value = getTranslation(normalizedLanguage, key);
      if (element && value !== undefined) {
        element.content = value;
      }
    });

    document.title = dictionary.meta.title;

    const jsonLdScript = document.querySelector(
      'script[type="application/ld+json"]',
    );
    if (jsonLdScript) {
      const jsonLd = JSON.parse(jsonLdScript.textContent);
      jsonLd["@graph"][0].description = dictionary.meta.jsonLdWebsite;
      jsonLd["@graph"][0].inLanguage =
        normalizedLanguage === "nl"
          ? "nl-NL"
          : normalizedLanguage === "uk"
            ? "uk"
            : "en-GB";
      jsonLd["@graph"][1].description = dictionary.meta.jsonLdClub;
      const jsonLdText = JSON.stringify(jsonLd, null, 2);
      jsonLdScript.textContent = trustedPolicy
        ? trustedPolicy.createScript(jsonLdText)
        : jsonLdText;
    }

    document.querySelectorAll("[data-language]").forEach((button) => {
      const isActive = button.dataset.language === normalizedLanguage;
      button.setAttribute("aria-pressed", String(isActive));
      button.classList.toggle(
        "header__language-button--current",
        isActive,
      );
    });

    document.dispatchEvent(
      new CustomEvent("kama-language-change", {
        detail: { language: normalizedLanguage },
      }),
    );
  };

  window.KamaTranslations = {
    applyLanguage,
    getStoredLanguage,
    storeLanguage,
  };

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
      const language = button.dataset.language;
      applyLanguage(language);
      storeLanguage(language);
    });
  });

  applyLanguage(getStoredLanguage());
})();
