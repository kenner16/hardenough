import type { Locale } from "@/lib/i18n/config";

export type AdminUsersDict = {
  title: string;
  lead: string;
  searchLabel: string;
  searchPlaceholder: string;
  roleFilter: string;
  allRoles: string;
  statusFilter: string;
  statusAll: string;
  statusActive: string;
  statusDisabled: string;
  statusAnonymized: string;
  total: string;
  empty: string;
  loading: string;
  manage: string;
  prev: string;
  next: string;
  pageOf: string;
  badgeDisabled: string;
  badgeAnonymized: string;
  badgeMustChange: string;
  badgeYou: string;
  back: string;
  created: string;
  noRoles: string;
  rolesTitle: string;
  rolesLead: string;
  studentRoleHint: string;
  saveRoles: string;
  rolesSaved: string;
  statusTitle: string;
  statusActiveLead: string;
  statusDisabledLead: string;
  disable: string;
  reactivate: string;
  disabledDone: string;
  reactivatedDone: string;
  passwordTitle: string;
  passwordLead: string;
  newPasswordLabel: string;
  newPasswordHint: string;
  forceChangeLabel: string;
  setPassword: string;
  passwordSetDone: string;
  generatedPassword: string;
  generatedPasswordNote: string;
  forceChangeTitle: string;
  forceChangeOn: string;
  forceChangeOff: string;
  forceChangeEnable: string;
  forceChangeDisable: string;
  forceChangeDone: string;
  linkTitle: string;
  linkLead: string;
  sendEmailLabel: string;
  createLink: string;
  linkCreated: string;
  linkNote: string;
  emailSent: string;
  emailFailed: string;
  copy: string;
  copied: string;
  dangerTitle: string;
  dangerLead: string;
  attemptsNote: string;
  confirmEmailLabel: string;
  anonymize: string;
  anonymizeDesc: string;
  deletePermanently: string;
  deleteDesc: string;
  anonymizedDone: string;
  deletedDone: string;
  working: string;
  errors: {
    generic: string;
    tooMany: string;
    notFound: string;
    selfLockout: string;
    lastAdmin: string;
    rolesRequired: string;
    studentRequiresGroup: string;
    userDeleted: string;
    passwordTooShort: string;
    confirmMismatch: string;
  };
};

export type CreateUserDict = {
  title: string;
  adminLead: string;
  teacherTitle: string;
  teacherLead: string;
  name: string;
  email: string;
  rolesLabel: string;
  groupLabel: string;
  groupPlaceholder: string;
  noGroups: string;
  sendEmailLabel: string;
  submit: string;
  creating: string;
  created: string;
  credentialsTitle: string;
  credentialsNote: string;
  generatedPassword: string;
  signInLink: string;
  linkNote: string;
  emailSent: string;
  emailFailed: string;
  copy: string;
  copied: string;
  openUser: string;
  dismiss: string;
  errors: {
    generic: string;
    tooMany: string;
    invalidName: string;
    invalidEmail: string;
    rolesRequired: string;
    groupRequired: string;
    groupNotFound: string;
    emailTaken: string;
    forbidden: string;
  };
};

export type ResetPasswordDict = {
  title: string;
  lead: string;
  newPassword: string;
  confirmPassword: string;
  passwordHint: string;
  submit: string;
  saving: string;
  success: string;
  goToLogin: string;
  missingToken: string;
  welcomeTitle: string;
  welcomeLead: string;
  errors: {
    invalidToken: string;
    passwordTooShort: string;
    mismatch: string;
    tooMany: string;
    generic: string;
  };
};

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
    accountDisabled: string;
  };
  account: {
    title: string;
    lead: string;
    forcedNotice: string;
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
      users: string;
      usersDesc: string;
    };
  };
  adminUsers: AdminUsersDict;
  createUser: CreateUserDict;
  resetPassword: ResetPasswordDict;
};

const ADMIN_USERS_EN: AdminUsersDict = {
  title: "Users",
  lead: "Find accounts, manage roles and access, reset passwords, or remove people.",
  searchLabel: "Search",
  searchPlaceholder: "Name or email",
  roleFilter: "Role",
  allRoles: "All roles",
  statusFilter: "Status",
  statusAll: "Any status",
  statusActive: "Active",
  statusDisabled: "Disabled",
  statusAnonymized: "Anonymized",
  total: "{n} users",
  empty: "No users match these filters.",
  loading: "Loading…",
  manage: "Manage",
  prev: "Previous",
  next: "Next",
  pageOf: "Page {page} of {pages}",
  badgeDisabled: "Disabled",
  badgeAnonymized: "Anonymized",
  badgeMustChange: "Must change password",
  badgeYou: "You",
  back: "All users",
  created: "Created {date}",
  noRoles: "No roles",
  rolesTitle: "Roles",
  rolesLead: "A user keeps at least one role. Changes sign the user out so they pick up the new access.",
  studentRoleHint: "Student needs a student profile, which is created when someone signs up with a group invite.",
  saveRoles: "Save roles",
  rolesSaved: "Roles updated.",
  statusTitle: "Account access",
  statusActiveLead: "This account can sign in.",
  statusDisabledLead: "This account is disabled and cannot sign in. Existing sessions were ended.",
  disable: "Disable account",
  reactivate: "Reactivate account",
  disabledDone: "Account disabled.",
  reactivatedDone: "Account reactivated.",
  passwordTitle: "Set password",
  passwordLead: "Choose a password for the user, or leave it empty to generate one. Their sessions end immediately.",
  newPasswordLabel: "New password (optional)",
  newPasswordHint: "At least 8 characters. Empty = generate a random one.",
  forceChangeLabel: "Require the user to change it at next login",
  setPassword: "Set password",
  passwordSetDone: "Password updated.",
  generatedPassword: "Generated password",
  generatedPasswordNote: "Shown once. Share it through a secure channel.",
  forceChangeTitle: "Password change on next login",
  forceChangeOn: "The user must set a new password at next login.",
  forceChangeOff: "No password change is required.",
  forceChangeEnable: "Require change",
  forceChangeDisable: "Remove requirement",
  forceChangeDone: "Setting saved.",
  linkTitle: "One-time reset link",
  linkLead: "Creates a single-use link valid for 24 hours. The user chooses their own password.",
  sendEmailLabel: "Also email the link to the user",
  createLink: "Create reset link",
  linkCreated: "Reset link created.",
  linkNote: "Shown once; any earlier unused link was revoked.",
  emailSent: "Email sent.",
  emailFailed: "Email could not be sent; share the link manually.",
  copy: "Copy",
  copied: "Copied",
  dangerTitle: "Remove user",
  dangerLead: "Type the user's email to confirm. Anonymizing keeps aggregate attempt data but removes personal details; deleting also removes their attempts.",
  attemptsNote: "{n} recorded attempts.",
  confirmEmailLabel: "Confirm email",
  anonymize: "Anonymize",
  anonymizeDesc: "Scrub name and email, remove roles and access, keep anonymous results.",
  deletePermanently: "Delete permanently",
  deleteDesc: "Remove the account and all of its attempts. This cannot be undone.",
  anonymizedDone: "Account anonymized.",
  deletedDone: "Account deleted.",
  working: "Working…",
  errors: {
    generic: "Something went wrong. Try again.",
    tooMany: "Too many requests. Try again later.",
    notFound: "User not found.",
    selfLockout: "You cannot lock yourself out or remove your own account.",
    lastAdmin: "At least one active administrator is required.",
    rolesRequired: "Select at least one role.",
    studentRequiresGroup: "Student needs a student profile; invite the user into a group instead.",
    userDeleted: "This account is anonymized and can no longer be changed.",
    passwordTooShort: "Password must be at least 8 characters.",
    confirmMismatch: "The email does not match.",
  },
};

const CREATE_USER_EN: CreateUserDict = {
  title: "Add user",
  adminLead: "Create an account with a generated password and a one-time sign-in link.",
  teacherTitle: "Add student",
  teacherLead: "Create a student in one of your groups. They get a generated password and a one-time link to choose their own.",
  name: "Full name",
  email: "Email",
  rolesLabel: "Roles",
  groupLabel: "Group",
  groupPlaceholder: "Select a group",
  noGroups: "No groups available yet.",
  sendEmailLabel: "Email the sign-in link to the user",
  submit: "Create account",
  creating: "Creating…",
  created: "Account created for {email}.",
  credentialsTitle: "Share these credentials",
  credentialsNote: "Shown once. The user must change the password at first sign-in, or choose their own through the link.",
  generatedPassword: "Generated password",
  signInLink: "One-time sign-in link",
  linkNote: "Single-use, valid for 7 days. Opens a page where the user sets their own password.",
  emailSent: "Email sent.",
  emailFailed: "Email could not be sent; share the link manually.",
  copy: "Copy",
  copied: "Copied",
  openUser: "Open user",
  dismiss: "Done",
  errors: {
    generic: "Could not create the account. Try again.",
    tooMany: "Too many requests. Try again later.",
    invalidName: "Name must be 2 to 100 characters.",
    invalidEmail: "Enter a valid email.",
    rolesRequired: "Select at least one role.",
    groupRequired: "Select a group for the student.",
    groupNotFound: "Group not found.",
    emailTaken: "A user with this email already exists.",
    forbidden: "You cannot create this account.",
  },
};

const RESET_EN: ResetPasswordDict = {
  title: "Set a new password",
  lead: "Choose a new password for your account.",
  newPassword: "New password",
  confirmPassword: "Confirm new password",
  passwordHint: "At least 8 characters. Use a password you do not use elsewhere.",
  submit: "Set password",
  saving: "Saving…",
  success: "Password updated. You can log in now.",
  goToLogin: "Go to log in",
  missingToken: "This reset link is incomplete. Ask an administrator for a new one.",
  welcomeTitle: "Welcome to HardEnough",
  welcomeLead: "Choose a password for your new account. The link works once.",
  errors: {
    invalidToken: "This reset link is invalid, expired or already used.",
    passwordTooShort: "Password must be at least 8 characters.",
    mismatch: "Passwords do not match.",
    tooMany: "Too many attempts. Try again later.",
    generic: "Could not set the password. Try again.",
  },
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
    accountDisabled: "This account is disabled. Contact an administrator.",
  },
  account: {
    title: "Account",
    lead: "Signed in as {email}.",
    forcedNotice: "An administrator requires you to set a new password before continuing.",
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
      users: "Users",
      usersDesc: "Roles, access and passwords",
    },
  },
  adminUsers: ADMIN_USERS_EN,
  createUser: CREATE_USER_EN,
  resetPassword: RESET_EN,
};

const ADMIN_USERS_RU: AdminUsersDict = {
  title: "Пользователи",
  lead: "Поиск аккаунтов, роли и доступ, сброс паролей и удаление людей.",
  searchLabel: "Поиск",
  searchPlaceholder: "Имя или email",
  roleFilter: "Роль",
  allRoles: "Все роли",
  statusFilter: "Статус",
  statusAll: "Любой статус",
  statusActive: "Активные",
  statusDisabled: "Отключённые",
  statusAnonymized: "Анонимизированные",
  total: "Пользователей: {n}",
  empty: "Нет пользователей по этим фильтрам.",
  loading: "Загрузка…",
  manage: "Управлять",
  prev: "Назад",
  next: "Вперёд",
  pageOf: "Страница {page} из {pages}",
  badgeDisabled: "Отключён",
  badgeAnonymized: "Анонимизирован",
  badgeMustChange: "Нужна смена пароля",
  badgeYou: "Вы",
  back: "Все пользователи",
  created: "Создан {date}",
  noRoles: "Нет ролей",
  rolesTitle: "Роли",
  rolesLead: "У пользователя должна остаться хотя бы одна роль. После изменения он выходит из системы, чтобы получить новый доступ.",
  studentRoleHint: "Для роли «Студент» нужен профиль студента — он создаётся при регистрации по инвайту группы.",
  saveRoles: "Сохранить роли",
  rolesSaved: "Роли обновлены.",
  statusTitle: "Доступ к аккаунту",
  statusActiveLead: "Этот аккаунт может входить в систему.",
  statusDisabledLead: "Аккаунт отключён и не может входить. Текущие сессии завершены.",
  disable: "Отключить аккаунт",
  reactivate: "Включить аккаунт",
  disabledDone: "Аккаунт отключён.",
  reactivatedDone: "Аккаунт снова активен.",
  passwordTitle: "Задать пароль",
  passwordLead: "Задайте пароль пользователю или оставьте поле пустым, чтобы сгенерировать его. Сессии пользователя завершаются сразу.",
  newPasswordLabel: "Новый пароль (необязательно)",
  newPasswordHint: "Не короче 8 символов. Пусто — сгенерировать случайный.",
  forceChangeLabel: "Потребовать смену пароля при следующем входе",
  setPassword: "Задать пароль",
  passwordSetDone: "Пароль обновлён.",
  generatedPassword: "Сгенерированный пароль",
  generatedPasswordNote: "Показан один раз. Передайте его по защищённому каналу.",
  forceChangeTitle: "Смена пароля при следующем входе",
  forceChangeOn: "Пользователь должен задать новый пароль при следующем входе.",
  forceChangeOff: "Смена пароля не требуется.",
  forceChangeEnable: "Потребовать смену",
  forceChangeDisable: "Снять требование",
  forceChangeDone: "Настройка сохранена.",
  linkTitle: "Одноразовая ссылка для сброса",
  linkLead: "Создаёт одноразовую ссылку на 24 часа. Пользователь сам выбирает пароль.",
  sendEmailLabel: "Также отправить ссылку пользователю по email",
  createLink: "Создать ссылку",
  linkCreated: "Ссылка создана.",
  linkNote: "Показана один раз; прежние неиспользованные ссылки отозваны.",
  emailSent: "Письмо отправлено.",
  emailFailed: "Письмо не отправлено; передайте ссылку вручную.",
  copy: "Копировать",
  copied: "Скопировано",
  dangerTitle: "Удаление пользователя",
  dangerLead: "Введите email пользователя для подтверждения. Анонимизация сохраняет обезличенные результаты, но убирает персональные данные; удаление также стирает попытки.",
  attemptsNote: "Записанных попыток: {n}.",
  confirmEmailLabel: "Подтвердите email",
  anonymize: "Анонимизировать",
  anonymizeDesc: "Стереть имя и email, убрать роли и доступ, сохранить обезличенные результаты.",
  deletePermanently: "Удалить навсегда",
  deleteDesc: "Удалить аккаунт и все его попытки. Это нельзя отменить.",
  anonymizedDone: "Аккаунт анонимизирован.",
  deletedDone: "Аккаунт удалён.",
  working: "Выполняется…",
  errors: {
    generic: "Что-то пошло не так. Попробуйте ещё раз.",
    tooMany: "Слишком много запросов. Попробуйте позже.",
    notFound: "Пользователь не найден.",
    selfLockout: "Нельзя заблокировать себя или удалить свой аккаунт.",
    lastAdmin: "Должен остаться хотя бы один активный администратор.",
    rolesRequired: "Выберите хотя бы одну роль.",
    studentRequiresGroup: "Для роли «Студент» нужен профиль студента; пригласите пользователя в группу.",
    userDeleted: "Аккаунт анонимизирован и больше не изменяется.",
    passwordTooShort: "Пароль должен быть не короче 8 символов.",
    confirmMismatch: "Email не совпадает.",
  },
};

const CREATE_USER_RU: CreateUserDict = {
  title: "Добавить пользователя",
  adminLead: "Создайте аккаунт со сгенерированным паролем и одноразовой ссылкой для входа.",
  teacherTitle: "Добавить студента",
  teacherLead: "Создайте студента в одной из своих групп. Он получит сгенерированный пароль и одноразовую ссылку, чтобы задать свой.",
  name: "Полное имя",
  email: "Email",
  rolesLabel: "Роли",
  groupLabel: "Группа",
  groupPlaceholder: "Выберите группу",
  noGroups: "Пока нет доступных групп.",
  sendEmailLabel: "Отправить ссылку для входа на email",
  submit: "Создать аккаунт",
  creating: "Создание…",
  created: "Аккаунт для {email} создан.",
  credentialsTitle: "Передайте эти данные",
  credentialsNote: "Показано один раз. При первом входе пользователь должен сменить пароль или задать свой по ссылке.",
  generatedPassword: "Сгенерированный пароль",
  signInLink: "Одноразовая ссылка для входа",
  linkNote: "Действует один раз, 7 дней. Открывает страницу, где пользователь задаёт свой пароль.",
  emailSent: "Письмо отправлено.",
  emailFailed: "Письмо не отправлено; передайте ссылку вручную.",
  copy: "Копировать",
  copied: "Скопировано",
  openUser: "Открыть пользователя",
  dismiss: "Готово",
  errors: {
    generic: "Не удалось создать аккаунт. Попробуйте ещё раз.",
    tooMany: "Слишком много запросов. Попробуйте позже.",
    invalidName: "Имя должно быть от 2 до 100 символов.",
    invalidEmail: "Введите корректный email.",
    rolesRequired: "Выберите хотя бы одну роль.",
    groupRequired: "Выберите группу для студента.",
    groupNotFound: "Группа не найдена.",
    emailTaken: "Пользователь с таким email уже существует.",
    forbidden: "Вы не можете создать такой аккаунт.",
  },
};

const RESET_RU: ResetPasswordDict = {
  title: "Новый пароль",
  lead: "Задайте новый пароль для вашего аккаунта.",
  newPassword: "Новый пароль",
  confirmPassword: "Повторите новый пароль",
  passwordHint: "Не короче 8 символов. Не используйте пароль, который применяете в других местах.",
  submit: "Задать пароль",
  saving: "Сохранение…",
  success: "Пароль обновлён. Теперь можно войти.",
  goToLogin: "Перейти ко входу",
  missingToken: "Ссылка для сброса неполная. Попросите администратора создать новую.",
  welcomeTitle: "Добро пожаловать в HardEnough",
  welcomeLead: "Задайте пароль для нового аккаунта. Ссылка работает один раз.",
  errors: {
    invalidToken: "Ссылка недействительна, истекла или уже использована.",
    passwordTooShort: "Пароль должен быть не короче 8 символов.",
    mismatch: "Пароли не совпадают.",
    tooMany: "Слишком много попыток. Попробуйте позже.",
    generic: "Не удалось задать пароль. Попробуйте ещё раз.",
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
    accountDisabled: "Аккаунт отключён. Обратитесь к администратору.",
  },
  account: {
    title: "Аккаунт",
    lead: "Вы вошли как {email}.",
    forcedNotice: "Администратор требует задать новый пароль, прежде чем продолжить.",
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
      users: "Пользователи",
      usersDesc: "Роли, доступ и пароли",
    },
  },
  adminUsers: ADMIN_USERS_RU,
  createUser: CREATE_USER_RU,
  resetPassword: RESET_RU,
};

const dictionaries: Record<Locale, Dictionary> = { en, ru };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? en;
}
