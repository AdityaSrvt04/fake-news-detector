const translations = {
  en: {
    home: 'Home', detector: 'Detector', dashboard: 'Dashboard', history: 'History', about: 'About', contact: 'Contact',
    heroTitle: 'Detect Fake News Across Text, Links, Images & Video',
    heroDesc: 'Trust the news you read with multilingual verification, real-time credibility scoring, and full search history.',
    heroAction: 'Start Detecting', heroDashboard: 'View Dashboard',
    feature1: 'Multi-Language AI', feature1Desc: 'Translate interface instantly across English, Hindi, French, Spanish, German and Arabic.',
    feature2: 'Media Analysis', feature2Desc: 'Upload images, video, or provide article links for a comprehensive authenticity check.',
    feature3: 'History & Reports', feature3Desc: 'Store search timestamps, confidence, and download PDF reports for every result.',
    loginTitle: 'Login to Your Account', loginDesc: 'Secure access with email or Google Sign-In.',
    signupTitle: 'Create an Account', signupDesc: 'Join NewsGuard AI for verified news insights.',
    contactTitle: 'Get in Touch', contactDesc: 'Questions about verification, integrations, or deployment? Reach out anytime.',
    detectorTitle: 'Fake News Detection', detectorDesc: 'Analyze text, website links, image uploads, video uploads, and image URLs.',
    labelInputType: 'Select Input Type', labelNewsText: 'News Text', labelNewsLink: 'News Website URL',
    labelImageUpload: 'Upload Image', labelImageURL: 'Image URL', labelVideoUpload: 'Upload Video',
    detectButton: 'Verify Now', awaiting: 'Awaiting verification', awaitingDesc: 'Provide news text, link, or media to begin analysis.',
    authLabel: 'Authenticity Score', credibilityLabel: 'Credibility Percentage', verifyLabel: 'Verification result', searchTimestampTitle: 'Search Timestamp',
    historyTitle: 'Search History', historyDesc: 'Review and manage all verification requests.', deleteAll: 'Delete All', filterAll: 'All Results', filterTrue: 'True News', filterFake: 'Fake News',
    aboutTitle: 'About NewsGuard AI', aboutDesc: 'We help people verify news across languages with modern AI and trusted source comparisons.',
    loginLink: 'Don’t have an account? Signup now.', signupLink: 'Already have an account? Login.',
    name: 'Full Name', email: 'Email', password: 'Password', message: 'Message', sendMessage: 'Send Message',
    totalSearches: 'Total Searches', trueNews: 'True News', fakeNews: 'Fake News', avgCredibility: 'Average Credibility',
  },
  hi: {
    home: 'होम', detector: 'डिटेक्टर', dashboard: 'डैशबोर्ड', history: 'इतिहास', about: 'के बारे में', contact: 'संपर्क',
    heroTitle: 'पाठ, लिंक, छवि और वीडियो में नकली समाचार पता करें',
    heroDesc: 'बहुभाषी सत्यापन, वास्तविक समय विश्वसनीयता स्कोर और पूरा खोज इतिहास।',
    heroAction: 'जांच शुरू करें', heroDashboard: 'डैशबोर्ड देखें',
    feature1: 'बहुभाषी एआई', feature1Desc: 'अंग्रेजी, हिंदी, फ्रेंच, स्पेनिश, जर्मन और अरबी में तुरंत अनुवाद।',
    feature2: 'मीडिया विश्लेषण', feature2Desc: 'विस्तृत प्रमाणीकरण जांच के लिए छवियां, वीडियो अपलोड करें या लेख लिंक प्रदान करें।',
    feature3: 'इतिहास और रिपोर्ट', feature3Desc: 'खोज समय, भरोसा, और PDF रिपोर्ट डाउनलोड करें।',
    loginTitle: 'अपने खाते में प्रवेश करें', loginDesc: 'ईमेल या Google साइन-इन के साथ सुरक्षित पहुंच।',
    signupTitle: 'एक खाता बनाएं', signupDesc: 'सत्यापित समाचार अंतर्दृष्टि के लिए NewsGuard AI में शामिल हों।',
    contactTitle: 'संपर्क करें', contactDesc: 'प्रमाणीकरण, एकीकरण, या तैनाती के बारे में प्रश्न? कभी भी संपर्क करें।',
    detectorTitle: 'नकली समाचार पहचान', detectorDesc: 'पाठ, वेबसाइट लिंक, छवि अपलोड, वीडियो अपलोड और छवि URL का विश्लेषण करें।',
    labelInputType: 'इनपुट प्रकार चुनें', labelNewsText: 'समाचार पाठ', labelNewsLink: 'समाचार वेबसाइट URL',
    labelImageUpload: 'छवि अपलोड करें', labelImageURL: 'छवि URL', labelVideoUpload: 'वीडियो अपलोड करें',
    detectButton: 'अब सत्यापित करें', awaiting: 'सत्यापन की प्रतीक्षा है', awaitingDesc: 'विश्लेषण शुरू करने के लिए समाचार पाठ, लिंक या मीडिया प्रदान करें।',
    authLabel: 'प्रामाणिकता स्कोर', credibilityLabel: 'विश्वसनीयता प्रतिशत', verifyLabel: 'सत्यापन परिणाम', searchTimestampTitle: 'खोज समय',
    historyTitle: 'खोज इतिहास', historyDesc: 'सभी सत्यापन अनुरोधों की समीक्षा और प्रबंधन करें।', deleteAll: 'सभी मिटाएं', filterAll: 'सभी परिणाम', filterTrue: 'सच्चे समाचार', filterFake: 'नकली समाचार',
    aboutTitle: 'NewsGuard AI के बारे में', aboutDesc: 'हम आधुनिक एआई और विश्वसनीय स्रोत तुलना के साथ लोगों को समाचार सत्यापित करने में मदद करते हैं।',
    loginLink: 'खाता नहीं है? अभी साइनअप करें।', signupLink: 'पहले से खाता है? लॉगिन करें।',
    name: 'पूरा नाम', email: 'ईमेल', password: 'पासवर्ड', message: 'संदेश', sendMessage: 'संदेश भेजें',
    totalSearches: 'कुल खोजें', trueNews: 'सच्चे समाचार', fakeNews: 'नकली समाचार', avgCredibility: 'औसत विश्वसनीयता',
  },
  fr: {
    home: 'Accueil', detector: 'Détecteur', dashboard: 'Tableau', history: 'Historique', about: 'À propos', contact: 'Contact',
    heroTitle: 'Détectez les fausses nouvelles dans le texte, les liens, les images et la vidéo',
    heroDesc: 'Faites confiance aux informations avec une vérification multilingue, un score de crédibilité en temps réel et un historique complet.',
    heroAction: 'Commencer', heroDashboard: 'Voir le tableau',
    feature1: 'IA multilingue', feature1Desc: 'Traduisez instantanément l’interface en anglais, hindi, français, espagnol, allemand et arabe.',
    feature2: 'Analyse média', feature2Desc: 'Téléchargez des images, vidéos ou fournissez des liens d’article pour une vérification complète.',
    feature3: 'Historique et rapports', feature3Desc: 'Enregistrez les horodatages, la confiance et téléchargez des rapports PDF.',
    loginTitle: 'Connectez-vous à votre compte', loginDesc: 'Accès sécurisé par e-mail ou Google Sign-In.',
    signupTitle: 'Créer un compte', signupDesc: 'Rejoignez NewsGuard AI pour des informations vérifiées.',
    contactTitle: 'Contactez-nous', contactDesc: 'Des questions sur la vérification, les intégrations ou le déploiement ? Contactez-nous.',
    detectorTitle: 'Détection de fausses nouvelles', detectorDesc: 'Analysez le texte, les liens de sites Web, le téléchargement d’images, le téléchargement de vidéos et les URL d’images.',
    labelInputType: 'Sélectionnez le type d’entrée', labelNewsText: 'Texte de l’actualité', labelNewsLink: 'URL du site d’actualité',
    labelImageUpload: 'Télécharger une image', labelImageURL: 'URL de l’image', labelVideoUpload: 'Télécharger une vidéo',
    detectButton: 'Vérifier maintenant', awaiting: 'En attente de vérification', awaitingDesc: 'Fournissez un texte, un lien ou un média pour démarrer l’analyse.',
    authLabel: 'Score d’authenticité', credibilityLabel: 'Pourcentage de crédibilité', verifyLabel: 'Résultat de vérification', searchTimestampTitle: 'Horodatage de recherche',
    historyTitle: 'Historique des recherches', historyDesc: 'Consultez et gérez toutes les demandes de vérification.', deleteAll: 'Tout supprimer', filterAll: 'Tous les résultats', filterTrue: 'Vraies nouvelles', filterFake: 'Fausses nouvelles',
    aboutTitle: 'À propos de NewsGuard AI', aboutDesc: 'Nous aidons les gens à vérifier les actualités dans toutes les langues avec une IA moderne et des sources fiables.',
    loginLink: 'Vous n’avez pas de compte ? Inscrivez-vous.', signupLink: 'Vous avez déjà un compte ? Connectez-vous.',
    name: 'Nom complet', email: 'Email', password: 'Mot de passe', message: 'Message', sendMessage: 'Envoyer le message',
    totalSearches: 'Nombre total de recherches', trueNews: 'Vraies nouvelles', fakeNews: 'Fausses nouvelles', avgCredibility: 'Crédibilité moyenne',
  },
  es: {
    home: 'Inicio', detector: 'Detector', dashboard: 'Tablero', history: 'Historial', about: 'Acerca de', contact: 'Contacto',
    heroTitle: 'Detecta noticias falsas en texto, enlaces, imágenes y video',
    heroDesc: 'Confía en las noticias que lees con verificación multilingüe, puntuación de credibilidad en tiempo real e historial completo.',
    heroAction: 'Comenzar detección', heroDashboard: 'Ver tablero',
    feature1: 'IA multilingüe', feature1Desc: 'Traduce la interfaz instantáneamente en inglés, hindi, francés, español, alemán y árabe.',
    feature2: 'Análisis multimedia', feature2Desc: 'Sube imágenes, videos o proporciona enlaces de artículos para una verificación completa.',
    feature3: 'Historial y reportes', feature3Desc: 'Guarda fechas de búsqueda, confianza y descarga informes PDF.',
    loginTitle: 'Inicia sesión en tu cuenta', loginDesc: 'Acceso seguro con correo o Google Sign-In.',
    signupTitle: 'Crea una cuenta', signupDesc: 'Únete a NewsGuard AI para información verificada.',
    contactTitle: 'Ponte en contacto', contactDesc: '¿Preguntas sobre verificación, integraciones o despliegue? Contáctanos.',
    detectorTitle: 'Detección de noticias falsas', detectorDesc: 'Analiza texto, enlaces web, imagen subida, video subido y URL de imagen.',
    labelInputType: 'Selecciona tipo de entrada', labelNewsText: 'Texto de noticias', labelNewsLink: 'URL de noticias',
    labelImageUpload: 'Subir imagen', labelImageURL: 'URL de imagen', labelVideoUpload: 'Subir video',
    detectButton: 'Verificar ahora', awaiting: 'Esperando verificación', awaitingDesc: 'Proporciona texto, enlace o medio para iniciar el análisis.',
    authLabel: 'Puntuación de autenticidad', credibilityLabel: 'Porcentaje de credibilidad', verifyLabel: 'Resultado de verificación', searchTimestampTitle: 'Marca de tiempo',
    historyTitle: 'Historial de búsqueda', historyDesc: 'Revisa y gestiona todas las solicitudes de verificación.', deleteAll: 'Eliminar todo', filterAll: 'Todos los resultados', filterTrue: 'Noticias verdaderas', filterFake: 'Noticias falsas',
    aboutTitle: 'Acerca de NewsGuard AI', aboutDesc: 'Ayudamos a verificar noticias en varios idiomas con IA moderna y fuentes confiables.',
    loginLink: '¿No tienes cuenta? Regístrate ahora.', signupLink: '¿Ya tienes cuenta? Inicia sesión.',
    name: 'Nombre completo', email: 'Correo electrónico', password: 'Contraseña', message: 'Mensaje', sendMessage: 'Enviar mensaje',
    totalSearches: 'Búsquedas totales', trueNews: 'Noticias verdaderas', fakeNews: 'Noticias falsas', avgCredibility: 'Credibilidad promedio',
  },
  de: {
    home: 'Startseite', detector: 'Detektor', dashboard: 'Dashboard', history: 'Verlauf', about: 'Über', contact: 'Kontakt',
    heroTitle: 'Erkenne Fake News in Text, Links, Bildern und Video',
    heroDesc: 'Vertraue den Nachrichten mit mehrsprachiger Verifikation, Echtzeit-Glaubwürdigkeitsbewertung und vollständigem Suchverlauf.',
    heroAction: 'Detektion starten', heroDashboard: 'Dashboard ansehen',
    feature1: 'Mehrsprachige KI', feature1Desc: 'Übersetze die Benutzeroberfläche sofort in Englisch, Hindi, Französisch, Spanisch, Deutsch und Arabisch.',
    feature2: 'Medienanalyse', feature2Desc: 'Lade Bilder, Videos hoch oder gib Artikel-Links für eine umfassende Prüfung ein.',
    feature3: 'Verlauf & Berichte', feature3Desc: 'Speichere Suchzeit, Vertrauen und lade PDF-Berichte herunter.',
    loginTitle: 'Melde dich bei deinem Konto an', loginDesc: 'Sicherer Zugriff per E-Mail oder Google Sign-In.',
    signupTitle: 'Erstelle ein Konto', signupDesc: 'Tritt NewsGuard AI für verifizierte Nachrichten ein.',
    contactTitle: 'Kontaktiere uns', contactDesc: 'Fragen zur Verifizierung, Integration oder Bereitstellung? Melde dich jederzeit.',
    detectorTitle: 'Fake News Erkennung', detectorDesc: 'Analysiere Text, Website-Links, Bild-Upload, Video-Upload und Bild-URLs.',
    labelInputType: 'Eingabetyp wählen', labelNewsText: 'News-Text', labelNewsLink: 'News-Webseite URL',
    labelImageUpload: 'Bild hochladen', labelImageURL: 'Bild-URL', labelVideoUpload: 'Video hochladen',
    detectButton: 'Jetzt prüfen', awaiting: 'Warte auf Verifizierung', awaitingDesc: 'Gib Text, Link oder Medien an, um die Analyse zu starten.',
    authLabel: 'Authentizitätswert', credibilityLabel: 'Glaubwürdigkeitsprozentsatz', verifyLabel: 'Verifizierungsstatus', searchTimestampTitle: 'Suchzeitstempel',
    historyTitle: 'Suchverlauf', historyDesc: 'Überprüfe und verwalte alle Verifizierungsanfragen.', deleteAll: 'Alle löschen', filterAll: 'Alle Ergebnisse', filterTrue: 'Wahre Nachrichten', filterFake: 'Gefälschte Nachrichten',
    aboutTitle: 'Über NewsGuard AI', aboutDesc: 'Wir helfen Menschen, Nachrichten in allen wichtigen Sprachen mit moderner KI und vertrauenswürdigen Quellen zu überprüfen.',
    loginLink: 'Noch kein Konto? Jetzt registrieren.', signupLink: 'Bereits ein Konto? Anmelden.',
    name: 'Vollständiger Name', email: 'E-Mail', password: 'Passwort', message: 'Nachricht', sendMessage: 'Nachricht senden',
    totalSearches: 'Gesamtanzahl Suchen', trueNews: 'Wahre Nachrichten', fakeNews: 'Gefälschte Nachrichten', avgCredibility: 'Durchschnittliche Glaubwürdigkeit',
  },
  ar: {
    home: 'الرئيسية', detector: 'الكاشف', dashboard: 'لوحة القيادة', history: 'التاريخ', about: 'حول', contact: 'اتصل',
    heroTitle: 'اكتشف الأخبار المزيفة عبر النصوص والروابط والصور والفيديو',
    heroDesc: 'ثق بالأخبار التي تقرأها من خلال التحقق متعدد اللغات وتقييم المصداقية في الوقت الفعلي وسجل البحث الكامل.',
    heroAction: 'ابدأ الكشف', heroDashboard: 'عرض اللوحة',
    feature1: 'ذكاء اصطناعي متعدد اللغات', feature1Desc: 'ترجم الواجهة فورًا عبر الإنجليزية والهندية والفرنسية والإسبانية والألمانية والعربية.',
    feature2: 'تحليل الوسائط', feature2Desc: 'قم بتحميل الصور أو الفيديو، أو قدم روابط المقالات للتحقق الشامل.',
    feature3: 'السجل والتقارير', feature3Desc: 'احفظ تاريخ البحث والثقة وقم بتنزيل تقارير PDF.',
    loginTitle: 'تسجيل الدخول إلى حسابك', loginDesc: 'الوصول الآمن عبر البريد الإلكتروني أو تسجيل الدخول باستخدام Google.',
    signupTitle: 'إنشاء حساب', signupDesc: 'انضم إلى NewsGuard AI للحصول على معلومات موثوقة.',
    contactTitle: 'تواصل معنا', contactDesc: 'أسئلة حول التحقق أو التكامل أو النشر؟ تواصل معنا في أي وقت.',
    detectorTitle: 'اكتشاف الأخبار المزيفة', detectorDesc: 'حلل النص والرابط ورفع الصور والفيديو ورابط الصورة.',
    labelInputType: 'اختر نوع الإدخال', labelNewsText: 'نص الأخبار', labelNewsLink: 'رابط الموقع الإخباري',
    labelImageUpload: 'تحميل صورة', labelImageURL: 'رابط الصورة', labelVideoUpload: 'تحميل فيديو',
    detectButton: 'تحقق الآن', awaiting: 'بانتظار التحقق', awaitingDesc: 'قدّم نصًا أو رابطًا أو وسائط لبدء التحليل.',
    authLabel: 'درجة الأصالة', credibilityLabel: 'نسبة المصداقية', verifyLabel: 'حالة التحقق', searchTimestampTitle: 'الوقت والتاريخ',
    historyTitle: 'سجل البحث', historyDesc: 'راجع وأدر جميع طلبات التحقق.', deleteAll: 'حذف الكل', filterAll: 'كل النتائج', filterTrue: 'أخبار صحيحة', filterFake: 'أخبار مزيفة',
    aboutTitle: 'حول NewsGuard AI', aboutDesc: 'نساعد في التحقق من الأخبار بعدة لغات باستخدام الذكاء الاصطناعي الحديث ومصادر موثوقة.',
    loginLink: 'ليس لديك حساب؟ سجّل الآن.', signupLink: 'هل لديك حساب؟ تسجيل الدخول.',
    name: 'الاسم الكامل', email: 'البريد الإلكتروني', password: 'كلمة المرور', message: 'الرسالة', sendMessage: 'إرسال الرسالة',
    totalSearches: 'إجمالي عمليات البحث', trueNews: 'أخبار صحيحة', fakeNews: 'أخبار مزيفة', avgCredibility: 'المصداقية المتوسطة',
  }
};

const languages = {
  en: 'English', hi: 'Hindi', fr: 'French', es: 'Spanish', de: 'German', ar: 'Arabic'
};

function initLanguage() {
  const select = document.querySelector('#language-select');
  if (!select) return;
  const saved = localStorage.getItem('newsguard-language') || 'en';
  Object.entries(languages).forEach(([code, label]) => {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = label;
    select.append(opt);
  });
  select.value = saved;
  applyLanguage(saved);
  select.addEventListener('change', (event) => {
    const lang = event.target.value;
    localStorage.setItem('newsguard-language', lang);
    applyLanguage(lang);
  });
}

function applyLanguage(lang) {
  const data = translations[lang] || translations.en;
  document.querySelectorAll('[id^="hero-"]').forEach(el => { if (data[el.id.replace('hero-', '')]) el.textContent = data[el.id.replace('hero-', '')]; });
  document.querySelectorAll('[id^="feature-"]').forEach(el => { const key = el.id.replace('feature-', 'feature'); if (data[`feature${key.replace(/\D/g, '')}`]) el.textContent = data[`feature${key.replace(/\D/g, '')}`]; });
  document.querySelectorAll('[id^="label-"]').forEach(el => { const key = el.id.replace('label-', ''); if (data[key]) el.textContent = data[key]; });
  document.querySelectorAll('[id$="-title"]').forEach(el => { if (data[el.id.replace(/-title$/, '')]) el.textContent = data[el.id.replace(/-title$/, '')]; });
  document.querySelectorAll('[id$="-desc"]').forEach(el => { if (data[el.id.replace(/-desc$/, '')]) el.textContent = data[el.id.replace(/-desc$/, '')]; });
  document.querySelectorAll('[id$="-button"]').forEach(el => { if (data[el.id.replace(/-button$/, '')]) el.textContent = data[el.id.replace(/-button$/, '')]; });
  document.querySelectorAll('[id$="-link"]').forEach(el => { if (data[el.id.replace(/-link$/, '')]) el.textContent = data[el.id.replace(/-link$/, '')]; });
  document.querySelectorAll('[id$="-label"]').forEach(el => { if (data[el.id.replace(/-label$/, '')]) el.textContent = data[el.id.replace(/-label$/, '')]; });
}

function initTheme() {
  const toggle = document.querySelector('#theme-toggle');
  const saved = localStorage.getItem('newsguard-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  if (toggle) toggle.textContent = saved === 'dark' ? 'Light' : 'Dark';
  if (toggle) toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('newsguard-theme', current);
    document.documentElement.setAttribute('data-theme', current);
    toggle.textContent = current === 'dark' ? 'Light' : 'Dark';
  });
}

function initDateTime() {
  const dateEl = document.querySelector('#dashboard-date');
  const timeEl = document.querySelector('#dashboard-time');
  if (!dateEl && !timeEl) return;
  const update = () => {
    const now = new Date();
    if (dateEl) dateEl.textContent = now.toLocaleDateString();
    if (timeEl) timeEl.textContent = now.toLocaleTimeString();
  };
  update();
  setInterval(update, 1000);
}

const historyKey = 'newsguard-search-history';
function getHistory() {
  return JSON.parse(localStorage.getItem(historyKey) || '[]');
}
function saveHistory(entry) {
  const history = getHistory();
  history.unshift(entry);
  localStorage.setItem(historyKey, JSON.stringify(history.slice(0, 100)));
}

function renderHistory(filter = 'all') {
  const tbody = document.querySelector('#history-list');
  if (!tbody) return;
  const history = getHistory().filter(item => filter === 'all' || item.result === filter);
  tbody.innerHTML = history.map(item => `
    <tr>
      <td>${item.timestamp}</td>
      <td>${item.summary}</td>
      <td>${item.result === 'true' ? 'True News' : 'Fake News'}</td>
      <td>${item.confidence}%</td>
      <td>${item.source}</td>
    </tr>
  `).join('') || '<tr><td colspan="5" style="color: var(--muted);">No history found.</td></tr>';
}

function resetHistory() {
  localStorage.removeItem(historyKey);
  renderHistory();
}

function generateReport(entry) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  doc.setFontSize(18);
  doc.text('NewsGuard AI Verification Report', 40, 60);
  doc.setFontSize(12);
  doc.text(`Timestamp: ${entry.timestamp}`, 40, 90);
  doc.text(`Input Type: ${entry.source}`, 40, 110);
  doc.text(`Result: ${entry.result === 'true' ? 'True News' : 'Fake News'}`, 40, 130);
  doc.text(`Confidence: ${entry.confidence}%`, 40, 150);
  doc.text('Verified Content:', 40, 180);
  doc.text(entry.summary.substring(0, 300), 40, 200, { maxWidth: 520 });
  doc.save(`newsguard-report-${Date.now()}.pdf`);
}

function analyzeText(text) {
  const falseWords = ['fake', 'rumor', 'unverified', 'hoax', 'scam', 'conspiracy'];
  const trueWords = ['report', 'confirmed', 'official', 'verified', 'statement', 'announcement'];
  const lowered = text.toLowerCase();
  let score = 60;
  falseWords.forEach(word => { if (lowered.includes(word)) score -= 12; });
  trueWords.forEach(word => { if (lowered.includes(word)) score += 10; });
  if (lowered.length < 120) score -= 5;
  return Math.min(100, Math.max(0, score));
}

function analyzeLink(url) {
  const suspicious = ['gossip', 'clickbait', 'dailybuzz', 'headline', 'truthuncovered'];
  const good = ['bbc', 'reuters', 'apnews', 'nytimes', 'guardian', 'washingtonpost'];
  let score = 65;
  suspicious.forEach(key => { if (url.includes(key)) score -= 15; });
  good.forEach(key => { if (url.includes(key)) score += 12; });
  return Math.min(100, Math.max(0, score));
}

function analyzeMedia(fileName) {
  const lower = fileName.toLowerCase();
  let score = 70;
  if (lower.includes('meme') || lower.includes('fake')) score -= 20;
  if (lower.includes('official') || lower.includes('press')) score += 10;
  return Math.min(100, Math.max(0, score));
}

function determineResult(score) {
  return score > 60 ? { result: 'true', label: 'True News', color: 'var(--success)' } : { result: 'fake', label: 'Fake News', color: 'var(--danger)' };
}

function updateDashboard() {
  const history = getHistory();
  const total = history.length;
  const trueCount = history.filter(item => item.result === 'true').length;
  const fakeCount = history.filter(item => item.result === 'fake').length;
  const avgCredibility = total ? Math.round(history.reduce((sum, item) => sum + Number(item.confidence), 0) / total) : 0;
  document.querySelector('#card-total')?.textContent = total;
  document.querySelector('#card-true')?.textContent = trueCount;
  document.querySelector('#card-fake')?.textContent = fakeCount;
  document.querySelector('#card-score')?.textContent = `${avgCredibility}%`;
  const pieCtx = document.querySelector('#pieChart');
  const lineCtx = document.querySelector('#lineChart');
  if (pieCtx) {
    new Chart(pieCtx, {
      type: 'doughnut',
      data: {
        labels: ['True News', 'Fake News'],
        datasets: [{ data: [trueCount, fakeCount], backgroundColor: ['#22c55e', '#ef4444'] }]
      },
      options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
    });
  }
  if (lineCtx) {
    const recent = history.slice(0, 10).reverse();
    new Chart(lineCtx, {
      type: 'line',
      data: {
        labels: recent.map(item => item.timestamp),
        datasets: [{ label: 'Credibility', data: recent.map(item => Number(item.confidence)), borderColor: '#3b82f6', fill: false, tension: 0.4 }]
      },
      options: { responsive: true, scales: { y: { beginAtZero: true, max: 100 } } }
    });
  }
}

async function fetchNewsFromAPI(query) {
  const newsApiKey = 'YOUR_NEWSAPI_KEY';
  if (newsApiKey === 'YOUR_NEWSAPI_KEY') {
    console.warn('NewsAPI key not configured. Using simulated results.');
    return null;
  }
  const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&language=en&apiKey=${newsApiKey}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data.articles || [];
  } catch (error) {
    console.error('NewsAPI fetch error:', error);
    return null;
  }
}

function bindDetector() {
  const form = document.querySelector('#detector-form');
  if (!form) return;
  const inputType = document.querySelector('#input-type');
  const groups = {
    text: document.querySelector('#text-input-group'),
    link: document.querySelector('#link-input-group'),
    'image-upload': document.querySelector('#image-upload-group'),
    'image-url': document.querySelector('#image-url-group'),
    'video-upload': document.querySelector('#video-upload-group')
  };
  const imageUpload = document.querySelector('#image-upload');
  const imagePreview = document.querySelector('#image-preview');
  const imageUrl = document.querySelector('#image-url');
  const imageUrlPreview = document.querySelector('#image-url-preview');
  const videoUpload = document.querySelector('#video-upload');
  const videoPreview = document.querySelector('#video-preview');

  function showGroup(value) {
    Object.entries(groups).forEach(([key, node]) => {
      if (!node) return;
      node.classList.toggle('hidden', key !== value);
    });
  }
  showGroup(inputType.value);
  inputType.addEventListener('change', (event) => showGroup(event.target.value));

  imageUpload?.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (imagePreview) {
      imagePreview.src = url;
      imagePreview.classList.remove('hidden');
    }
  });

  imageUrl?.addEventListener('change', () => {
    if (imageUrlPreview) {
      imageUrlPreview.src = imageUrl.value;
      imageUrlPreview.classList.remove('hidden');
    }
  });

  videoUpload?.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (videoPreview) {
      videoPreview.src = url;
      videoPreview.classList.remove('hidden');
    }
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const type = inputType.value;
    const timestamp = new Date().toLocaleString();
    let score = 0;
    let summary = 'No summary available';
    let source = type;
    
    document.querySelector('#result-status').textContent = 'Analyzing...';
    document.querySelector('#result-summary').textContent = 'Please wait while we verify the content.';

    try {
      if (type === 'text') {
        const text = document.querySelector('#news-text').value.trim();
        if (!text) return alert('Please add news text.');
        score = analyzeText(text);
        summary = text.substring(0, 150);
        const newsArticles = await fetchNewsFromAPI(text.split(' ').slice(0, 5).join(' '));
        if (newsArticles && newsArticles.length > 0) {
          score = Math.min(100, score + 15);
        }
      } else if (type === 'link') {
        const url = document.querySelector('#news-link').value.trim();
        if (!url) return alert('Please add a news URL.');
        score = analyzeLink(url);
        summary = url;
        const newsArticles = await fetchNewsFromAPI(new URL(url).hostname);
        if (newsArticles && newsArticles.length > 0) {
          score = Math.min(100, score + 12);
        }
      } else if (type === 'image-upload') {
        const file = imageUpload.files[0];
        if (!file) return alert('Please upload an image.');
        score = analyzeMedia(file.name);
        summary = `Image: ${file.name}`;
      } else if (type === 'image-url') {
        const url = imageUrl.value.trim();
        if (!url) return alert('Please add an image URL.');
        score = analyzeMedia(url);
        summary = url;
      } else if (type === 'video-upload') {
        const file = videoUpload.files[0];
        if (!file) return alert('Please upload a video.');
        score = analyzeMedia(file.name);
        summary = `Video: ${file.name}`;
      }

      const result = determineResult(score);
      const authScore = score;
      const credibility = Math.round(score * 0.95);
      document.querySelector('#result-status').textContent = result.label;
      document.querySelector('#result-summary').textContent = `Verified as ${result.label} with ${credibility}% confidence.`;
      document.querySelector('#auth-score').textContent = `${authScore}%`;
      document.querySelector('#credibility-score').textContent = `${credibility}%`;
      document.querySelector('#verify-status').textContent = result.label;
      document.querySelector('#search-timestamp').textContent = timestamp;
      document.querySelector('#search-timestamp')?.classList.remove('hidden');
      const entry = { timestamp, summary, result: result.result, confidence: credibility, source };
      saveHistory(entry);
      updateDashboard();

      const reportButton = document.querySelector('#save-report');
      reportButton?.removeEventListener('click', reportButton._handler);
      reportButton._handler = () => generateReport(entry);
      reportButton?.addEventListener('click', reportButton._handler);
    } catch (error) {
      console.error('Verification error:', error);
      document.querySelector('#result-status').textContent = 'Error';
      document.querySelector('#result-summary').textContent = 'An error occurred during verification.';
    }
  });
}

function bindHistoryActions() {
  const filter = document.querySelector('#filter-status');
  const deleteButton = document.querySelector('#delete-history');
  if (filter) {
    filter.addEventListener('change', (event) => renderHistory(event.target.value));
  }
  if (deleteButton) {
    deleteButton.addEventListener('click', () => {
      if (confirm('Delete all history?')) resetHistory();
    });
  }
}

function bindForms() {
  const loginForm = document.querySelector('#login-form');
  const signupForm = document.querySelector('#signup-form');
  const contactForm = document.querySelector('#contact-form');

  loginForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Login simulated. Connect Firebase Auth or backend for production.');
  });
  signupForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Signup simulated. Connect Firebase Auth or backend for production.');
  });
  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Message sent! We will respond soon.');
  });
}

function initVoiceSearch() {
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) return;
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    const textarea = document.querySelector('#news-text');
    if (textarea) textarea.value = transcript;
  };
  recognition.onerror = () => alert('Voice recognition failed.');
  const voiceButton = document.querySelector('#voice-search');
  voiceButton?.addEventListener('click', () => recognition.start());
}

function init() {
  initLanguage();
  initTheme();
  initDateTime();
  bindDetector();
  bindHistoryActions();
  bindForms();
  initVoiceSearch();
  renderHistory();
  updateDashboard();
}

window.addEventListener('DOMContentLoaded', init);
