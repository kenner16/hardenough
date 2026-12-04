import type { Locale } from "@/lib/i18n/config";

export type Dictionary = {
  brand: {
    name: string;
    tagline: string;
    footerBuiltOn: string;
    footerLicense: string;
  };
  nav: {
    myTests: string;
    teaching: string;
    content: string;
    admin: string;
    logIn: string;
    signUp: string;
    logOut: string;
    account: string;
    role: string;
    language: string;
  };
  roles: {
    ADMIN: string;
    METHODIST: string;
    TEACHER: string;
    STUDENT: string;
  };
  home: {
    eyebrow: string;
    subtitle: string;
    topics: string[];
    chooseRole: string;
    signUp: string;
    logIn: string;
    scienceHint: string;
    scienceLink: string;
    roleFeatures: {
      STUDENT: { blurb: string; features: string[] };
      TEACHER: { blurb: string; features: string[] };
      METHODIST: {
        blurb: string;
        features: string[];
        guideLabel: string;
        guideHref: string;
      };
      ADMIN: { blurb: string; features: string[] };
    };
  };
  auth: {
    logInTitle: string;
    logInLead: string;
    email: string;
    password: string;
    signingIn: string;
    logIn: string;
    noAccount: string;
    signUpLink: string;
    signUpTitle: string;
    signUpLead: string;
    name: string;
    inviteToken: string;
    creating: string;
    createAccount: string;
    haveAccount: string;
    loading: string;
  };
  account: {
    title: string;
    lead: string;
    changePasswordTitle: string;
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
    passwordHint: string;
    submit: string;
    saving: string;
    success: string;
    errors: {
      currentRequired: string;
      currentInvalid: string;
      passwordTooShort: string;
      sameAsCurrent: string;
      mismatch: string;
      tooMany: string;
      generic: string;
    };
  };
  dashboard: {
    title: string;
    lead: string;
    empty: string;
    attempts: string;
    via: string;
    closes: string;
    continue: string;
    start: string;
    noAttempts: string;
  };
  common: {
    loading: string;
    error: string;
    save: string;
    back: string;
  };
  cabinet: {
    teacher: {
      title: string;
      lead: string;
      overview: string;
      overviewDesc: string;
      assignments: string;
      assignmentsDesc: string;
      groups: string;
      groupsDesc: string;
      export: string;
      exportDesc: string;
      demo: string;
      demoDesc: string;
    };
    methodist: {
      title: string;
      lead: string;
      overview: string;
      overviewDesc: string;
      domains: string;
      domainsDesc: string;
      items: string;
      itemsDesc: string;
      exchange: string;
      exchangeDesc: string;
      authorGuide: string;
      authorGuideDesc: string;
      tests: string;
      testsDesc: string;
      courses: string;
      coursesDesc: string;
      export: string;
      exportDesc: string;
    };
    admin: {
      title: string;
      lead: string;
      overview: string;
      overviewDesc: string;
      groups: string;
      groupsDesc: string;
    };
  };
};

export const en: Dictionary = {
  brand: {
    name: "HardEnough",
    tagline: "Statistical skills assessment",
    footerBuiltOn: "Built on the open-source",
    footerLicense: "MIT license",
  },
  nav: {
    myTests: "My tests",
    teaching: "Teaching",
    content: "Content",
    admin: "Admin",
    logIn: "Log in",
    signUp: "Sign up",
    logOut: "Log out",
    account: "Account",
    role: "Role",
    language: "Language",
  },
  roles: {
    ADMIN: "Admin",
    METHODIST: "Methodologist",
    TEACHER: "Teacher",
    STUDENT: "Student",
  },
  home: {
    eyebrow: "Adaptive assessment",
    subtitle:
      "Measure statistical skills with tests that adapt to each respondent: fewer items, a sharper ability estimate.",
    topics: [
      "Descriptive statistics",
      "Probability",
      "Distributions",
      "Inference",
      "Regression",
      "Data interpretation",
    ],
    chooseRole: "Choose a role",
    signUp: "Sign up",
    logIn: "Log in",
    scienceHint: "How ability is estimated and items are selected —",
    scienceLink: "Science",
    roleFeatures: {
      STUDENT: {
        blurb: "Take assigned statistics assessments that adjust to your level as you answer.",
        features: [
          "Items matched to your current statistical ability estimate",
          "Personal pace within a module or single assessment",
          "Clear feedback after each response",
          "LaTeX-like formulas and graphs in the item player",
          "Continue unfinished attempts from My tests",
        ],
      },
      TEACHER: {
        blurb: "Assign statistics assessments to cohorts and keep group structure tidy.",
        features: [
          "Assign a module or a single assessment to a group",
          "Create subgroups for classes and cohorts",
          "Share invite links for student registration",
          "Run algorithm demos in the sandbox",
          "See current assignments in one place",
        ],
      },
      METHODIST: {
        blurb: "Build the statistics item bank: topics, items, tests, and modules.",
        features: [
          "Maintain the statistics topic tree",
          "Author items with answer specs and live preview",
          "Assemble adaptive tests with a chosen algorithm",
          "Copy tests to try alternate algorithms",
          "Group tests into modules for teachers",
        ],
        guideLabel: "Item author guide — formats, types, and settings",
        guideHref: "/authors/items",
      },
      ADMIN: {
        blurb: "Own the platform structure and group hierarchy.",
        features: [
          "Create root groups and nested cohorts",
          "Oversee system-wide group structure",
          "Open Content and Teaching cabinets when needed",
          "Switch active role without a second account",
        ],
      },
    },
  },
  auth: {
    logInTitle: "Log in",
    logInLead:
      "Sign in to continue. Multi-role accounts can switch role in the header.",
    email: "Email",
    password: "Password",
    signingIn: "Signing in…",
    logIn: "Log in",
    noAccount: "No account?",
    signUpLink: "Sign up with invite",
    signUpTitle: "Sign up",
    signUpLead: "Students join via a group invite token (required). Ask your teacher for the link or token.",
    name: "Name",
    inviteToken: "Invite token",
    creating: "Creating…",
    createAccount: "Create account",
    haveAccount: "Already have an account?",
    loading: "Loading…",
  },
  account: {
    title: "Account",
    lead: "Signed in as {email}.",
    changePasswordTitle: "Change password",
    currentPassword: "Current password",
    newPassword: "New password",
    confirmPassword: "Confirm new password",
    passwordHint: "At least 8 characters. Use a password you do not use elsewhere.",
    submit: "Change password",
    saving: "Saving…",
    success: "Password changed.",
    errors: {
      currentRequired: "Enter your current password.",
      currentInvalid: "Current password is incorrect.",
      passwordTooShort: "New password must be at least 8 characters.",
      sameAsCurrent: "New password must differ from the current one.",
      mismatch: "New passwords do not match.",
      tooMany: "Too many attempts. Try again later.",
      generic: "Could not change password. Try again.",
    },
  },
  dashboard: {
    title: "My tests",
    lead: "Assigned tests for your group. Start or continue an attempt.",
    empty: "No tests assigned yet.",
    attempts: "Attempts",
    via: "via",
    closes: "closes",
    continue: "Continue",
    start: "Start",
    noAttempts: "No attempts left",
  },
  common: {
    loading: "Loading…",
    error: "Error",
    save: "Save",
    back: "Back",
  },
  cabinet: {
    teacher: {
      title: "Teaching",
      lead: "Assign work, manage groups, try algorithms",
      overview: "Overview",
      overviewDesc: "Snapshot of your classroom",
      assignments: "Assignments",
      assignmentsDesc: "Courses and tests for groups",
      groups: "Groups",
      groupsDesc: "Subgroups and invite links",
      export: "Response log",
      exportDesc: "CSV/JSON for R and Python",
      demo: "Sandbox",
      demoDesc: "Run algorithm demos",
    },
    methodist: {
      title: "Content",
      lead: "Domains, items, tests, and courses",
      overview: "Overview",
      overviewDesc: "Bank and catalog status",
      domains: "Domains",
      domainsDesc: "Topic tree for items",
      items: "Items",
      itemsDesc: "Create and preview tasks",
      exchange: "Import / export",
      exchangeDesc: "JSON packs for the item bank",
      authorGuide: "Author guide",
      authorGuideDesc: "Question types and pack examples",
      tests: "Tests",
      testsDesc: "Build and demo adaptive tests",
      courses: "Courses",
      coursesDesc: "Group tests into courses",
      export: "Response log",
      exportDesc: "CSV/JSON for research export",
    },
    admin: {
      title: "Admin",
      lead: "System structure and group hierarchy",
      overview: "Overview",
      overviewDesc: "Shortcuts and status",
      groups: "Groups",
      groupsDesc: "Create and review groups",
    },
  },
};

export const ru: Dictionary = {
  brand: {
    name: "HardEnough",
    tagline: "Оценка статистических навыков",
    footerBuiltOn: "Построено на открытом проекте",
    footerLicense: "лицензия MIT",
  },
  nav: {
    myTests: "Мои тесты",
    teaching: "Преподавание",
    content: "Контент",
    admin: "Админ",
    logIn: "Войти",
    signUp: "Регистрация",
    logOut: "Выйти",
    account: "Аккаунт",
    role: "Роль",
    language: "Язык",
  },
  roles: {
    ADMIN: "Админ",
    METHODIST: "Методист",
    TEACHER: "Преподаватель",
    STUDENT: "Студент",
  },
  home: {
    eyebrow: "Адаптивное оценивание",
    subtitle:
      "Измеряйте статистические навыки тестами, которые подстраиваются под каждого: меньше заданий, точнее оценка уровня.",
    topics: [
      "Описательная статистика",
      "Теория вероятностей",
      "Распределения",
      "Статистический вывод",
      "Регрессия",
      "Интерпретация данных",
    ],
    chooseRole: "Выберите роль",
    signUp: "Зарегистрироваться",
    logIn: "Войти",
    scienceHint: "Как оценивается уровень и подбираются задания —",
    scienceLink: "Science",
    roleFeatures: {
      STUDENT: {
        blurb: "Проходите назначенные тесты по статистике, которые подстраиваются под ваш уровень.",
        features: [
          "Задания под текущую оценку статистической подготовки",
          "Свой темп внутри модуля или отдельного теста",
          "Понятная обратная связь после каждого ответа",
          "Формулы в LaTeX-подобном синтаксисе и графики в плеере",
          "Продолжение незавершённых попыток в «Мои тесты»",
        ],
      },
      TEACHER: {
        blurb: "Назначайте тесты по статистике группам и держите структуру потоков в порядке.",
        features: [
          "Назначение модуля или отдельного теста группе",
          "Подгруппы для классов и потоков",
          "Инвайт-ссылки для регистрации студентов",
          "Песочница для демо алгоритма",
          "Все текущие назначения в одном месте",
        ],
      },
      METHODIST: {
        blurb: "Собирайте банк заданий по статистике: темы, задания, тесты и модули.",
        features: [
          "Дерево тем статистики",
          "Создание заданий со спецификацией ответа и превью",
          "Сборка адаптивных тестов с выбранным алгоритмом",
          "Копирование тестов под другие алгоритмы",
          "Объединение тестов в модули для преподавателей",
        ],
        guideLabel: "Гид автора заданий — формат, типы и настройки",
        guideHref: "/authors/items",
      },
      ADMIN: {
        blurb: "Управляйте структурой платформы и иерархией групп.",
        features: [
          "Корневые группы и вложенные когорты",
          "Обзор групповой структуры системы",
          "Доступ к кабинетам контента и преподавания",
          "Смена активной роли без второй учётки",
        ],
      },
    },
  },
  auth: {
    logInTitle: "Вход",
    logInLead:
      "Войдите, чтобы продолжить. Учётки с несколькими ролями переключают роль в шапке.",
    email: "Email",
    password: "Пароль",
    signingIn: "Вход…",
    logIn: "Войти",
    noAccount: "Нет аккаунта?",
    signUpLink: "Регистрация по инвайту",
    signUpTitle: "Регистрация",
    signUpLead: "Студенты входят по инвайт-токену группы. Попросите ссылку или токен у преподавателя.",
    name: "Имя",
    inviteToken: "Инвайт-токен",
    creating: "Создание…",
    createAccount: "Создать аккаунт",
    haveAccount: "Уже есть аккаунт?",
    loading: "Загрузка…",
  },
  account: {
    title: "Аккаунт",
    lead: "Вы вошли как {email}.",
    changePasswordTitle: "Смена пароля",
    currentPassword: "Текущий пароль",
    newPassword: "Новый пароль",
    confirmPassword: "Повторите новый пароль",
    passwordHint: "Не короче 8 символов. Не используйте пароль, который применяете в других местах.",
    submit: "Сменить пароль",
    saving: "Сохранение…",
    success: "Пароль изменён.",
    errors: {
      currentRequired: "Введите текущий пароль.",
      currentInvalid: "Текущий пароль неверен.",
      passwordTooShort: "Новый пароль должен быть не короче 8 символов.",
      sameAsCurrent: "Новый пароль должен отличаться от текущего.",
      mismatch: "Новые пароли не совпадают.",
      tooMany: "Слишком много попыток. Попробуйте позже.",
      generic: "Не удалось сменить пароль. Попробуйте ещё раз.",
    },
  },
  dashboard: {
    title: "Мои тесты",
    lead: "Назначенные тесты вашей группы. Начните или продолжите попытку.",
    empty: "Пока нет назначенных тестов.",
    attempts: "Попытки",
    via: "через",
    closes: "до",
    continue: "Продолжить",
    start: "Начать",
    noAttempts: "Попыток не осталось",
  },
  common: {
    loading: "Загрузка…",
    error: "Ошибка",
    save: "Сохранить",
    back: "Назад",
  },
  cabinet: {
    teacher: {
      title: "Преподавание",
      lead: "Назначения, группы и песочница алгоритма",
      overview: "Обзор",
      overviewDesc: "Сводка по классам",
      assignments: "Назначения",
      assignmentsDesc: "Курсы и тесты для групп",
      groups: "Группы",
      groupsDesc: "Подгруппы и инвайты",
      export: "Журнал ответов",
      exportDesc: "CSV/JSON для R и Python",
      demo: "Песочница",
      demoDesc: "Демо алгоритмов",
    },
    methodist: {
      title: "Контент",
      lead: "Домены, задания, тесты и курсы",
      overview: "Обзор",
      overviewDesc: "Состояние банка",
      domains: "Домены",
      domainsDesc: "Дерево тем для заданий",
      items: "Задания",
      itemsDesc: "Создание и превью",
      exchange: "Импорт / экспорт",
      exchangeDesc: "JSON-пакеты банка заданий",
      authorGuide: "Гид автора",
      authorGuideDesc: "Типы заданий и примеры пакета",
      tests: "Тесты",
      testsDesc: "Сборка и демо тестов",
      courses: "Курсы",
      coursesDesc: "Сборка тестов в курсы",
      export: "Журнал ответов",
      exportDesc: "CSV/JSON для исследований",
    },
    admin: {
      title: "Админ",
      lead: "Структура системы и иерархия групп",
      overview: "Обзор",
      overviewDesc: "Статус и быстрые ссылки",
      groups: "Группы",
      groupsDesc: "Создание и просмотр групп",
    },
  },
};

const dictionaries: Record<Locale, Dictionary> = { en, ru };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? en;
}
