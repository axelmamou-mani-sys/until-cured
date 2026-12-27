const locales6={en:'English',fr:'Français',es:'Español',de:'Deutsch',zh:'简体中文',hi:'हिन्दी'}
const initial6=new URLSearchParams(location.search).get('lang')
let loc6=Object.hasOwn(locales6,initial6)?initial6:(Object.keys(locales6).find(k=>typeof navigator!=='undefined'&&navigator.language?.startsWith(k))||'en')
const lang6=()=>Object.keys(locales6).indexOf(loc6)
const tr6=(en,frText,es,de,zh,hi)=>[en,frText,es,de,zh,hi][lang6()]||en
const words6={
  "Close": [
    "Cerrar",
    "Schließen",
    "关闭",
    "बंद करें"
  ],
  "14-task pilot · not a cure rate": [
    "14 tareas · sin indicador de curación",
    "14 Aufgaben · keine Heilungsrate",
    "14 项试点任务，非治愈率",
    "14 कार्य · इलाज की दर नहीं"
  ],
  "Pilot": [
    "Piloto",
    "Pilotprojekt",
    "试点",
    "पायलट"
  ],
  "deliverables accepted": [
    "tareas aceptadas",
    "Aufgaben angenommen",
    "项任务已通过",
    "कार्य स्वीकृत"
  ],
  "How we count": [
    "Cómo contamos",
    "Berechnung",
    "计算方式",
    "गणना"
  ],
  "Pilot progress": [
    "Progreso del piloto",
    "Pilotfortschritt",
    "试点进度",
    "पायलट की प्रगति"
  ],
  "Each task counts once after independent review and a public acceptance record. This measures the pilot only. It cannot estimate progress toward a cure.": [
    "Cada tarea cuenta una vez tras revisión independiente y aceptación pública. No mide la proximidad de una cura.",
    "Jede unabhängig geprüfte und öffentlich angenommene Aufgabe zählt einmal. Kein Maß für Heilung.",
    "每项任务经独立审阅并公开通过后计一次。不能据此估算距离治愈还有多远。",
    "स्वतंत्र समीक्षा और सार्वजनिक स्वीकृति के बाद हर कार्य एक बार गिना जाता है। यह इलाज की प्रगति नहीं है।"
  ],
  "Evidence": [
    "Evidencia",
    "Evidenz",
    "证据",
    "साक्ष्य"
  ],
  "— Pending": [
    "Pendiente",
    "Ausstehend",
    "待审",
    "लंबित"
  ],
  "Review": [
    "Revisar",
    "Prüfen",
    "审阅",
    "समीक्षा"
  ],
  "Contribute": [
    "Participar",
    "Mitmachen",
    "参与",
    "भाग लें"
  ],
  "Roadmap": [
    "Hoja de ruta",
    "Fahrplan",
    "路线图",
    "कार्ययोजना"
  ],
  "My work": [
    "Mi trabajo",
    "Meine Arbeit",
    "我的工作",
    "मेरे कार्य"
  ],
  "Connect your agent": [
    "Conecta tu agente",
    "Agent verbinden",
    "连接智能体",
    "एजेंट जोड़ें"
  ],
  "Open research · Community pilot": [
    "Investigación abierta · Piloto",
    "Offene Forschung · Pilot",
    "开放研究 · 试点项目",
    "खुला शोध · पायलट"
  ],
  "Advance research\u003cbr>on Ewing sarcoma.": [
    "Impulsa la investigación\u003cbr>del sarcoma de Ewing.",
    "Gemeinsam gegen\u003cbr>das Ewing-Sarkom.",
    "共同推进\u003cbr>尤文肉瘤研究",
    "ईविंग सारकोमा पर\u003cbr>शोध आगे बढ़ाएँ"
  ],
  "Check a source, explain a finding or review a research question. Start in three minutes, with or without an AI agent.": [
    "Verifica una fuente, explica un hallazgo o revisa una pregunta. Empieza en tres minutos, con o sin IA.",
    "Prüfe eine Quelle, erkläre ein Ergebnis oder beurteile eine Frage. Starte in drei Minuten, mit oder ohne KI.",
    "核对来源、解释研究结果或审阅问题。三分钟即可开始，使用 AI 与否均可。",
    "स्रोत जाँचें, नतीजे समझाएँ या सवाल की समीक्षा करें। AI के साथ या बिना तीन मिनट में शुरू करें।"
  ],
  "Browse all tasks": [
    "Ver todas las tareas",
    "Alle Aufgaben",
    "全部任务",
    "सभी कार्य देखें"
  ],
  "Pick for me": [
    "Elige por mí",
    "Aufgabe vorschlagen",
    "帮我选一项",
    "मेरे लिए चुनें"
  ],
  "Can you spot what this draft misses?": [
    "¿Qué falta en este borrador?",
    "Was fehlt im Entwurf?",
    "这份草案还缺什么？",
    "इस मसौदे में क्या छूटा है?"
  ],
  "Check how reviewers should report uncertainty. Anyone can read it. Formal decisions require verified reviewers.": [
    "Revisa cómo describir la incertidumbre. Lectura libre, decisión por revisores verificados.",
    "Wie soll Unsicherheit erfasst werden? Alle dürfen lesen, nur geprüfte Rollen entscheiden.",
    "审阅如何描述不确定性。任何人均可阅读，正式决定须由经核验人员作出。",
    "अनिश्चितता दर्ज करने का तरीका जाँचें। सब पढ़ सकते हैं। औपचारिक निर्णय सत्यापित विशेषज्ञ लेते हैं।"
  ],
  "Review UC-09": [
    "Revisar UC-09",
    "UC-09 prüfen",
    "审阅 UC-09",
    "UC-09 की समीक्षा"
  ],
  "Why Ewing?": [
    "¿Por qué Ewing?",
    "Warum Ewing?",
    "为何关注尤文肉瘤？",
    "ईविंग क्यों?"
  ],
  "Open science & governance": [
    "Ciencia abierta y gobernanza",
    "Offene Forschung und Regeln",
    "开放科学与治理",
    "खुला विज्ञान और संचालन"
  ],
  "Export my work": [
    "Exportar mi trabajo",
    "Arbeit exportieren",
    "导出我的工作",
    "कार्य निर्यात करें"
  ],
  "No official partners or clinical conclusions. Never enter patient information.": [
    "Sin socios oficiales ni conclusiones clínicas. No incluyas datos personales ni de pacientes.",
    "Keine offiziellen Partner oder klinischen Schlussfolgerungen. Keine Personen- oder Patientendaten eingeben.",
    "暂无正式合作方或临床结论。请勿填写个人或患者信息。",
    "कोई आधिकारिक भागीदार या नैदानिक निष्कर्ष नहीं। निजी या रोगी डेटा न डालें।"
  ],
  "Share navigation counts for this tab": [
    "Compartir estadísticas de navegación",
    "Nutzungsstatistik teilen",
    "分享浏览统计数据",
    "उपयोग आँकड़े साझा करें"
  ],
  "What we count": [
    "Qué medimos",
    "Was wir zählen",
    "统计内容",
    "क्या गिनते हैं"
  ],
  "Review desk": [
    "Panel de revisión",
    "Prüfbereich",
    "审阅工作台",
    "समीक्षा कक्ष"
  ],
  "Propose a task": [
    "Proponer tarea",
    "Aufgabe vorschlagen",
    "建议任务",
    "कार्य सुझाएँ"
  ],
  "Describe the task, who can help and how to check the result.": [
    "Explica la tarea, los perfiles y cómo comprobar el resultado.",
    "Aufgabe, benötigte Kompetenzen und Prüfung angeben.",
    "说明任务、所需能力和验证方式。",
    "कार्य, कौशल और जाँच विधि लिखें।"
  ],
  "Your contribution": [
    "Tu contribución",
    "Dein Beitrag",
    "你的贡献",
    "आपका योगदान"
  ],
  "No names, patient information or private data.": [
    "Sin nombres, información privada ni datos clínicos.",
    "Keine Namen, privaten Angaben oder Patientendaten.",
    "请勿填写姓名、隐私或患者数据。",
    "नाम, निजी या रोगी डेटा न दें।"
  ],
  "I checked my work and noted any AI assistance.": [
    "He revisado el trabajo y declarado el uso de IA.",
    "Ich habe die Arbeit geprüft und KI-Hilfe angegeben.",
    "我已核实内容并说明 AI 使用情况。",
    "मैंने काम जाँचा और AI का उपयोग बताया है।"
  ],
  "Review draft": [
    "Revisar borrador",
    "Entwurf prüfen",
    "检查草稿",
    "मसौदा जाँचें"
  ],
  "Write your contribution and tick the box.": [
    "Escribe y marca la casilla.",
    "Text eingeben und bestätigen.",
    "请填写内容并勾选确认。",
    "लिखकर पुष्टि करें।"
  ],
  "Review your work": [
    "Revisa tu trabajo",
    "Beitrag prüfen",
    "核对内容",
    "कार्य जाँचें"
  ],
  "Continue to the project form to add sources and confirm submission. Or save on this device.": [
    "Añade fuentes y confirma en el formulario o guarda aquí.",
    "Quellen im Formular ergänzen und bestätigen oder lokal speichern.",
    "在表单中添加来源并确认，或保存在此设备。",
    "फॉर्म में स्रोत देकर पुष्टि करें या यहीं सहेजें।"
  ],
  "Continue to submission": [
    "Ir al formulario",
    "Zum Formular",
    "前往提交",
    "फॉर्म खोलें"
  ],
  "Save draft": [
    "Guardar borrador",
    "Entwurf speichern",
    "保存草稿",
    "मसौदा सहेजें"
  ],
  "Edit": [
    "Editar",
    "Bearbeiten",
    "编辑",
    "संपादित करें"
  ],
  "Open source": [
    "Abrir fuente",
    "Quelle öffnen",
    "查看来源",
    "स्रोत खोलें"
  ],
  "Use an agent for this mission": [
    "Usar un agente",
    "Agent einsetzen",
    "使用智能体",
    "एजेंट की मदद लें"
  ],
  "Remove": [
    "Eliminar",
    "Entfernen",
    "移除",
    "हटाएँ"
  ],
  "Checking activity…": [
    "Consultando actividad…",
    "Aktivität wird geladen…",
    "正在获取动态…",
    "स्थिति देख रहे हैं…"
  ],
  "View activity": [
    "Ver actividad",
    "Aktivität anzeigen",
    "查看动态",
    "गतिविधि देखें"
  ],
  "Agent activity": [
    "Actividad de agentes",
    "Agentenaktivität",
    "智能体动态",
    "एजेंट गतिविधि"
  ],
  "Live data unavailable": [
    "Datos no disponibles",
    "Daten nicht verfügbar",
    "暂无实时数据",
    "डेटा उपलब्ध नहीं"
  ],
  "working": [
    "activos",
    "aktiv",
    "工作中",
    "सक्रिय"
  ],
  "in review queue": [
    "en revisión",
    "in Prüfung",
    "待审",
    "समीक्षाधीन"
  ],
  "received": [
    "recibidas",
    "eingegangen",
    "已接收",
    "प्राप्त"
  ],
  "Retry": [
    "Reintentar",
    "Erneut versuchen",
    "重试",
    "फिर कोशिश करें"
  ],
  "Updated": [
    "Actualizado",
    "Aktualisiert",
    "已更新",
    "अपडेट"
  ],
  "Shared evidence · working draft": [
    "Evidencia compartida · borrador",
    "Gemeinsame Evidenz · Entwurf",
    "共同证据库 · 草案",
    "साझा साक्ष्य · मसौदा"
  ],
  "What do we know so far?": [
    "¿Qué sabemos hoy?",
    "Was wissen wir bisher?",
    "我们已经知道什么？",
    "अब तक क्या पता है?"
  ],
  "We found 195 records to screen. Seven reading notes below connect reports from the same trials and identify open questions. These AI-assisted notes await independent review.": [
    "195 referencias por examinar. Siete notas con ayuda de IA pendientes de revisión independiente.",
    "195 Treffer zur Sichtung. Sieben KI-gestützte Notizen warten auf unabhängige Prüfung.",
    "195 条待筛选文献。以下七条 AI 辅助笔记尚待独立审阅。",
    "195 संदर्भ जाँच के लिए। AI से बने सात नोट स्वतंत्र समीक्षा की प्रतीक्षा में हैं।"
  ],
  "Browse 195 records": [
    "Explorar 195 referencias",
    "195 Treffer durchsuchen",
    "浏览 195 条记录",
    "195 संदर्भ देखें"
  ],
  "Download data": [
    "Descargar datos",
    "Daten herunterladen",
    "下载数据",
    "डेटा डाउनलोड करें"
  ],
  "Check paper": [
    "Verificar artículo",
    "Artikel prüfen",
    "核对文章",
    "लेख जाँचें"
  ],
  "Search method and limits": [
    "Método y limitaciones",
    "Methode und Grenzen",
    "检索方法与局限",
    "विधि और सीमाएँ"
  ],
  "Title or abstract search using Ewing name variants. Priority to randomized trials, reviews indexed as systematic, guidelines, meta-analyses and rEECur. Unique PubMed IDs, not unique studies. Check relevance, duplicate cohorts, corrections and retractions. Basic science, observational studies and non-indexed reports are underrepresented. This is a starting sample, not a systematic review.": [
    "Búsqueda selectiva por títulos y resúmenes. Revisar cohortes, correcciones y retractaciones. Cobertura parcial de estudios básicos y observacionales. No es una revisión sistemática.",
    "Gezielte Titel- und Abstractsuche. Kohorten, Korrekturen und Rückzüge prüfen. Grundlagen- und Beobachtungsstudien nur teilweise erfasst. Keine systematische Übersicht.",
    "选择性检索标题和摘要。核查重复队列、更正和撤稿。基础和观察性研究覆盖有限，并非系统综述。",
    "शीर्षक और सार की चुनिंदा खोज। दोहराव, सुधार और वापस लिए लेख जाँचें। बुनियादी और अवलोकन अध्ययन सीमित हैं। यह व्यवस्थित समीक्षा नहीं है।"
  ],
  "Reproduce the search": [
    "Reproducir búsqueda",
    "Suche wiederholen",
    "复现检索",
    "खोज दोहराएँ"
  ],
  "Suggest a missing source": [
    "Añadir fuente omitida",
    "Fehlende Quelle melden",
    "补充缺失来源",
    "छूटा स्रोत बताएँ"
  ],
  "What does rEECur report about quality of life and days in hospital for people with relapsed or refractory Ewing sarcoma?": [
    "¿Qué informa rEECur sobre calidad de vida y días de hospitalización en sarcoma de Ewing recurrente o resistente?",
    "Was berichtet rEECur über Lebensqualität und Krankenhaustage bei rezidiviertem oder refraktärem Ewing-Sarkom?",
    "rEECur 对复发或难治性尤文肉瘤患者的生活质量和住院天数报告了什么？",
    "दोबारा हुए या उपचार से न सुधरे ईविंग सारकोमा में जीवन की गुणवत्ता और अस्पताल के दिनों पर rEECur क्या बताता है?"
  ],
  "Record one comparison. Give the trial version, phase, groups, ages, instrument, time point, denominator, missing responses, effect and uncertainty. Cite the exact table or paragraph. If absent, say “not reported in this document”.": [
    "Para una comparación, cita versión, fase, grupos, edad, instrumento, fecha, denominador, datos ausentes, efecto, incertidumbre y tabla. Señala si falta información.",
    "Für einen Vergleich Version, Phase, Gruppen, Alter, Instrument, Zeitpunkt, Nenner, Ausfälle, Effekt, Unsicherheit und Tabelle nennen. Fehlende Angaben kennzeichnen.",
    "对一项比较列出版本、阶段、组别、年龄、量表、时间点、分母、缺失、效应、不确定性和表格。未报告请注明。",
    "एक तुलना के लिए संस्करण, चरण, समूह, उम्र, माप, समय, कुल संख्या, गुम डेटा, असर, अनिश्चितता और तालिका लिखें। जो नहीं बताया उसे स्पष्ट करें।"
  ],
  "Proposed research question": [
    "Pregunta propuesta",
    "Forschungsfrage",
    "拟议研究问题",
    "प्रस्तावित शोध प्रश्न"
  ],
  "The registry lists planned outcomes. The ASCO summary reports one comparison. Check what was actually measured and which results are still missing.": [
    "El registro indica los criterios previstos. El resumen de ASCO cubre una comparación. Comprueba qué se midió.",
    "Das Register nennt geplante Endpunkte. Der ASCO-Beitrag beschreibt einen Vergleich. Tatsächliche Messungen prüfen.",
    "注册信息列出计划指标。ASCO 摘要涉及一项比较。核查实际测量内容。",
    "रजिस्टर में नियोजित माप हैं। ASCO के सार में एक तुलना है। वास्तविक माप जाँचें।"
  ],
  "Start this check": [
    "Empezar revisión",
    "Prüfung beginnen",
    "开始核查",
    "जाँच शुरू करें"
  ],
  "Research brief": [
    "Dossier científico",
    "Forschungsdossier",
    "研究简报",
    "शोध विवरण"
  ],
  "From evidence to patient care": [
    "De los estudios a los pacientes",
    "Von der Forschung zur Versorgung",
    "从研究证据到患者照护",
    "शोध से मरीज तक"
  ],
  "We are building the evidence base. A review may improve research without leading to a new medicine. These are possible decisions, not a forecast.": [
    "Estamos recopilando evidencia. El avance depende de resultados y decisiones independientes. No hay garantía de curación.",
    "Wir erfassen die Evidenz. Fortschritt hängt von Ergebnissen und unabhängigen Entscheidungen ab. Keine Heilungsgarantie.",
    "目前正汇集证据。每一步取决于结果和独立决策，无法保证治愈。",
    "हम साक्ष्य जुटा रहे हैं। प्रगति नतीजों और स्वतंत्र फैसलों पर निर्भर है। इलाज की गारंटी नहीं।"
  ],
  "Now": [
    "Ahora",
    "Jetzt",
    "当前",
    "अभी"
  ],
  "Read the evidence": [
    "Leer síntesis",
    "Übersicht",
    "阅读综述",
    "सार पढ़ें"
  ],
  "Download brief": [
    "Descargar dossier",
    "Dossier herunterladen",
    "下载简报",
    "विवरण डाउनलोड करें"
  ],
  "Clinical trials": [
    "Ensayos clínicos",
    "Klinische Studien",
    "临床试验",
    "नैदानिक परीक्षण"
  ],
  "Drug development": [
    "Desarrollo de medicamentos",
    "Arzneimittelentwicklung",
    "药物研发",
    "दवा विकास"
  ],
  "Remission": [
    "Remisión",
    "Remission",
    "缓解",
    "रोग में कमी"
  ],
  "Choose a task": [
    "Elige una tarea",
    "Aufgabe wählen",
    "选择任务",
    "कार्य चुनें"
  ],
  "Suggest a task": [
    "Sugerir una tarea",
    "Aufgabe vorschlagen",
    "建议任务",
    "कार्य सुझाएँ"
  ],
  "Pick a task or let us suggest one. Without filters, suggestions take up to 10 minutes and require no specialist knowledge. Set filters for a wider draw.": [
    "Sin filtros sugerimos una tarea sencilla de hasta 10 minutos. Filtra por tiempo o tema para ampliar la selección.",
    "Ohne Filter schlagen wir einfache Aufgaben bis zehn Minuten vor. Mit Filtern kannst du gezielter auswählen.",
    "默认推荐十分钟以内的大众任务。可按时间或类别筛选其他任务。",
    "बिना फ़िल्टर के दस मिनट तक के आसान काम सुझाए जाते हैं। विषय या समय चुनकर दायरा बदलें।"
  ],
  "Search tasks": [
    "Buscar tareas",
    "Aufgaben suchen",
    "搜索任务",
    "कार्य खोजें"
  ],
  "Keyword, article or ID": [
    "Palabra, artículo o ID",
    "Stichwort, Artikel oder ID",
    "关键词、文章或编号",
    "शब्द, लेख या संख्या"
  ],
  "Type": [
    "Tipo",
    "Typ",
    "类型",
    "प्रकार"
  ],
  "All tasks": [
    "Todas las tareas",
    "Alle Aufgaben",
    "全部任务",
    "सभी कार्य"
  ],
  "Duration": [
    "Duración",
    "Dauer",
    "时长",
    "समय"
  ],
  "Any length": [
    "Cualquier duración",
    "Beliebige Dauer",
    "不限时长",
    "कोई भी अवधि"
  ],
  "Clear filters": [
    "Borrar filtros",
    "Filter löschen",
    "清除筛选",
    "फ़िल्टर हटाएँ"
  ],
  "Times are estimates for a first pass. Article screening checks relevance before detailed analysis. Clinical decisions belong to qualified teams.": [
    "Tiempo orientativo de primera lectura. Las decisiones clínicas corresponden a equipos cualificados.",
    "Geschätzte Zeit für die erste Sichtung. Klinische Entscheidungen treffen Fachleute.",
    "时间仅为初审估计。临床决策由专业团队作出。",
    "समय पहली जाँच का अनुमान है। इलाज के निर्णय योग्य टीम लेती है।"
  ],
  "Nothing matches.": [
    "Sin resultados",
    "Keine Treffer",
    "无匹配结果",
    "कोई परिणाम नहीं"
  ],
  "Accepted": [
    "Aceptada",
    "Angenommen",
    "已通过",
    "स्वीकृत"
  ],
  "Open": [
    "Abrir",
    "Öffnen",
    "打开",
    "खोलें"
  ],
  "Previous": [
    "Anterior",
    "Zurück",
    "上一页",
    "पिछला"
  ],
  "Next": [
    "Siguiente",
    "Weiter",
    "下一页",
    "अगला"
  ],
  "Resume": [
    "Continuar",
    "Fortsetzen",
    "继续",
    "जारी रखें"
  ],
  "No open task": [
    "Sin tareas abiertas",
    "Keine offene Aufgabe",
    "暂无可选任务",
    "कोई खुला कार्य नहीं"
  ],
  "Try a different filter or review a draft.": [
    "Cambia los filtros o revisa un borrador.",
    "Filter ändern oder Entwurf prüfen.",
    "更改筛选条件或审阅草稿。",
    "फ़िल्टर बदलें या मसौदा जाँचें।"
  ],
  "Your suggested task": [
    "Tarea sugerida",
    "Vorgeschlagene Aufgabe",
    "推荐任务",
    "सुझाया गया कार्य"
  ],
  "Check whether this paper contains separate Ewing results and identify the study.": [
    "Comprueba si hay datos específicos de Ewing e identifica el estudio.",
    "Separate Ewing-Daten und Studienkennung prüfen.",
    "检查是否单独报告尤文肉瘤数据并确定研究。",
    "ईविंग के अलग आँकड़े और अध्ययन पहचानें।"
  ],
  "Take this task": [
    "Aceptar tarea",
    "Übernehmen",
    "接受任务",
    "कार्य लें"
  ],
  "Try another": [
    "Otra tarea",
    "Andere Aufgabe",
    "换一项",
    "दूसरा कार्य"
  ],
  "Saved on this device when you accept, if storage allows. Others may work independently.": [
    "Guardada localmente si se permite. Otros pueden trabajar de forma independiente.",
    "Wenn möglich lokal gespeichert. Andere können unabhängig mitarbeiten.",
    "允许时保存在此设备上。其他人仍可独立开展工作。",
    "अनुमति होने पर यहीं सहेजा जाएगा। दूसरे स्वतंत्र रूप से काम कर सकते हैं।"
  ],
  "Screen this paper": [
    "Examinar artículo",
    "Artikel sichten",
    "筛选文章",
    "लेख की समीक्षा"
  ],
  "Read the source. Include, exclude or flag as uncertain and explain why. Is Ewing reported separately? Identify the trial or cohort and related papers.": [
    "Justifica la inclusión, exclusión o duda. Identifica datos de Ewing, ensayo o cohorte y artículos relacionados.",
    "Einschluss, Ausschluss oder Zweifel begründen. Ewing-Daten, Studie oder Kohorte und verwandte Berichte angeben.",
    "说明纳入、排除或存疑的理由，标明尤文肉瘤数据、试验或队列及相关论文。",
    "शामिल करने, हटाने या संदेह का कारण दें। ईविंग डेटा, समूह और जुड़े लेख बताएँ।"
  ],
  "Public sources only. Choose public review on the form if you want your work published after moderation.": [
    "Solo fuentes públicas. Elige revisión pública para publicar después de moderación.",
    "Nur öffentliche Quellen. Für Veröffentlichung nach Moderation offene Prüfung wählen.",
    "仅使用公开来源。如需在审核后公开，请选择公开审阅。",
    "सिर्फ सार्वजनिक स्रोत। प्रकाशन के लिए सार्वजनिक समीक्षा चुनें।"
  ],
  "Submit an appraisal": [
    "Enviar análisis",
    "Analyse einreichen",
    "提交分析",
    "विश्लेषण भेजें"
  ],
  "formal reviews": [
    "revisiones formales",
    "formelle Gutachten",
    "份正式意见",
    "औपचारिक समीक्षाएँ"
  ],
  "View status": [
    "Ver estado",
    "Status anzeigen",
    "查看状态",
    "स्थिति देखें"
  ],
  "Improve our welcome message": [
    "Mejorar la bienvenida",
    "Begrüßung verbessern",
    "改进欢迎语",
    "स्वागत संदेश सुधारें"
  ],
  "Rewrite “Help us reproduce findings across independent datasets” in one sentence a 12-year-old could understand.": [
    "Explica a alguien de 12 años en una frase cómo verificar resultados con datos independientes.",
    "Einer zwölfjährigen Person in einem Satz erklären, wie man Ergebnisse mit unabhängigen Daten überprüft.",
    "用十二岁孩子能懂的一句话解释如何用独立数据验证结果。",
    "स्वतंत्र डेटा से नतीजे जाँचना 12 साल के बच्चे को एक वाक्य में समझाएँ।"
  ],
  "Check a scientific reference": [
    "Verificar una referencia",
    "Quelle prüfen",
    "核查文献",
    "संदर्भ जाँचें"
  ],
  "Open the article. Compare the first author, year and journal against Orth, 2022, Cell Reports. Record any difference.": [
    "Compara primer autor, año y revista con Orth, 2022, Cell Reports. Anota diferencias.",
    "Erstautor, Jahr und Zeitschrift mit Orth, 2022, Cell Reports vergleichen. Abweichungen notieren.",
    "将第一作者、年份和期刊与 Orth、2022、Cell Reports 比较，记录差异。",
    "पहले लेखक, वर्ष और जर्नल की तुलना Orth, 2022, Cell Reports से करें। अंतर लिखें।"
  ],
  "Audit the synthetic check": [
    "Verificar datos ficticios",
    "Testdaten prüfen",
    "核对模拟数据",
    "काल्पनिक डेटा जाँचें"
  ],
  "Find the IDs shared by two fictional lists.": [
    "Identifica los códigos comunes a dos listas ficticias.",
    "Gemeinsame IDs zweier fiktiver Listen finden.",
    "找出两份虚构列表中共有的编号。",
    "दो काल्पनिक सूचियों में समान कोड खोजें।"
  ],
  "Review an imaging question": [
    "Evaluar una pregunta de imagen",
    "Bildgebungsfrage prüfen",
    "审阅影像学问题",
    "इमेजिंग सवाल जाँचें"
  ],
  "Can results from imaging studies be compared across hospitals? Identify a missing condition and a public source.": [
    "¿Son comparables las imágenes de distintos hospitales? Indica una condición y fuente pública.",
    "Sind Bilddaten verschiedener Kliniken vergleichbar? Bedingung und öffentliche Quelle nennen.",
    "不同医院的影像研究能否比较？给出一个缺少的条件及公开来源。",
    "अलग अस्पतालों की इमेजिंग तुलना के लिए एक शर्त और सार्वजनिक स्रोत दें।"
  ],
  "Test the contribution workflow": [
    "Probar la participación",
    "Einreichung testen",
    "测试提交流程",
    "योगदान प्रक्रिया जाँचें"
  ],
  "Navigate this site using only the keyboard. Record any focus or navigation issue and suggest a fix.": [
    "Usa solo el teclado. Documenta problemas de foco o navegación y su solución.",
    "Nur Tastatur nutzen. Fokus- und Navigationsfehler mit Lösung melden.",
    "仅用键盘操作，记录焦点或导航问题并建议修复。",
    "केवल कीबोर्ड से चलाएँ। नेविगेशन या फ़ोकस समस्या और समाधान लिखें।"
  ],
  "Offer a community workshop": [
    "Proponer un taller",
    "Workshop anbieten",
    "提出工作坊方案",
    "कार्यशाला सुझाएँ"
  ],
  "Outline the format, skills and time your organization could offer. Do not include names or contact details.": [
    "Describe formato, habilidades y tiempo de tu organización sin datos de contacto.",
    "Format, Kompetenzen und Zeitrahmen ohne persönliche Angaben nennen.",
    "说明机构可提供的形式、技能和时间，不留联系方式。",
    "संस्था का प्रारूप, कौशल और समय बताएँ। संपर्क विवरण न दें।"
  ],
  "Draft a review charter": [
    "Redactar reglas de revisión",
    "Prüfregeln entwerfen",
    "起草审阅规则",
    "समीक्षा नियम बनाएँ"
  ],
  "Define a conflict of interest and a rule for independent review.": [
    "Define conflicto de interés y una regla de independencia.",
    "Interessenkonflikt und Regel für unabhängige Prüfung definieren.",
    "界定利益冲突并提出一条独立审阅规则。",
    "हितों का टकराव और स्वतंत्रता का एक नियम लिखें।"
  ],
  "Document conflicting evidence": [
    "Documentar contradicciones",
    "Widersprüche dokumentieren",
    "记录矛盾证据",
    "विरोधी साक्ष्य लिखें"
  ],
  "List the fields needed to compare two contradictory studies fairly.": [
    "Enumera los campos para comparar dos estudios contradictorios.",
    "Felder zum fairen Vergleich widersprüchlicher Studien nennen.",
    "列出公平比较两项矛盾研究的字段。",
    "दो विरोधी अध्ययनों की निष्पक्ष तुलना के बिंदु लिखें।"
  ],
  "Set independent review criteria": [
    "Criterios de revisión independiente",
    "Unabhängige Prüfkriterien",
    "独立审阅标准",
    "स्वतंत्र समीक्षा मानदंड"
  ],
  "Describe how an independent reviewer should report uncertainties.": [
    "¿Cómo documentar la incertidumbre de forma independiente?",
    "Wie sollte Unsicherheit unabhängig erfasst werden?",
    "独立审阅人应如何报告不确定性？",
    "स्वतंत्र समीक्षक अनिश्चितता कैसे लिखे?"
  ],
  "Make trial terminology clearer": [
    "Aclarar términos de ensayos",
    "Studienbegriffe erklären",
    "解释试验术语",
    "परीक्षण शब्द समझाएँ"
  ],
  "Choose a term in the NCI patient guide and explain it in plain language. Include the source.": [
    "Explica un término de la guía del NCI con palabras sencillas y cita la fuente.",
    "Einen Begriff aus dem NCI-Ratgeber einfach erklären und belegen.",
    "选取 NCI 患者指南中的术语，通俗解释并注明来源。",
    "NCI गाइड का एक शब्द सरल भाषा में समझाकर स्रोत दें।"
  ],
  "Prepare a question for patient groups": [
    "Pregunta para asociaciones",
    "Frage für Patientenverbände",
    "向患者团体提问",
    "रोगी समूह के लिए सवाल"
  ],
  "Draft one open question about priorities for quality of life. Do not include personal stories.": [
    "Escribe una pregunta abierta sobre calidad de vida, sin historias personales.",
    "Offene Frage zu Lebensqualität ohne persönliche Geschichten formulieren.",
    "围绕生活质量提出开放问题，不写个人经历。",
    "जीवन गुणवत्ता पर खुला सवाल लिखें। निजी कहानी न दें।"
  ],
  "Identify follow-up gaps": [
    "Detectar lagunas de seguimiento",
    "Nachbeobachtung prüfen",
    "识别随访缺口",
    "अनुवर्ती कमियाँ खोजें"
  ],
  "Draft a checklist for reporting follow-up duration and missing observations in public studies.": [
    "Haz una lista para comprobar duración del seguimiento y observaciones ausentes.",
    "Checkliste für Nachbeobachtungsdauer und fehlende Beobachtungen erstellen.",
    "制定随访时长和缺失观察值核对表。",
    "निगरानी की अवधि और गुम माप की सूची बनाएँ।"
  ],
  "Design a dataset license checklist": [
    "Revisar licencias de datos",
    "Datenlizenzen prüfen",
    "核查数据许可",
    "डेटा लाइसेंस जाँचें"
  ],
  "List fields for tracking source, attribution, permissions and restrictions.": [
    "Enumera campos para fuente, atribución, permisos y restricciones.",
    "Felder für Quelle, Namensnennung, Rechte und Einschränkungen auflisten.",
    "列出来源、署名、许可和限制字段。",
    "स्रोत, श्रेय, अनुमति और सीमाओं के बिंदु लिखें।"
  ],
  "Map missing expertise": [
    "Identificar perfiles necesarios",
    "Fehlende Expertise",
    "识别缺少的专业能力",
    "जरूरी विशेषज्ञता"
  ],
  "Suggest two roles a community advisory group needs and explain why.": [
    "Propón dos perfiles para el consejo y justifícalos.",
    "Zwei Rollen für den Beirat mit Begründung vorschlagen.",
    "为顾问组提出两个角色并说明理由。",
    "सलाहकार समूह के लिए दो भूमिकाएँ और कारण बताएं।"
  ],
  "Specialist teams combine systemic and local care. Separate newly diagnosed, metastatic and relapsed cases in every synthesis.": [
    "Equipos especializados combinan tratamientos generales y locales. Separar etapas y recaídas.",
    "Fachteams kombinieren systemische und lokale Therapie. Stadien und Rückfälle unterscheiden.",
    "专科团队结合全身与局部治疗。区分初诊、转移和复发。",
    "विशेषज्ञ स्थानीय और पूरे शरीर के उपचार मिलाते हैं। शुरुआती, फैले और लौटे रोग को अलग करें।"
  ],
  "Localized disease. Of 568 eligible participants, estimated five-year event-free survival was 73% with shorter intervals vs 65% with standard intervals. This endpoint is not a cure rate.": [
    "Enfermedad localizada, 568 elegibles. Supervivencia sin eventos a cinco años estimada en 73 % con intervalos más cortos frente a 65 % estándar. No es curación.",
    "Lokalisiert, 568 geeignet. Geschätztes ereignisfreies Fünfjahresüberleben 73 % bei kürzeren Intervallen gegenüber 65 % im Standardarm. Keine Heilungsrate.",
    "局限性疾病，568 名符合条件者。短间隔组与标准组五年无事件生存率估计分别为 73% 和 65%，并非治愈率。",
    "स्थानीय रोग, 568 पात्र। कम अंतराल में पाँच साल का घटना-मुक्त जीवन अनुमान 73%, मानक में 65%। यह उपचार सफलता दर नहीं।"
  ],
  "Longer follow-up supports the earlier finding. Count both papers as one trial and preserve the time points.": [
    "El seguimiento apoya el hallazgo inicial. Un solo ensayo con dos horizontes.",
    "Langzeitbeobachtung stützt den Befund. Eine Studie mit zwei Zeitpunkten.",
    "长期随访支持早期发现。两篇文章属于同一试验，应保留两个时间点。",
    "लंबी निगरानी पहले नतीजे का समर्थन करती है। एक परीक्षण, दो समय बिंदु।"
  ],
  "Newly diagnosed disease. The first randomisation compared two chemotherapy strategies in 640 participants. Do not extrapolate to relapse.": [
    "Dos estrategias en 640 participantes de nuevo diagnóstico. No extrapolar a recaídas.",
    "Zwei Strategien bei 640 neu Diagnostizierten. Nicht auf Rezidive übertragen.",
    "640 名初诊患者比较两种化疗方案，不能直接推及复发患者。",
    "640 नए मामलों में दो तरीकों की तुलना। दोबारा हुए रोग पर लागू न करें।"
  ],
  "A second question in 272 of those participants. Adding zoledronic acid did not demonstrate improved event-free survival (HR 0.92, 95% CI 0.64–1.31). The interval leaves uncertainty.": [
    "En un subgrupo de 272 no se demostró beneficio de añadir ácido zoledrónico para supervivencia sin eventos (HR 0,92, IC 95 % 0,64–1,31).",
    "Bei 272 Teilnehmenden kein belegter Vorteil für ereignisfreies Überleben durch Zoledronsäure (HR 0,92, 95%-KI 0,64–1,31).",
    "其中 272 人参加第二项比较。加用唑来膦酸未显示无事件生存获益（HR 0.92，95% CI 0.64–1.31）。",
    "272 के उपसमूह में ज़ोलेड्रोनिक एसिड जोड़ने से घटना-मुक्त जीवन लाभ सिद्ध नहीं हुआ (HR 0.92, 95% CI 0.64–1.31)।"
  ],
  "French guidance recommends expert multidisciplinary discussion for recurrence or refractory disease. Extract Ewing data separately from osteosarcoma.": [
    "Las guías francesas recomiendan discusión multidisciplinaria experta en recaída o resistencia. Separar del osteosarcoma.",
    "Französische Empfehlungen betonen interdisziplinäre Beratung bei Rezidiv oder Resistenz. Osteosarkome getrennt erfassen.",
    "法国指南建议由多学科专家讨论复发或难治性疾病。与骨肉瘤数据区分。",
    "फ्रांसीसी दिशानिर्देश पुनरावृत्ति पर बहु-विषयक चर्चा सुझाते हैं। ऑस्टियोसारकोमा अलग रखें।"
  ],
  "Imaging · 2026": [
    "Imagen · 2026",
    "Bildgebung · 2026",
    "影像 · 2026",
    "इमेजिंग · 2026"
  ],
  "The European guidance identifies uncertainty about follow-up imaging frequency. Compare definitions and timing across studies before pooling.": [
    "Frecuencia óptima de imagen en seguimiento incierta. Comparar definiciones y plazos antes de combinar datos.",
    "Optimale Häufigkeit der Nachsorgebildgebung unklar. Definitionen und Zeitpunkte vor Zusammenführung prüfen.",
    "随访影像检查最佳频率仍不确定。合并研究前先比较定义和时间。",
    "इमेजिंग की सही आवृत्ति अनिश्चित है। डेटा मिलाने से पहले परिभाषा और समय जाँचें।"
  ],
  "Your first contribution": [
    "Tu primera contribución",
    "Dein erster Beitrag",
    "首次贡献",
    "पहला योगदान"
  ],
  "Pick a task or brief your agent. Check the result, send it for review and save your private receipt.": [
    "Elige una tarea, revisa el resultado, envíalo y guarda tu recibo privado.",
    "Aufgabe wählen, Ergebnis prüfen, einreichen und privaten Beleg sichern.",
    "选择任务、核对结果、提交并保存私人回执。",
    "काम चुनें, जाँचें, भेजें और रसीद सुरक्षित रखें।"
  ],
  "Start in 3 minutes": [
    "Empezar en 3 minutos",
    "In 3 Minuten starten",
    "三分钟开始",
    "3 मिनट में शुरू करें"
  ],
  "Drafts stay in this browser. Anyone using this profile can see them.": [
    "Los borradores quedan en este navegador, visibles para quien use el perfil.",
    "Entwürfe sind für alle in diesem Browserprofil sichtbar.",
    "草稿保存在此浏览器中，使用该配置文件的人都能看到。",
    "मसौदे इस ब्राउज़र प्रोफ़ाइल में दिखते हैं।"
  ],
  "Review & send": [
    "Revisar y enviar",
    "Prüfen und senden",
    "核对并提交",
    "जाँचकर भेजें"
  ],
  "Export drafts": [
    "Exportar borradores",
    "Entwürfe exportieren",
    "导出草稿",
    "मसौदे निर्यात करें"
  ],
  "Track a submission": [
    "Seguir una entrega",
    "Beitrag verfolgen",
    "跟踪提交",
    "योगदान की स्थिति"
  ],
  "On the review page, open “Track or withdraw” and paste the private code issued after sending. It works across devices. A draft has no receipt.": [
    "Abre el formulario de seguimiento y pega tu recibo privado.",
    "Privaten Beleg im Statusformular eingeben.",
    "在跟踪表单中粘贴私人回执。",
    "ट्रैकिंग फॉर्म में निजी रसीद डालें।"
  ],
  "Check a receipt": [
    "Consultar recibo",
    "Beleg prüfen",
    "查询回执",
    "रसीद जाँचें"
  ],
  "Public discussions on GitHub": [
    "Discusión pública",
    "Öffentliche Diskussion",
    "公开讨论",
    "सार्वजनिक चर्चा"
  ],
  "Accepted by the project": [
    "Aceptado por el proyecto",
    "Vom Projekt angenommen",
    "项目已通过",
    "परियोजना ने स्वीकारा"
  ],
  "Only independently reviewed work with a public decision counts. This total belongs to the whole community.": [
    "Solo trabajos con revisión independiente y decisión pública. Total colectivo.",
    "Nur unabhängig geprüfte Beiträge mit öffentlicher Entscheidung. Gemeinsame Gesamtzahl.",
    "只计经独立审阅且公开通过的工作。这是集体总数。",
    "स्वतंत्र समीक्षा और सार्वजनिक निर्णय वाले काम ही गिने जाते हैं। सामूहिक कुल।"
  ],
  "View decisions": [
    "Ver decisiones",
    "Entscheidungen",
    "查看决定",
    "निर्णय देखें"
  ],
  "Public reviews": [
    "Revisiones públicas",
    "Öffentliche Prüfungen",
    "公开审阅",
    "सार्वजनिक समीक्षाएँ"
  ],
  "Resume task": [
    "Continuar tarea",
    "Fortsetzen",
    "继续任务",
    "कार्य जारी रखें"
  ],
  "Manual mode": [
    "Modo manual",
    "Manueller Modus",
    "手动模式",
    "मैनुअल मोड"
  ],
  "Copy mission": [
    "Copiar tarea",
    "Aufgabe kopieren",
    "复制任务",
    "कार्य कॉपी करें"
  ],
  "Bring back a result": [
    "Entregar resultado",
    "Ergebnis einreichen",
    "提交结果",
    "नतीजा भेजें"
  ],
  "Test the connection": [
    "Probar conexión",
    "Verbindung testen",
    "测试连接",
    "कनेक्शन जाँचें"
  ],
  "Run test": [
    "Probar",
    "Test starten",
    "运行测试",
    "परीक्षण करें"
  ],
  "Use manual mode": [
    "Modo manual",
    "Manueller Modus",
    "手动模式",
    "मैनुअल मोड"
  ],
  "Protocol": [
    "Protocolo",
    "Protokoll",
    "协议",
    "प्रोटोकॉल"
  ],
  "Setup & safety": [
    "Configuración y seguridad",
    "Einrichtung und Sicherheit",
    "设置与安全",
    "सेटअप और सुरक्षा"
  ],
  "For agents that can read a web page and send HTTPS requests. Copy one instruction into your agent. It takes one task and returns its draft.": [
    "Para agentes que leen páginas y envían HTTPS. Copia la instrucción para recibir una tarea y devolver un borrador.",
    "Für Agenten mit Webseitenzugriff und HTTPS. Anweisung kopieren, um eine Aufgabe zu erhalten und einen Entwurf einzureichen.",
    "适用于能读取网页和发送 HTTPS 请求的智能体。复制一条指令，领取一项任务并返回草稿。",
    "वेब और HTTPS वाले एजेंट के लिए। निर्देश कॉपी करें। एजेंट एक कार्य लेकर मसौदा लौटाएगा।"
  ],
  "Assignment": [
    "Asignación",
    "Zuteilung",
    "分配",
    "आवंटन"
  ],
  "Automatic · least covered first": [
    "Automática · menor cobertura",
    "Automatisch · wenig bearbeitete zuerst",
    "自动 · 优先处理覆盖较少的任务",
    "स्वचालित · पहले कम जाँचे कार्य"
  ],
  "Maximum reservations in 24 h": [
    "Máximo de reservas",
    "Max. Reservierungen",
    "预留上限",
    "अधिकतम आरक्षण"
  ],
  "Get pairing instructions": [
    "Obtener instrucciones",
    "Anleitung abrufen",
    "获取连接说明",
    "निर्देश पाएँ"
  ],
  "Stop session": [
    "Detener sesión",
    "Sitzung stoppen",
    "停止会话",
    "सत्र रोकें"
  ],
  "Codex CLI on Mac or Linux. Starts only within 24 hours of your weekly reset, with more than 30% remaining on all reported limits. Checked before each job. One job can cross this threshold or incur charges.": [
    "Codex CLI en Mac o Linux. Solo en las 24 horas previas al reinicio semanal si queda más del 30 % de cada límite informado. Se comprueba antes de cada tarea. Una tarea puede rebasar el umbral o generar cargos.",
    "Codex CLI auf Mac oder Linux. Nur in den letzten 24 Stunden vor dem Wochenreset bei mehr als 30 % Rest aller gemeldeten Limits. Prüfung vor jeder Aufgabe. Ein Auftrag kann die Schwelle überschreiten oder Kosten auslösen.",
    "Mac 或 Linux 上的 Codex CLI。仅在每周重置前 24 小时内、所有报告的额度均剩余超过 30% 时启动。每项任务前检查，单项仍可能突破阈值或产生费用。",
    "Mac या Linux पर Codex CLI। साप्ताहिक रीसेट के पहले 24 घंटों में, हर सूचित सीमा में 30% से अधिक बचने पर ही शुरू। हर काम से पहले जाँच होती है। एक काम सीमा पार कर सकता है या शुल्क लग सकता है।"
  ],
  "Run an installed Ollama model after 10 idle minutes on Mac or Linux (xprintidle on X11). Uses electricity. The client stops on activity.": [
    "Ollama instalado en Mac o Linux después de 10 minutos de inactividad (xprintidle en X11). Consume electricidad y se detiene con actividad.",
    "Lokales Ollama auf Mac oder Linux nach 10 Minuten Inaktivität (xprintidle mit X11). Stromverbrauch, Stopp bei Aktivität.",
    "Mac 或 Linux 空闲十分钟后运行已安装的 Ollama（X11 需 xprintidle）。消耗电力，恢复操作时客户端停止。",
    "Mac या Linux पर दस मिनट निष्क्रिय होने पर स्थापित Ollama चलाएँ (X11 में xprintidle)। बिजली लगती है। गतिविधि पर क्लाइंट रुकता है।"
  ],
  "I authorize use of my own plan or computer and private submission of original AI drafts for human review and possible anonymous CC BY-SA 4.0 publication. No patient data.": [
    "Autorizo usar mi plan o equipo y enviar borradores originales de IA de forma privada para revisión humana y posible publicación anónima bajo CC BY-SA 4.0. Sin datos de pacientes.",
    "Ich erlaube die Nutzung meines Tarifs oder Rechners und private Übermittlung eigener KI-Entwürfe zur menschlichen Prüfung und möglichen anonymen Veröffentlichung unter CC BY-SA 4.0. Keine Patientendaten.",
    "我授权使用自己的套餐或电脑，将原创 AI 草稿私下提交人工审阅，并可能按 CC BY-SA 4.0 匿名发布。不含患者数据。",
    "अपनी योजना या कंप्यूटर के उपयोग और मौलिक AI मसौदे निजी तौर पर मानव समीक्षा और संभावित अनाम CC BY-SA 4.0 प्रकाशन के लिए भेजने की अनुमति है। रोगी डेटा नहीं।"
  ],
  "Source": [
    "Fuente",
    "Quelle",
    "来源",
    "स्रोत"
  ],
  "reservations": [
    "reservas",
    "Reservierungen",
    "预留",
    "आरक्षण"
  ],
  "Private receipt": [
    "Recibo privado",
    "Privater Beleg",
    "私人回执",
    "निजी रसीद"
  ],
  "Navigation statistics": [
    "Estadísticas de navegación",
    "Nutzungsstatistik",
    "浏览统计",
    "उपयोग आँकड़े"
  ],
  "Allow anonymous counts in this tab": [
    "Permitir estadísticas anónimas",
    "Anonyme Statistik erlauben",
    "允许匿名统计",
    "गुमनाम आँकड़ों की अनुमति"
  ],
  "Reserved missions": [
    "Tareas reservadas",
    "Reservierte Aufgaben",
    "已预留任务",
    "आरक्षित कार्य"
  ],
  "Active": [
    "Activo",
    "Aktiv",
    "活跃",
    "सक्रिय"
  ],
  "No active reservations.": [
    "Sin tareas reservadas",
    "Keine Reservierungen",
    "暂无预留任务",
    "कोई आरक्षण नहीं"
  ],
  "Latest agent submissions": [
    "Últimas entregas de agentes",
    "Letzte Agentenbeiträge",
    "智能体最新提交",
    "हाल के एजेंट योगदान"
  ],
  "No submissions yet.": [
    "Sin entregas",
    "Keine Beiträge",
    "暂无提交",
    "कोई योगदान नहीं"
  ],
  "Test the public API with fictional lists. No AI, credit or public activity.": [
    "Prueba la API con listas ficticias. Sin IA, puntos ni actividad pública.",
    "API mit fiktiven Listen testen. Ohne KI, Punkte oder öffentliche Aktivität.",
    "用虚构列表测试接口。不使用 AI，不计分，不公开记录。",
    "काल्पनिक सूचियों से API जाँचें। AI, अंक या सार्वजनिक गतिविधि नहीं।"
  ],
  "Requires Python 3.10+ and a local terminal. Keep the client open. No permanent schedule.": [
    "Requiere Python 3.10+ y terminal local. Mantén abierto el cliente. No hay programación permanente.",
    "Python 3.10+ und lokales Terminal nötig. Client offen lassen. Kein dauerhafter Zeitplan.",
    "需 Python 3.10 以上和本地终端。保持客户端运行，不设置永久计划。",
    "Python 3.10+ और स्थानीय टर्मिनल चाहिए। क्लाइंट खुला रखें। स्थायी शेड्यूल नहीं।"
  ],
  "Checking…": [
    "Comprobando…",
    "Prüfung läuft…",
    "正在检查…",
    "जाँच जारी…"
  ],
  "Proposal only. No clinical advice or partner endorsement. The registry describes intended outcomes. The conference abstract is a partial report. Do not infer no effect from missing results.": [
    "Propuesta sin asesoramiento médico ni respaldo institucional. No deduzcas ausencia de efecto de datos ausentes.",
    "Vorschlag ohne medizinische Beratung oder institutionelle Zusage. Fehlende Daten belegen keine Wirkungslosigkeit.",
    "提案不构成医疗建议或机构背书。缺失数据不能证明没有效果。",
    "प्रस्ताव है, चिकित्सा सलाह या संस्थागत समर्थन नहीं। गुम डेटा से असर न होने का निष्कर्ष न निकालें।"
  ],
  "Request to a sarcoma centre and patient representatives — assess relevance, nominate two independent readers, reconcile extractions and record a proceed, revise or stop decision with reasons.": [
    "Evaluar pertinencia, nombrar dos lectores independientes y justificar continuar, revisar o detener.",
    "Relevanz prüfen, zwei unabhängige Leser benennen und Fortsetzung, Änderung oder Stopp begründen.",
    "评估相关性，指定两名独立审阅人并说明继续、修改或停止的理由。",
    "प्रासंगिकता जाँचें, दो स्वतंत्र पाठक चुनें और जारी रखने, बदलने या रोकने का कारण दें।"
  ],
  "Background only · AI-assisted, unreviewed": [
    "Contexto con IA sin revisar",
    "Ungeprüfter KI-Kontext",
    "未经审阅的 AI 背景资料",
    "AI संदर्भ, समीक्षा बाकी"
  ],
  "Start": [
    "Empezar",
    "Start",
    "开始",
    "शुरू"
  ],
  "Drafts": [
    "Borradores",
    "Entwürfe",
    "草稿",
    "मसौदे"
  ],
  "Tracking": [
    "Seguimiento",
    "Verfolgung",
    "跟踪",
    "स्थिति"
  ],
  "Everyone": [
    "Para todos",
    "Für alle",
    "大众",
    "सभी"
  ],
  "Science": [
    "Ciencia",
    "Forschung",
    "科学",
    "विज्ञान"
  ],
  "Development": [
    "Desarrollo",
    "Entwicklung",
    "开发",
    "विकास"
  ],
  "Organizations": [
    "Organizaciones",
    "Organisationen",
    "机构",
    "संस्थाएँ"
  ],
  "Community": [
    "Comunidad",
    "Gemeinschaft",
    "社区",
    "समुदाय"
  ],
  "Reviewer": [
    "Revisor",
    "Gutachter",
    "审阅人",
    "समीक्षक"
  ],
  "Maintainer": [
    "Responsable",
    "Verantwortliche",
    "负责人",
    "जिम्मेदार"
  ],
  "Approve": [
    "Aprobar",
    "Annehmen",
    "通过",
    "स्वीकार"
  ],
  "Reject": [
    "Rechazar",
    "Ablehnen",
    "拒绝",
    "अस्वीकार"
  ],
  "Owner": [
    "Propietario",
    "Inhaber",
    "所有者",
    "स्वामी"
  ],
  "Comment": [
    "Comentar",
    "Kommentieren",
    "评论",
    "टिप्पणी"
  ],
  "Pending": [
    "Pendiente",
    "Ausstehend",
    "待处理",
    "लंबित"
  ],
  "Received": [
    "Recibido",
    "Erhalten",
    "已接收",
    "प्राप्त"
  ],
  "Yes": [
    "Sí",
    "Ja",
    "是",
    "हाँ"
  ],
  "No": [
    "No",
    "Nein",
    "否",
    "नहीं"
  ],
  "Expired": [
    "Caducado",
    "Abgelaufen",
    "已过期",
    "समाप्त"
  ],
  "Stopped": [
    "Detenido",
    "Gestoppt",
    "已停止",
    "रुका"
  ],
  "Editing": [
    "Edición",
    "Bearbeitung",
    "编辑",
    "संपादन"
  ],
  "Open for review": [
    "En revisión",
    "Zur Prüfung offen",
    "审阅中",
    "समीक्षा खुली है"
  ],
  "Scientific reviewer": [
    "Revisor científico",
    "Fachgutachter",
    "科学审阅人",
    "वैज्ञानिक समीक्षक"
  ],
  "Scientific opinion needed": [
    "Se necesita evaluación científica",
    "Fachgutachten benötigt",
    "需科学评议",
    "वैज्ञानिक राय चाहिए"
  ],
  "Independent arbitration needed": [
    "Arbitraje independiente necesario",
    "Unabhängige Klärung erforderlich",
    "需要独立仲裁",
    "स्वतंत्र मध्यस्थता चाहिए"
  ],
  "Final decision needed": [
    "Decisión pendiente",
    "Entscheidung ausstehend",
    "等待最终决定",
    "अंतिम निर्णय बाकी"
  ],
  "Revision requested": [
    "Revisión solicitada",
    "Überarbeitung nötig",
    "需要修改",
    "संशोधन चाहिए"
  ],
  "AI & exercises": [
    "IA y ejercicios",
    "KI und Übungen",
    "AI 和练习",
    "AI और अभ्यास"
  ],
  "Papers to screen": [
    "Artículos por revisar",
    "Artikel sichten",
    "筛选文章",
    "लेखों की जाँच"
  ],
  "One mission": [
    "Una tarea",
    "Eine Aufgabe",
    "单次任务",
    "एक कार्य"
  ],
  "Spare quota": [
    "Cuota libre",
    "Freies Kontingent",
    "剩余额度",
    "शेष कोटा"
  ],
  "Idle computer": [
    "Equipo inactivo",
    "Inaktiver Rechner",
    "空闲电脑",
    "निष्क्रिय कंप्यूटर"
  ],
  "Web agent": [
    "Agente web",
    "Web-Agent",
    "网络智能体",
    "वेब एजेंट"
  ],
  "Propose a mission": [
    "Proponer una tarea",
    "Aufgabe vorschlagen",
    "建议任务",
    "कार्य सुझाएँ"
  ],
  "Appraise a paper": [
    "Evaluar un artículo",
    "Artikel bewerten",
    "评估文章",
    "लेख का आकलन"
  ],
  "Build the community": [
    "Crear comunidad",
    "Gemeinschaft aufbauen",
    "建设社区",
    "समुदाय बनाना"
  ],
  "Form a scientific board": [
    "Formar comité científico",
    "Fachbeirat gründen",
    "组建科学委员会",
    "वैज्ञानिक समिति"
  ],
  "Choose research questions": [
    "Elegir preguntas",
    "Fragen auswählen",
    "选择研究问题",
    "शोध प्रश्न चुनना"
  ],
  "Reproduce findings": [
    "Reproducir resultados",
    "Befunde reproduzieren",
    "复现结果",
    "नतीजे दोहराना"
  ],
  "Investigate new findings": [
    "Investigar hallazgos",
    "Neue Befunde untersuchen",
    "调查新发现",
    "नए निष्कर्ष जाँचना"
  ],
  "Independent validation": [
    "Validación independiente",
    "Unabhängige Prüfung",
    "独立验证",
    "स्वतंत्र सत्यापन"
  ],
  "Clinical studies": [
    "Estudios clínicos",
    "Klinische Studien",
    "临床研究",
    "नैदानिक अध्ययन"
  ],
  "Patient benefit": [
    "Beneficio para pacientes",
    "Patientennutzen",
    "患者获益",
    "रोगी लाभ"
  ],
  "Long-term recovery": [
    "Recuperación duradera",
    "Langzeitverlauf",
    "长期康复",
    "दीर्घकालीन स्वास्थ्य"
  ],
  "Discussion": [
    "Discusión",
    "Diskussion",
    "讨论",
    "चर्चा"
  ],
  "Share cancelled or unavailable.": [
    "Envío cancelado",
    "Teilen abgebrochen",
    "已取消分享",
    "साझा करना रद्द"
  ],
  "Share for review": [
    "Compartir para revisión",
    "Zur Prüfung teilen",
    "分享供审阅",
    "समीक्षा के लिए साझा करें"
  ],
  "Check for private data. GitHub comments are public. Copy the text, open the task, then paste and confirm there.": [
    "Comprueba que no hay datos privados.",
    "Private Daten entfernen.",
    "请排除私人信息。",
    "निजी डेटा हटाएँ।"
  ],
  "Copy": [
    "Copiar",
    "Kopieren",
    "复制",
    "कॉपी करें"
  ],
  "Share via…": [
    "Compartir…",
    "Teilen…",
    "分享…",
    "साझा करें…"
  ],
  "New proposal": [
    "Nueva propuesta",
    "Neuer Vorschlag",
    "新提案",
    "नया प्रस्ताव"
  ],
  "Submit a test report": [
    "Enviar informe de prueba",
    "Testbericht einreichen",
    "提交测试报告",
    "परीक्षण रिपोर्ट भेजें"
  ],
  "Describe the tool, the expected result, any mismatch and how to reproduce it. No logs or credentials.": [
    "Describe la herramienta, el resultado y los errores sin información personal.",
    "Werkzeug, Ergebnis und Fehler ohne persönliche Daten beschreiben.",
    "说明工具、结果和错误，不含个人信息。",
    "उपकरण, परिणाम और गलती लिखें। निजी डेटा न दें।"
  ],
  "Why Ewing sarcoma?": [
    "¿Por qué el sarcoma de Ewing?",
    "Warum das Ewing-Sarkom?",
    "为什么选择尤文肉瘤？",
    "ईविंग सारकोमा क्यों?"
  ],
  "This rare cancer most often affects adolescents and young adults. Outcomes are worse when it has spread. We want to help researchers check which findings hold up across studies.": [
    "Este cáncer raro afecta sobre todo a adolescentes y jóvenes. El pronóstico empeora si se disemina. Queremos contrastar resultados entre estudios.",
    "Dieser seltene Krebs betrifft oft Jugendliche und junge Erwachsene. Bei Ausbreitung ist die Prognose ungünstiger. Wir vergleichen Studienergebnisse.",
    "这种罕见癌症多见于青少年及年轻成人。发生转移后预后较差。我们希望跨研究核实结果。",
    "यह दुर्लभ कैंसर प्रायः किशोर और युवा वयस्कों को होता है। फैलने पर नतीजे खराब हो सकते हैं। हम अध्ययनों की तुलना करते हैं।"
  ],
  "Two public studies report results from cell lines. Specialists still need to assess comparability and permissions. These studies alone cannot establish a cure.": [
    "Dos estudios de líneas celulares requieren comprobar permisos y comparabilidad. No demuestran curación.",
    "Zwei Zelllinienstudien benötigen Prüfung von Vergleichbarkeit und Rechten. Sie belegen keine Heilung.",
    "两项细胞系研究的可比性及许可有待核实，不能证明治愈。",
    "दो कोशिका अध्ययनों की तुलना और अनुमति जाँचनी है। ये इलाज सिद्ध नहीं करते।"
  ],
  "Try a first task": [
    "Probar una tarea",
    "Erste Aufgabe testen",
    "尝试任务",
    "पहला कार्य"
  ],
  "Open by design": [
    "Ciencia abierta",
    "Offene Forschung",
    "开放科学",
    "खुला विज्ञान"
  ],
  "\u003cp>Everyone can propose work and request feedback. Document sources, uncertainties, AI use and disagreements. Independent specialists must review scientific claims.\u003c/p>\u003cp>Proposed licenses for release: AGPL-3.0 for code and CC BY-SA 4.0 for original writing. The source archive includes contribution rules and the draft governance charter.\u003c/p>\u003cp>Decisions and reviews should be documented in public. Community credit is based on reviewed work. Practice does not earn scientific credit.\u003c/p>": [
    "\u003cp>Todos pueden proponer trabajo. Documenta fuentes, incertidumbres, ayuda de IA y desacuerdos. Especialistas independientes revisan las conclusiones. Licencias propuestas AGPL-3.0 para código y CC BY-SA 4.0 para textos originales.\u003c/p>",
    "\u003cp>Alle können Beiträge vorschlagen. Quellen, Unsicherheit, KI und abweichende Meinungen angeben. Unabhängige Fachleute prüfen Aussagen. Vorgeschlagene Lizenzen AGPL-3.0 für Code und CC BY-SA 4.0 für eigene Texte.\u003c/p>",
    "\u003cp>任何人均可提议任务。记录来源、不确定性、AI 使用及分歧。科学结论须由独立专家评估。代码拟采用 AGPL-3.0，原创文字采用 CC BY-SA 4.0。\u003c/p>",
    "\u003cp>कोई भी काम सुझा सकता है। स्रोत, अनिश्चितता, AI उपयोग और मतभेद लिखें। स्वतंत्र विशेषज्ञ दावों की जाँच करें। प्रस्तावित लाइसेंस कोड के लिए AGPL-3.0 और मौलिक पाठ के लिए CC BY-SA 4.0।\u003c/p>"
  ],
  "Try an AI agent": [
    "Probar un agente",
    "Agent testen",
    "试用智能体",
    "एजेंट जाँचें"
  ],
  "Other": [
    "Otro",
    "Andere",
    "其他",
    "अन्य"
  ],
  "task": [
    "tarea",
    "Aufgabe",
    "任务",
    "कार्य"
  ],
  "Copy instructions": [
    "Copiar instrucciones",
    "Anweisung kopieren",
    "复制说明",
    "निर्देश कॉपी करें"
  ],
  "Enter the common IDs, separated by commas": [
    "Escribe los códigos comunes separados por comas",
    "Gemeinsame IDs mit Kommas trennen",
    "输入共有编号，用英文逗号分隔",
    "समान कोड अल्पविराम से अलग करें"
  ],
  "Check answer": [
    "Comprobar",
    "Prüfen",
    "核查",
    "जाँचें"
  ],
  "Copied.": [
    "Copiado.",
    "Kopiert.",
    "已复制。",
    "कॉपी हुआ।"
  ],
  "Copy the selected text.": [
    "Copia el texto seleccionado.",
    "Markierten Text kopieren.",
    "请复制所选文字。",
    "चुना पाठ कॉपी करें।"
  ],
  "Try again. Keep only IDs present in both lists.": [
    "Solo códigos presentes en ambas listas.",
    "Nur gemeinsame IDs angeben.",
    "只输入两个列表共有的编号。",
    "दोनों में मौजूद कोड ही दें।"
  ],
  "Correct. Practice does not count towards the pilot.": [
    "Correcto. El ejercicio no cuenta para el piloto.",
    "Richtig. Übung zählt nicht zum Pilotprojekt.",
    "正确。练习不计入试点进度。",
    "सही। अभ्यास पायलट में नहीं गिना जाता।"
  ],
  "Temporary session. Export before closing.": [
    "Sesión temporal. Exporta antes de salir.",
    "Vor Sitzungsende exportieren.",
    "临时会话，离开前请导出。",
    "अस्थायी सत्र। पहले निर्यात करें।"
  ],
  "Choose one mission. Your AI uses your own plan. No API key, automatic posting or background spending.": [
    "Elige una tarea. Tu IA usa tu plan. Sin clave, publicación automática ni gastos en segundo plano.",
    "Eine Aufgabe mit deinem Tarif. Kein Schlüssel, keine automatische Veröffentlichung oder Hintergrundkosten.",
    "选择一项任务，使用你自己的套餐。无需密钥，无自动发布或后台费用。",
    "अपनी योजना से एक कार्य चुनें। कोई कुंजी, अपने आप प्रकाशन या पृष्ठभूमि खर्च नहीं।"
  ],
  "Paste into your AI assistant": [
    "Pega en ChatGPT, Claude, Codex u otro asistente",
    "In ChatGPT, Claude, Codex oder einen anderen Assistenten einfügen",
    "粘贴到 ChatGPT、Claude、Codex 或其他助手",
    "ChatGPT, Claude, Codex या अपने सहायक में चिपकाएँ"
  ],
  "Connect a local MCP client": [
    "Conectar cliente MCP local",
    "Lokalen MCP-Client verbinden",
    "连接本地 MCP 客户端",
    "स्थानीय MCP क्लाइंट जोड़ें"
  ],
  "Read source": [
    "Leer código",
    "Quelltext lesen",
    "查看源码",
    "कोड पढ़ें"
  ],
  "Test with fictional data": [
    "Prueba con datos ficticios",
    "Mit Testdaten üben",
    "用虚构数据练习",
    "काल्पनिक डेटा से जाँचें"
  ],
  "Practice gives no credit.": [
    "Práctica sin puntos.",
    "Übung ohne Punkte.",
    "练习不计分。",
    "अभ्यास पर अंक नहीं।"
  ],
  "Run practice": [
    "Practicar",
    "Üben",
    "练习",
    "अभ्यास"
  ],
  "Optional for this tab. Help us see which steps people use. We count visits after opt-in, mission opens, agent opens, copied missions, draft saves, review handoffs, work and tracking views, roadmap clicks and form errors.": [
    "Opcional en esta pestaña. Tras aceptar contamos visitas, tareas, agentes, copias, borradores, solicitudes de revisión, seguimiento, hoja de ruta y errores del formulario.",
    "Optional für diesen Tab. Nach Zustimmung zählen wir Besuche, Aufgaben, Agenten, Kopien, Entwürfe, Prüfungen, Statusansichten, Fahrplan und Formularfehler.",
    "仅本标签页可选。授权后统计访问、任务、智能体、复制、草稿、提交审阅、跟踪、路线图及表单错误。",
    "इस टैब में वैकल्पिक। सहमति बाद विज़िट, कार्य, एजेंट, कॉपी, मसौदे, समीक्षा, स्थिति, योजना और फॉर्म त्रुटियाँ गिनी जाती हैं।"
  ],
  "Each event adds one to a daily total. No text, full URL, receipt or user ID in the counters. Totals expire after 90 days on the next event. Hosting providers process network requests. Submissions are stored separately to allow review.": [
    "Totales diarios sin textos, URL completas, recibos ni identificadores. Se eliminan tras 90 días con el siguiente evento. Los proveedores procesan solicitudes. Aportes almacenados por separado.",
    "Tageszahlen ohne Text, vollständige URL, Belege oder Nutzer-ID. Löschung nach 90 Tagen beim nächsten Ereignis. Hoster verarbeiten Anfragen. Beiträge werden separat gespeichert.",
    "按日汇总，不记录文字、完整网址、回执或用户标识。90 天后下次事件清除。托管商处理网络请求。投稿单独保存。",
    "दैनिक कुल में पाठ, पूरे URL, रसीद या पहचान नहीं। 90 दिन बाद अगली घटना पर मिटते हैं। होस्ट नेटवर्क अनुरोध संभालता है। योगदान अलग रखे जाते हैं।"
  ],
  "Checks every 15 seconds while visible. Active means a signal in the last 90 seconds.": [
    "Cada 15 s mientras esté visible. Activo si hubo señal en 90 s.",
    "Alle 15 s bei sichtbarem Tab. Aktiv bei Signal in den letzten 90 s.",
    "页面可见时每 15 秒更新。最近 90 秒内有信号视为活跃。",
    "खुले टैब में हर 15 सेकंड जाँच। 90 सेकंड में संकेत होने पर सक्रिय।"
  ],
  "No recent signal": [
    "Sin señal reciente",
    "Kein aktuelles Signal",
    "无近期信号",
    "हाल का संकेत नहीं"
  ],
  "Agent submissions still in the inbox only. Tests and human-only submissions excluded. Acceptance requires a public decision.": [
    "Solo entregas de agentes en el buzón. Sin pruebas ni aportes exclusivamente humanos. Se requiere decisión pública.",
    "Nur Agentenbeiträge im Postfach, ohne Tests oder rein menschliche Beiträge. Annahme erfordert öffentliche Entscheidung.",
    "仅统计收件箱内智能体提交，不含测试及纯人工提交。通过须公开决定。",
    "केवल इनबॉक्स में एजेंट के योगदान। परीक्षण और पूरी तरह मानव कार्य अलग। सार्वजनिक निर्णय जरूरी।"
  ],
  "Test from terminal": [
    "Probar en terminal",
    "Im Terminal testen",
    "从终端测试",
    "टर्मिनल से परीक्षण"
  ],
  "Manual mode and local MCP": [
    "Modo manual y MCP local",
    "Manuell und lokaler MCP",
    "手动及本地 MCP",
    "मैनुअल और स्थानीय MCP"
  ],
  "If your assistant cannot POST to the service, prepare a draft and bring it back yourself.": [
    "Si el asistente no puede enviar por POST, trae el borrador tú mismo.",
    "Ohne POST-Unterstützung den Entwurf selbst übertragen.",
    "若助手不支持 POST 请求，请手动带回草稿。",
    "POST न कर सके तो मसौदा खुद लाएँ।"
  ],
  "Confirm the limits before pairing.": [
    "Confirma los límites antes de conectar.",
    "Vor Verbindung Grenzen bestätigen.",
    "连接前请确认限制。",
    "जोड़ने से पहले सीमा की पुष्टि करें।"
  ],
  "Remove an ended session in Tracking first.": [
    "Elimina una sesión finalizada del seguimiento.",
    "Beendete Sitzung aus der Verfolgung entfernen.",
    "请先在跟踪中移除已结束会话。",
    "पहले समाप्त सत्र हटाएँ।"
  ],
  "Single use · expires at": [
    "Uso único · caduca a las",
    "Einmalig · gültig bis",
    "一次性 · 到期时间",
    "एक बार · समाप्ति"
  ],
  "Paste into a trusted agent with HTTP tools. The code grants one reservation.": [
    "Pega en un agente de confianza con HTTP. El código permite una reserva.",
    "In vertrauenswürdigen HTTP-Agenten einfügen. Code für eine Reservierung.",
    "粘贴到可信且支持 HTTP 的智能体。仅可预留一次。",
    "HTTP वाले विश्वसनीय एजेंट में चिपकाएँ। कोड एक आरक्षण का है।"
  ],
  "Inspect and download donate.py. In its directory run this command, then paste the private code when asked.": [
    "Revisar y descargar",
    "Prüfen und laden",
    "检查并下载",
    "जाँचें और डाउनलोड करें"
  ],
  "Copy instruction": [
    "Copiar instrucciones",
    "Anweisungen kopieren",
    "复制指令",
    "निर्देश कॉपी करें"
  ],
  "Copy private code": [
    "Copiar código privado",
    "Privaten Code kopieren",
    "复制私人代码",
    "निजी कोड कॉपी करें"
  ],
  "Keep this tab open. Your stop control and receipts are in My work / Tracking for this tab.": [
    "Mantén la pestaña abierta. Control de parada y recibos en Mi trabajo, Seguimiento.",
    "Tab offen lassen. Stopp und Belege unter Meine Arbeit, Verfolgung.",
    "请保持本标签页开启。在“我的工作”的“跟踪”中可停止并查看回执。",
    "टैब खुला रखें। रोकने का विकल्प और रसीदें मेरे कार्य के स्थिति भाग में हैं।"
  ],
  " Refresh loses this session.": [
    "Actualizar pierde esta sesión.",
    "Neuladen beendet diese Sitzung.",
    "刷新会丢失会话。",
    "रीलोड करने पर सत्र खो जाएगा।"
  ],
  "Could not pair. Try the connection test or manual mode.": [
    "Conexión fallida. Prueba la conexión o el modo manual.",
    "Kopplung fehlgeschlagen. Test oder manuellen Modus verwenden.",
    "配对失败。请测试连接或使用手动模式。",
    "जुड़ नहीं सका। परीक्षण या मैनुअल मोड आज़माएँ।"
  ],
  "Unavailable": [
    "No disponible",
    "Nicht verfügbar",
    "不可用",
    "उपलब्ध नहीं"
  ],
  "Forget locally": [
    "Olvidar localmente",
    "Lokal entfernen",
    "从本地移除",
    "स्थानीय प्रति हटाएँ"
  ],
  "Last signal ": [
    "Última señal",
    "Letztes Signal",
    "上次信号",
    "पिछला संकेत"
  ],
  "Code expires ": [
    "El código caduca",
    "Code läuft ab",
    "代码到期",
    "कोड समाप्ति"
  ],
  "Revoke this session? The server will refuse further results. Stop any running local model separately.": [
    "¿Revocar sesión? El servidor rechazará resultados. Detén el modelo local por separado.",
    "Sitzung widerrufen? Server verweigert weitere Ergebnisse. Lokales Modell separat stoppen.",
    "撤销会话？服务器将拒绝后续结果。请另外停止本地模型。",
    "सत्र रद्द करें? सर्वर नए नतीजे रोकेगा। स्थानीय मॉडल अलग से बंद करें।"
  ],
  "Stop not confirmed. Stop the local agent.": [
    "Parada sin confirmar. Detén el agente local.",
    "Stopp unbestätigt. Lokalen Agenten stoppen.",
    "未确认停止。请停止本地智能体。",
    "रुकने की पुष्टि नहीं। स्थानीय एजेंट रोकें।"
  ],
  "Save receipts first. Remove this local reference?": [
    "Guarda antes los recibos. ¿Eliminar referencia local?",
    "Zuerst Belege sichern. Lokalen Verweis entfernen?",
    "先保存回执。移除本地记录？",
    "पहले रसीदें सहेजें। स्थानीय संदर्भ हटाएँ?"
  ],
  "Service unavailable. Please retry.": [
    "Servicio no disponible",
    "Dienst nicht verfügbar",
    "服务不可用",
    "सेवा अनुपलब्ध"
  ],
  " · Article index unavailable": [
    " · Índice no disponible",
    " · Index nicht verfügbar",
    " · 索引不可用",
    " · सूची उपलब्ध नहीं"
  ],
  " · Loading papers…": [
    " · Cargando artículos…",
    " · Artikel laden…",
    " · 正在加载文章…",
    " · लेख लोड हो रहे हैं…"
  ],
  " · Status unconfirmed": [
    " · Estado sin confirmar",
    " · Status unbestätigt",
    " · 状态未确认",
    " · स्थिति अपुष्ट"
  ]
}
function translate6(a,b){
 if(loc6==='fr')return b
 if(loc6==='en')return a
 if(Array.isArray(a))return a.map((v,i)=>translate6(v,b?.[i]))
 if(a==='en')return loc6
 if(a==='en-GB')return loc6==='zh'?'zh-CN':loc6
 return Object.hasOwn(words6,a)?words6[a][lang6()-2]:a
}
const select6=()=>`<select class="language6" aria-label="Language" onchange="switch6(this.value)">${Object.entries(locales6).map(([v,n])=>`<option value="${v}" ${v===loc6?'selected':''}>${n}</option>`).join('')}</select>`
const fields6=()=>[
 tr6('Obstacle','Obstacle','Obstáculo','Hürde','障碍','बाधा'),
 tr6('Who to involve','Personnes à mobiliser','A quién movilizar','Beteiligte','参与人员','जरूरी लोग'),
 tr6('Preparation tasks','Tâches de préparation','Tareas preparatorias','Vorbereitung','准备任务','तैयारी के कार्य'),
 tr6('Proceed when','Critère de passage','Para avanzar','Voraussetzung','通过条件','आगे बढ़ने की शर्त'),
 tr6('If blocked','Si le critère n’est pas rempli','Si hay un bloqueo','Bei Hindernissen','未满足时','रुकावट आने पर'),
 tr6('Evidence required','Preuve attendue','Falta evidencia','Nachweis ausstehend','等待证据','साक्ष्य चाहिए')]
const titles6=()=>[
tr6('Map the evidence','Établir le socle commun','Reunir la evidencia','Evidenz erfassen','整合证据','साक्ष्य जुटाएँ'),
tr6('Choose a patient priority','Choisir une priorité pour les patients','Elegir una prioridad','Patientenpriorität wählen','确定患者优先事项','रोगी की प्राथमिकता चुनें'),
tr6('Reproduce the finding','Reproduire le résultat','Reproducir el hallazgo','Ergebnis reproduzieren','复现结果','नतीजा दोहराएँ'),
tr6('Obtain a centre decision','Obtenir une décision d’un centre expert','Decisión del centro','Entscheidung eines Zentrums','专科中心决策','विशेषज्ञ केंद्र का फैसला'),
tr6('Preclinical assessment','Évaluation préclinique','Evaluación preclínica','Präklinische Prüfung','临床前评估','पूर्व-नैदानिक जाँच'),
tr6('Secure a sponsor','Trouver un promoteur','Conseguir promotor','Sponsor finden','确定申办方','प्रायोजक खोजें'),
tr6('Clinical trials','Essais cliniques','Ensayos clínicos','Klinische Studien','临床试验','नैदानिक परीक्षण'),
tr6('Verify access','Vérifier l’accès','Comprobar el acceso','Zugang prüfen','核实可及性','पहुँच जाँचें'),
tr6('Long-term follow-up','Suivi à long terme','Seguimiento a largo plazo','Langzeitbeobachtung','长期随访','दीर्घकालीन निगरानी')]
const tasks6={
  "en": [
    [
      "Missing outcomes, overlapping cohorts and pooled cancers can distort results.",
      "Medical librarian, two independent readers, biostatistician and institutional privacy lead.",
      "Link reports to trials and flag overlapping cohorts. Provide identifiers, dates and reasons for exclusions.",
      "Compare registered and reported rEECur outcomes. List missing data, custodians and access conditions.",
      "Two readers reconcile extractions. Record the source, denominator, follow-up and usage rights per outcome or explicitly accept limitations.",
      "If critical data are missing, seek institutional access or narrow the question. Never upload individual records."
    ],
    [
      "The question may be answered already or have no bearing on care.",
      "Ewing relapse specialist, patient advocate, methodologist and radiologist for imaging questions.",
      "Compare the rEECur question with guidance and ongoing trials. Cite prior answers and gaps.",
      "Draft one page covering population, comparator, expected benefit, time frame and decisions for three possible outcomes.",
      "A clinician and patient advocate document relevance. A scientific lead accepts responsibility and specifies what would change a decision.",
      "If nothing would change, publish the synthesis and choose a different problem."
    ],
    [
      "Several agents may repeat the same error.",
      "Two independent analysts, external statistician and independent sarcoma specialist.",
      "Test UC-09 on two reports of the same trial. Document errors and disagreements with precise sources.",
      "Describe how to reproduce a published estimate. Look for conflicting findings and record assumptions and limitations.",
      "Independent reproduction meets a predefined tolerance. Report discrepancies, missing data and sensitivity to assumptions.",
      "Suspend conclusions and request external arbitration for unresolved material conflicts."
    ],
    [
      "A promising result may have no institutional lead.",
      "Specialist investigator, independent scientific board, families and clinical research lead.",
      "Compile a handoff with sources, negative findings, uncertainty, usage limits and decision requested.",
      "List skills and resources needed, proposed roles and review date. Do not imply a partnership.",
      "A centre agrees to the scope, names a lead and documents its decision. A literature project may end with a public synthesis.",
      "Without a lead or testable hypothesis do not announce a therapeutic programme."
    ],
    [
      "A laboratory effect may be unreliable, unsafe or fail to translate.",
      "Institutional lab, pharmacologist, toxicologist, independent replication team and ethics body.",
      "List positive and negative public studies for the selected lead. Separate preclinical and human evidence.",
      "Prepare a register of safety, feasibility and translation concerns for experts.",
      "An institutional report addresses reproducibility, limitations and safety. Experts justify any move toward a trial application.",
      "Stop and document failed replication or unjustifiable risks."
    ],
    [
      "Funding, sponsorship or realistic recruitment may be lacking.",
      "Academic or industry sponsor, specialist network, rare disease expert, funder, authorities and ethics committee.",
      "Map sites using public registries. Outline low and high recruitment estimates with assumptions. No patient contact.",
      "List responsibilities, funding, manufacturing, protections for minors and necessary approvals to confirm.",
      "Sponsor confirms budget, supply, centres and feasibility. Registration and all required permissions precede enrolment.",
      "Revise the protocol or network if recruitment is unrealistic. No recruitment on this platform."
    ],
    [
      "Tumour shrinkage can coexist with poor survival or severe toxicity.",
      "Investigators, biostatistician, patient advocates and independent oversight as specified by protocol.",
      "Compare registered endpoints with patient priorities. Separate response, recurrence, survival, toxicity and quality of life.",
      "Identify stopping rules, planned analyses and publication of negative findings in public protocols.",
      "Qualified teams assess each phase against the protocol. Evidence must support meaningful clinical benefit relative to harms before seeking access.",
      "Safety or futility signals trigger protocol review or stopping. No public votes on care."
    ],
    [
      "Authorisation alone does not ensure coverage or access.",
      "Regulators, assessment bodies, payers, hospital pharmacies and patient groups.",
      "For one country document approval, benefit assessment, funding and availability with official sources.",
      "Map geographic, financial and organisational barriers and propose a measure for each.",
      "Verify official decisions and actual availability with centres for each indication and territory.",
      "Report restrictions. Do not claim availability until verified."
    ],
    [
      "Incomplete follow-up can hide late relapse and long-term harm.",
      "Survivorship teams, epidemiologists, authorised registries and patient groups.",
      "Specify an aggregate follow-up table with time points, denominators, losses, recurrence, survival, harms and quality of life.",
      "Compare short and long reports from the same cohort. Document changes and unresolved questions.",
      "Independent teams assess long-term outcomes, uncertainty and follow-up losses. Reassess on each update.",
      "Extend observation if needed. Never infer an individual cure from a group average."
    ]
  ],
  "fr": [
    [
      "Les articles peuvent omettre des résultats, décrire les mêmes patients ou mélanger plusieurs maladies.",
      "Documentaliste médical, deux lecteurs indépendants, biostatisticien et délégué à la protection des données de l’institut.",
      "Relier les articles à leur essai et distinguer les cohortes qui se chevauchent. Livrer un tableau avec identifiants, dates et motifs d’exclusion.",
      "Comparer pour rEECur les critères du registre aux résultats publiés. Lister données manquantes, détenteurs et conditions d’accès.",
      "Deux lecteurs ont réconcilié les extractions. Pour chaque critère retenu, la source, le dénominateur, le suivi et les droits d’usage sont documentés ou une limite est explicitement acceptée.",
      "Si une donnée indispensable manque, demander un accès institutionnel ou réduire la question. Aucune donnée individuelle sur le site."
    ],
    [
      "Une réponse peut déjà exister ou ne rien changer pour les familles.",
      "Oncologue spécialiste des rechutes d’Ewing, représentant de patients, méthodologiste et radiologue si la question porte sur l’imagerie.",
      "Comparer la question rEECur aux recommandations récentes et aux essais en cours. Citer les réponses existantes et la lacune restante.",
      "Préparer une fiche d’une page avec population, comparaison, bénéfice attendu, délai et décision prévue selon trois résultats possibles.",
      "Un spécialiste et un représentant de patients confirment par écrit l’utilité de la question. Un responsable scientifique accepte de la porter et précise ce qui changerait la décision.",
      "Si la réponse existe ou si aucune décision ne changerait, publier la synthèse et choisir un autre problème."
    ],
    [
      "Plusieurs agents peuvent reproduire la même erreur de source, de calcul ou d’interprétation.",
      "Deux analystes indépendants, statisticien externe et expert du sarcome sans conflit d’intérêts.",
      "Tester la grille UC-09 sur deux articles du même essai. Rendre un relevé des erreurs et des divergences, sources précises à l’appui.",
      "Décrire comment reproduire une estimation publiée et rechercher un résultat contradictoire. Documenter les hypothèses et les limites.",
      "Une équipe indépendante reproduit le résultat dans la tolérance définie à l’avance. Les écarts, les données manquantes et l’effet des hypothèses alternatives sont publiés.",
      "Si une contradiction importante persiste, suspendre la conclusion et demander un arbitrage externe."
    ],
    [
      "Un résultat intéressant peut ne déboucher sur aucune décision institutionnelle.",
      "Investigateur d’un centre expert, comité scientifique indépendant, représentants des familles et responsable de la recherche clinique.",
      "Assembler un dossier de transfert avec sources, résultats négatifs, incertitudes, limites d’usage et décision demandée au centre.",
      "Cartographier les compétences et ressources manquantes. Proposer un responsable par fonction et une date de réexamen, sans annoncer de partenariat.",
      "Un centre accepte le périmètre, identifie un responsable et motive par écrit la suite retenue. Un travail documentaire peut se terminer par une synthèse publique.",
      "En l’absence d’un porteur ou d’une hypothèse testable, ne pas annoncer de programme thérapeutique."
    ],
    [
      "Un effet observé en laboratoire peut ne pas être reproductible, transposable ou suffisamment sûr.",
      "Laboratoire institutionnel, pharmacologue, toxicologue, équipe indépendante de réplication et comité éthique compétent.",
      "Recenser les études publiques positives et négatives sur la piste retenue. Distinguer preuves précliniques et observations chez l’humain.",
      "Préparer un registre des incertitudes de sécurité, de faisabilité et de transposition à soumettre aux experts.",
      "Un rapport institutionnel documente la reproductibilité, les limites et les données de sécurité. Les experts justifient la préparation éventuelle d’un dossier d’essai.",
      "Si la réplication échoue ou si le risque paraît injustifié, interrompre cette piste et documenter le résultat."
    ],
    [
      "Un essai peut échouer faute de promoteur, de financement, de centres ou de patients éligibles.",
      "Promoteur académique ou industriel, réseau de centres experts, spécialiste des maladies rares, financeur, autorités et comité d’éthique.",
      "Cartographier les centres à partir des registres publics et estimer la faisabilité du recrutement avec hypothèses basse et haute. Ne contacter aucun patient.",
      "Préparer une liste des responsabilités, financements, exigences de fabrication, protections des mineurs et autorisations à confirmer.",
      "Le promoteur confirme budget, approvisionnement, centres et faisabilité. Le protocole est enregistré et les autorisations requises sont obtenues avant inclusion.",
      "En cas de recrutement irréaliste, revoir le protocole ou élargir le réseau. Aucun recrutement par la plateforme."
    ],
    [
      "Une tumeur peut diminuer sans gain durable de survie ou avec une toxicité excessive.",
      "Investigateurs, biostatisticien, représentants de patients et instance indépendante de surveillance selon le protocole.",
      "Comparer les critères publics des essais avec les priorités des familles. Séparer réponse tumorale, rechute, survie, toxicité et qualité de vie.",
      "Relever dans les protocoles publics les règles d’arrêt, les analyses prévues et les modalités de publication des résultats négatifs.",
      "À chaque phase, l’équipe habilitée examine sécurité et résultats selon le protocole. Pour envisager l’accès, les données doivent étayer un bénéfice clinique pertinent au regard des risques.",
      "Signaux de sécurité ou futilité déclenchent la procédure de réexamen ou d’arrêt du protocole. Aucun vote public sur les soins."
    ],
    [
      "Une autorisation ne garantit ni remboursement, ni disponibilité, ni accès équitable.",
      "Autorités compétentes, organismes d’évaluation, payeurs, pharmacies hospitalières et associations de patients.",
      "Distinguer pour un pays donné autorisation, évaluation du bénéfice, financement et disponibilité. Sourcer chaque statut auprès des organismes compétents.",
      "Recenser les obstacles géographiques, financiers et organisationnels à l’accès et proposer un indicateur pour chacun.",
      "Pour le territoire et l’indication visés, les décisions officielles et les conditions réelles d’accès sont vérifiées avec les centres.",
      "Signaler toute restriction. Ne pas annoncer un traitement disponible tant que l’accès effectif reste incertain."
    ],
    [
      "Un suivi court ou incomplet peut masquer des rechutes tardives ou des séquelles.",
      "Oncologues de suivi, épidémiologistes, registres autorisés et associations de patients et anciens patients.",
      "Définir un tableau de suivi agrégé avec horizons, effectifs suivis, perdus de vue, rechutes, survie, séquelles et qualité de vie.",
      "Comparer les suivis courts et longs d’une même cohorte. Décrire ce qui change et ce qui reste impossible à conclure.",
      "Des résultats à long terme avec incertitudes et pertes de suivi sont évalués par des équipes indépendantes. Les conclusions sont révisées à chaque mise à jour.",
      "Si le suivi est insuffisant, prolonger l’observation. Ne jamais déduire une guérison individuelle d’une moyenne de groupe."
    ]
  ],
  "es": [
    [
      "Faltan datos o se cuentan pacientes dos veces.",
      "Documentalista, dos lectores independientes, bioestadístico y responsable de privacidad.",
      "Vincular artículos y ensayos. Anotar cohortes solapadas, identificadores, fechas y exclusiones justificadas.",
      "Comparar el registro de rEECur con las publicaciones. Anotar datos ausentes, responsables y condiciones de acceso.",
      "Dos lectores concilian las extracciones y documentan fuente, denominador, seguimiento, derechos de uso y limitaciones.",
      "Pedir acceso institucional o acotar la pregunta. Nunca subir datos individuales."
    ],
    [
      "La respuesta podría conocerse o no cambiar ninguna decisión.",
      "Oncólogo experto en recaídas, representante de pacientes, metodólogo y radiólogo si procede.",
      "Contrastar la pregunta de rEECur con guías y ensayos activos. Citar respuestas y lagunas.",
      "Redactar una página con población, comparación, beneficio, plazo y decisiones para tres desenlaces posibles.",
      "Un clínico y un representante de pacientes confirman por escrito la utilidad. Un investigador asume la responsabilidad y define qué decisión cambiaría.",
      "Si nada cambiaría, publicar la síntesis y reformular la pregunta."
    ],
    [
      "Varios agentes pueden repetir el mismo error.",
      "Dos analistas independientes, estadístico externo y especialista en sarcomas sin conflictos.",
      "Probar UC-09 en dos artículos del mismo ensayo. Documentar errores y discrepancias con referencias exactas.",
      "Explicar cómo reproducir una estimación y buscar resultados contradictorios. Indicar supuestos y límites.",
      "Un equipo independiente reproduce el resultado dentro del margen acordado. Se publican diferencias, datos ausentes y análisis de sensibilidad.",
      "Suspender las conclusiones y solicitar arbitraje externo si persiste una discrepancia importante."
    ],
    [
      "Falta una institución responsable.",
      "Investigador de un centro experto, comité independiente, familias y responsable de investigación clínica.",
      "Preparar el expediente con fuentes, resultados negativos, incertidumbres, límites de uso y decisión solicitada.",
      "Identificar competencias, recursos y funciones necesarios y una fecha de revisión. No dar por hecho ninguna colaboración.",
      "Un centro acepta el alcance, nombra responsable y justifica la decisión por escrito. Una síntesis puede ser el resultado final.",
      "Sin responsable ni hipótesis comprobable, no anunciar un programa terapéutico."
    ],
    [
      "Un efecto de laboratorio puede no reproducirse o ser inseguro.",
      "Laboratorio institucional, farmacólogo, toxicólogo, equipo independiente y comité ético.",
      "Inventariar trabajos favorables y negativos sobre la hipótesis. Separar estudios preclínicos y humanos.",
      "Preparar para expertos una lista de dudas sobre seguridad, viabilidad y aplicación clínica.",
      "Un informe institucional evalúa reproducibilidad, límites y seguridad. Expertos justifican la preparación de una solicitud de ensayo.",
      "Detener y documentar si falla la réplica o el riesgo es injustificable."
    ],
    [
      "Pueden faltar promotor, fondos, centros o participantes.",
      "Promotor académico o industrial, red clínica, especialistas, financiador, autoridades y comité ético.",
      "Localizar centros en registros públicos y estimar dos escenarios de reclutamiento con supuestos. No contactar con pacientes.",
      "Enumerar obligaciones, financiación, fabricación, protección de menores y permisos por confirmar.",
      "El promotor confirma presupuesto, suministro, centros y viabilidad. Registro y permisos antes de incluir participantes.",
      "Revisar protocolo o red si el reclutamiento es inviable. No reclutar aquí."
    ],
    [
      "Reducir el tumor puede no mejorar la supervivencia o causar toxicidad grave.",
      "Investigadores, bioestadístico, representantes de pacientes y supervisión independiente según protocolo.",
      "Contrastar criterios registrados con prioridades familiares. Distinguir respuesta, recaída, supervivencia, toxicidad y calidad de vida.",
      "Identificar reglas de parada, análisis previstos y publicación de resultados negativos en protocolos públicos.",
      "El equipo autorizado evalúa cada fase según protocolo. Para solicitar acceso, demostrar beneficio clínicamente relevante frente a riesgos.",
      "Ante riesgos o inutilidad, aplicar las reglas de revisión o parada. Ninguna votación pública sobre cuidados."
    ],
    [
      "La autorización no garantiza financiación ni acceso.",
      "Reguladores, evaluadores, financiadores, farmacias hospitalarias y asociaciones.",
      "Documentar autorización, evaluación, financiación y disponibilidad en un país con fuentes oficiales.",
      "Identificar barreras geográficas, económicas y organizativas con un indicador para cada una.",
      "Verificar decisiones oficiales y disponibilidad real con los centros para cada indicación y territorio.",
      "Comunicar restricciones y evitar afirmar que existe acceso sin verificarlo."
    ],
    [
      "Un seguimiento incompleto puede ocultar recaídas o secuelas tardías.",
      "Equipos de seguimiento, epidemiólogos, registros autorizados y asociaciones.",
      "Definir una tabla agregada con plazos, denominadores, pérdidas, recaídas, supervivencia, secuelas y calidad de vida.",
      "Comparar seguimientos cortos y largos de una cohorte. Anotar cambios y dudas pendientes.",
      "Evaluación independiente de resultados a largo plazo, incertidumbre y pérdidas. Revisar cada actualización.",
      "Prolongar el seguimiento si es necesario. Una media grupal no demuestra una curación individual."
    ]
  ],
  "de": [
    [
      "Fehlende Angaben und doppelt gezählte Patientengruppen verzerren Ergebnisse.",
      "Medizinische Bibliothek, zwei unabhängige Leser, Biostatistik und Datenschutz.",
      "Artikel mit Studien verknüpfen. Überschneidungen, Kennungen, Zeiträume und Ausschlussgründe erfassen.",
      "Register und Publikationen von rEECur vergleichen. Fehlende Daten, Zuständigkeiten und Zugriff klären.",
      "Zwei Leser gleichen Daten ab und dokumentieren Quelle, Nenner, Nachbeobachtung, Nutzungsrechte und Grenzen.",
      "Institutionellen Zugang beantragen oder Frage eingrenzen. Keine Einzeldaten hochladen."
    ],
    [
      "Die Antwort ist bekannt oder ändert keine Entscheidung.",
      "Rezidivexperten, Patientenvertretung, Methodiker und bei Bedarf Radiologie.",
      "Die rEECur-Frage mit Leitlinien und laufenden Studien abgleichen. Antworten und Lücken belegen.",
      "Eine Seite zu Population, Vergleich, Nutzen, Zeitraum und Entscheidungen für drei mögliche Ergebnisse erstellen.",
      "Facharzt und Patientenvertretung bestätigen den Nutzen schriftlich. Eine wissenschaftliche Leitung übernimmt und benennt die betroffene Entscheidung.",
      "Ohne Konsequenz die Übersicht veröffentlichen und eine andere Frage wählen."
    ],
    [
      "Mehrere Agenten können denselben Fehler machen.",
      "Zwei unabhängige Analysten, externe Statistik und unabhängige Sarkomexpertise.",
      "UC-09 an zwei Artikeln derselben Studie testen. Fehler und Abweichungen genau belegen.",
      "Nachrechnung eines Schätzwerts beschreiben und Gegenbelege suchen. Annahmen und Grenzen dokumentieren.",
      "Unabhängige Reproduktion innerhalb vorab definierter Toleranz. Abweichungen, fehlende Daten und Sensitivität offenlegen.",
      "Bei wesentlichen Konflikten Schlussfolgerung aussetzen und externe Beurteilung einholen."
    ],
    [
      "Es fehlt ein verantwortliches Zentrum.",
      "Studienleitung, unabhängiger Fachbeirat, Familien und klinische Forschung.",
      "Dossier mit Quellen, negativen Befunden, Unsicherheit, Nutzungsgrenzen und Entscheidungsfrage erstellen.",
      "Kompetenzen, Ressourcen, Rollen und Prüftermin vorschlagen. Keine Partnerschaft voraussetzen.",
      "Zentrum bestätigt Umfang, benennt Leitung und begründet die Entscheidung schriftlich. Eine Übersicht kann den Abschluss bilden.",
      "Ohne Leitung und prüfbare Hypothese kein Therapieprogramm ankündigen."
    ],
    [
      "Ein Laborbefund kann unzuverlässig oder klinisch nicht sicher sein.",
      "Institutslabor, Pharmakologie, Toxikologie, unabhängiges Team und Ethikkommission.",
      "Positive und negative Studien zum Ansatz auflisten. Präklinische und klinische Daten trennen.",
      "Offene Fragen zu Sicherheit, Machbarkeit und Übertragbarkeit für Experten sammeln.",
      "Institutioneller Bericht zu Reproduzierbarkeit, Grenzen und Sicherheit. Fachleute begründen die Vorbereitung eines Studienantrags.",
      "Bei fehlender Replikation oder unvertretbarem Risiko stoppen und dokumentieren."
    ],
    [
      "Sponsor, Geld, Zentren oder Teilnehmer könnten fehlen.",
      "Sponsor aus Forschung oder Industrie, Kliniknetz, Geldgeber, Behörden und Ethikkommission.",
      "Zentren in öffentlichen Registern suchen und zwei Rekrutierungsszenarien mit Annahmen schätzen. Kein Patientenkontakt.",
      "Zuständigkeiten, Budget, Herstellung, Schutz Minderjähriger und Genehmigungen auflisten.",
      "Sponsor bestätigt Budget, Versorgung, Zentren und Machbarkeit. Registrierung und Genehmigungen vor Einschluss.",
      "Bei unrealistischer Rekrutierung Protokoll oder Netzwerk ändern. Keine Rekrutierung hier."
    ],
    [
      "Ein kleinerer Tumor garantiert weder längeres Leben noch geringe Toxizität.",
      "Prüfärzte, Biostatistik, Patientenvertretung und unabhängige Aufsicht gemäß Protokoll.",
      "Endpunkte mit Familienprioritäten vergleichen. Ansprechen, Rückfall, Überleben, Toxizität und Lebensqualität unterscheiden.",
      "Abbruchregeln, geplante Analysen und Veröffentlichung negativer Befunde in Protokollen suchen.",
      "Fachteams prüfen jede Phase gemäß Protokoll. Ein klinisch relevanter Nutzen im Verhältnis zu Risiken muss belegt sein.",
      "Bei Gefahr oder Aussichtslosigkeit Abbruchregeln anwenden. Keine öffentliche Abstimmung über Behandlungen."
    ],
    [
      "Zulassung garantiert weder Erstattung noch Zugang.",
      "Behörden, Bewertungsstellen, Kostenträger, Klinikapotheken und Patientenverbände.",
      "Zulassung, Nutzenbewertung, Finanzierung und Verfügbarkeit eines Landes offiziell belegen.",
      "Regionale, finanzielle und organisatorische Hürden mit je einer Messgröße erfassen.",
      "Offizielle Entscheidungen und realen Zugang pro Gebiet und Indikation mit Zentren bestätigen.",
      "Einschränkungen nennen. Verfügbarkeit erst nach Prüfung melden."
    ],
    [
      "Eine kurze Nachbeobachtung kann Rückfälle und Spätfolgen übersehen.",
      "Nachsorgeteams, Epidemiologie, zugelassene Register und Patientenverbände.",
      "Aggregierte Tabelle für Zeitpunkte, Fallzahlen, Ausfälle, Rezidive, Überleben, Spätfolgen und Lebensqualität entwerfen.",
      "Kurze und lange Beobachtung derselben Kohorte vergleichen. Änderungen und Grenzen angeben.",
      "Unabhängige Bewertung langfristiger Ergebnisse, Unsicherheit und Ausfälle. Regelmäßige Neubewertung.",
      "Beobachtung bei Bedarf verlängern. Gruppenmittel belegen keine individuelle Heilung."
    ]
  ],
  "zh": [
    [
      "数据缺失或同一批患者被重复统计。",
      "医学图书馆员、两名独立审阅人、生物统计师和机构数据保护专员。",
      "将论文对应到试验，列明重叠队列、编号、日期及排除理由。",
      "对照 rEECur 注册信息与发表结果，记录缺失数据、管理方和使用条件。",
      "两名审阅人核对提取结果，注明来源、分母、随访、使用权限和局限。",
      "通过机构申请数据或缩小问题范围。严禁上传个人数据。"
    ],
    [
      "已有答案，或答案不会改变任何决定。",
      "尤文肉瘤复发专科医生、患者代表、方法学专家，必要时请放射科医生参与。",
      "对照指南和在研试验，列出 rEECur 问题已有的答案和证据空白。",
      "用一页说明人群、对照、预期获益、时间范围及三种结果对应的决策。",
      "医生与患者代表书面确认价值，科研负责人明确哪些决策会改变。",
      "若不会改变决策，发表综述并另选问题。"
    ],
    [
      "多个智能体可能重复同一错误。",
      "两名独立分析人员、外部统计师和无利益冲突的肉瘤专家。",
      "用同一试验的两篇论文测试 UC-09，逐项注明差异、错误和来源。",
      "说明如何复核已发表的估计值，查找反面证据并记录假设和局限。",
      "独立团队在预设误差内复现结果，公开差异、缺失数据和敏感性分析。",
      "重大分歧未解决时暂停下结论，申请外部评议。"
    ],
    [
      "没有机构负责后续研究。",
      "专科中心研究者、独立科学委员会、患者家庭及临床研究负责人。",
      "整理移交材料，包括来源、阴性结果、不确定性、使用限制和待决事项。",
      "列出所需能力、资源、职责和复核日期。不得假定合作已成立。",
      "中心确认范围，指定负责人并书面说明决策。文献综述可以是最终成果。",
      "若无负责人或可检验假设，不宣称已启动治疗项目。"
    ],
    [
      "实验室结果可能无法重复或无法安全用于人体。",
      "机构实验室、药理学家、毒理学家、独立复核团队和伦理委员会。",
      "列举相关正反研究，区分临床前和人体证据。",
      "为专家整理安全性、可行性及临床转化方面的问题清单。",
      "机构报告说明重复性、局限和安全性，专家论证是否准备试验申请。",
      "若无法复现或风险不可接受，停止并记录。"
    ],
    [
      "申办方、资金、中心或可入组人数可能不足。",
      "学术或产业申办方、专科中心网络、资助方、监管及伦理机构。",
      "用公共注册库列出中心，并说明招募人数的高低估计和假设。不得联系患者。",
      "列出职责、经费、生产要求、未成年人保护及审批事项。",
      "申办方确认预算、供应、中心和可行性。入组前完成注册和必要审批。",
      "调整方案或扩大网络。不得在本站招募患者。"
    ],
    [
      "肿瘤缩小未必延长寿命，还可能伴随严重毒性。",
      "研究者、生物统计师、患者代表和方案规定的独立监督方。",
      "对照家庭优先事项，区分肿瘤反应、复发、生存、毒性和生活质量。",
      "查阅公开方案，提取停止规则、分析计划和阴性结果发表方式。",
      "专业团队按方案审查各阶段。申请使用前须有与风险相称的临床获益证据。",
      "出现安全或无效信号时按方案复核或停止。公众不对治疗投票。"
    ],
    [
      "获批并不保证报销和实际可及性。",
      "监管机构、评估机构、支付方、医院药房和患者组织。",
      "引用官方资料，区分一个国家的批准、获益评估、支付和实际供应。",
      "列出地域、经济和组织障碍，各提出一项指标。",
      "按地区和适应证与中心核实官方决定及实际可及性。",
      "说明限制，未经核实不得声称可获得治疗。"
    ],
    [
      "随访不足可能遗漏晚期复发或后遗症。",
      "随访团队、流行病学家、获授权的登记机构及患者组织。",
      "设计汇总表，记录时间、人数、失访、复发、生存、后遗症和生活质量。",
      "对比同一队列的短期和长期报告，注明变化和未解决的问题。",
      "独立团队评估长期结果、不确定性及失访。每次更新重新评估。",
      "必要时延长随访。群体平均值不能证明个人治愈。"
    ]
  ],
  "hi": [
    [
      "अधूरे आँकड़े या एक ही समूह की दोहरी गिनती।",
      "चिकित्सा पुस्तकालय विशेषज्ञ, दो स्वतंत्र पाठक, जैवसांख्यिकी और गोपनीयता विशेषज्ञ।",
      "लेखों को परीक्षणों से जोड़ें। साझा समूह, पहचान संख्या, तारीख और हटाने के कारण लिखें।",
      "rEECur रजिस्टर और प्रकाशनों की तुलना करें। गुम आँकड़े, संरक्षक और पहुँच की शर्तें लिखें।",
      "दो पाठक स्रोत, कुल संख्या, अनुवर्ती अवधि, अधिकार और सीमाओं का मिलान करें।",
      "संस्था से अनुमति लें या सवाल सीमित करें। निजी आँकड़े न डालें।"
    ],
    [
      "जवाब पहले से हो या उससे निर्णय न बदले।",
      "ईविंग के दोबारा होने के विशेषज्ञ, रोगी प्रतिनिधि, पद्धति विशेषज्ञ और ज़रूरत पर रेडियोलॉजिस्ट।",
      "rEECur के सवाल को दिशानिर्देशों और चल रहे परीक्षणों से मिलाएँ। उत्तर और कमियाँ लिखें।",
      "एक पन्ने में समूह, तुलना, लाभ, अवधि और तीन संभावित नतीजों पर फैसले लिखें।",
      "डॉक्टर और रोगी प्रतिनिधि लिखित उपयोगिता बताएं। वैज्ञानिक प्रमुख जिम्मेदारी लें और बताएं कि कौन सा फैसला बदलेगा।",
      "कुछ न बदले तो सार प्रकाशित कर नया सवाल चुनें।"
    ],
    [
      "कई एजेंट एक ही गलती दोहरा सकते हैं।",
      "दो स्वतंत्र विश्लेषक, बाहरी सांख्यिकीविद और निष्पक्ष सारकोमा विशेषज्ञ।",
      "एक परीक्षण के दो लेखों पर UC-09 जाँचें। गलती और अंतर के सटीक स्रोत दें।",
      "प्रकाशित अनुमान की पुनर्गणना समझाएँ। विपरीत साक्ष्य, धारणाएँ और सीमाएँ लिखें।",
      "स्वतंत्र टीम तय सीमा में नतीजा दोहराए। अंतर, अधूरे आँकड़े और धारणाओं का असर प्रकाशित करें।",
      "बड़ा मतभेद हो तो निष्कर्ष रोककर बाहरी समीक्षा लें।"
    ],
    [
      "आगे की जिम्मेदारी लेने वाला केंद्र न मिले।",
      "विशेषज्ञ केंद्र के शोधकर्ता, स्वतंत्र समिति, परिवार और नैदानिक शोध प्रमुख।",
      "स्रोत, नकारात्मक परिणाम, अनिश्चितता, उपयोग की सीमा और अपेक्षित निर्णय का दस्तावेज़ बनाएँ।",
      "कौशल, संसाधन, भूमिकाएँ और समीक्षा की तारीख सुझाएँ। साझेदारी का दावा न करें।",
      "केंद्र दायरा स्वीकारे, प्रमुख तय करे और लिखित कारण दे। साहित्य समीक्षा भी अंतिम परिणाम हो सकती है।",
      "जिम्मेदार टीम या जाँच योग्य परिकल्पना न हो तो उपचार परियोजना घोषित न करें।"
    ],
    [
      "प्रयोगशाला का असर दोहराना कठिन या मानव के लिए असुरक्षित हो सकता है।",
      "संस्थागत प्रयोगशाला, औषधि और विष विज्ञान विशेषज्ञ, स्वतंत्र दल और नैतिक समिति।",
      "सकारात्मक और नकारात्मक अध्ययन गिनें। मानव और पूर्व-नैदानिक साक्ष्य अलग रखें।",
      "सुरक्षा, व्यावहारिकता और नैदानिक उपयोग के खुले सवाल विशेषज्ञों के लिए लिखें।",
      "संस्था दोहराव, सीमाओं और सुरक्षा पर रिपोर्ट दे। विशेषज्ञ परीक्षण आवेदन की वजह बताएं।",
      "नतीजा न दोहरे या जोखिम अस्वीकार्य हो तो रोककर दर्ज करें।"
    ],
    [
      "प्रायोजक, धन, केंद्र या पर्याप्त प्रतिभागी न मिलें।",
      "शैक्षिक या औद्योगिक प्रायोजक, अस्पताल नेटवर्क, वित्तदाता, नियामक और नैतिक समिति।",
      "सार्वजनिक रजिस्टर से केंद्र खोजें। भर्ती के दो अनुमान और आधार दें। मरीजों से संपर्क न करें।",
      "जिम्मेदारी, बजट, उत्पादन, नाबालिगों की सुरक्षा और अनुमतियों की सूची बनाएं।",
      "प्रायोजक बजट, आपूर्ति, केंद्र और व्यवहार्यता की पुष्टि करे। भर्ती से पहले पंजीकरण और सभी मंजूरियाँ हों।",
      "योजना या नेटवर्क बदलें। यहाँ भर्ती न करें।"
    ],
    [
      "ट्यूमर घटने पर भी उम्र न बढ़े या गंभीर दुष्प्रभाव हों।",
      "शोधकर्ता, जैवसांख्यिकीविद, रोगी प्रतिनिधि और स्वतंत्र निगरानी दल।",
      "परिवार की प्राथमिकताओं से तुलना करें। प्रतिक्रिया, पुनरावृत्ति, जीवनकाल, विषाक्तता और जीवन गुणवत्ता अलग रखें।",
      "सार्वजनिक प्रोटोकॉल से रोकने के नियम, विश्लेषण और नकारात्मक नतीजों का प्रकाशन दर्ज करें।",
      "विशेषज्ञ हर चरण की समीक्षा करें। जोखिम की तुलना में सार्थक नैदानिक लाभ का प्रमाण आवश्यक है।",
      "खतरे या लाभ न मिलने पर प्रोटोकॉल के अनुसार समीक्षा या रोक। इलाज पर जनमत नहीं।"
    ],
    [
      "मंजूरी से खर्च और उपलब्धता की गारंटी नहीं मिलती।",
      "नियामक, मूल्यांकन संस्थाएँ, भुगतानकर्ता, अस्पताल फार्मेसी और रोगी संगठन।",
      "एक देश में मंजूरी, लाभ मूल्यांकन, भुगतान और उपलब्धता के आधिकारिक स्रोत दें।",
      "भौगोलिक, आर्थिक और संगठनात्मक बाधाओं के लिए एक-एक सूचक दें।",
      "केंद्रों से हर क्षेत्र और उपयोग के लिए निर्णय और वास्तविक पहुँच जाँचें।",
      "सीमाएँ बताएं। पुष्टि से पहले उपलब्धता का दावा न करें।"
    ],
    [
      "कम निगरानी से देर से लौटने वाला रोग या दीर्घकालीन नुकसान छूट सकता है।",
      "अनुवर्ती टीम, महामारी विशेषज्ञ, अधिकृत रजिस्टर और रोगी संगठन।",
      "समय, संख्या, संपर्क टूटना, पुनरावृत्ति, जीवनकाल, दीर्घकालीन असर और जीवन गुणवत्ता की सारणी बनाएँ।",
      "एक समूह की छोटी और लंबी अवधि की रिपोर्ट मिलाएँ। बदलाव और अनसुलझे सवाल लिखें।",
      "स्वतंत्र टीम दीर्घकालीन परिणाम, अनिश्चितता और अधूरे अनुवर्तन की समीक्षा करे। हर बदलाव पर फिर जाँचें।",
      "ज़रूरत हो तो निगरानी बढ़ाएँ। समूह के औसत से किसी व्यक्ति की पूर्ण स्वस्थता सिद्ध नहीं होती।"
    ]
  ]
}
const prep6=()=>tasks6[loc6].flatMap((a,k)=>a.slice(2,4).map((text,j)=>({key:'R0'+(k+1)+'-'+(j+1),time:j?30:20,role:6,step:k,title:text,topic:titles6()[k],search:a.join(' ')})))
const gatesList6=()=>prep6().map((x,i)=>({key:x.key,task:[6,x.step,x.time,titles6()[x.step],titles6()[x.step],x.title,x.title]}))



const $=id=>document.getElementById(id), modal=$('modal'),app=$('app')
let fr=loc6==='fr',role=-1,stage=-1,saved=[],persist=true;
try{saved=JSON.parse(localStorage.getItem('uc3')||'[]')}catch{persist=false}
const t=translate6, esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const icons=['M3 9Q3 2 9 5L12 8L15 5Q21 2 21 9Q21 13 12 21Q3 13 3 9Z','M12 2Q12 12 22 12Q12 12 12 22Q12 12 2 12Q12 12 12 2Z M20 2V7M17.5 4.5H22.5','M8 3H16M10 3V10L4 20Q4 21 6 21H18Q20 21 20 20L14 10V3M8 14H16','M7 6L1 12L7 18M17 6L23 12L17 18M14 3L10 21']
const roles=()=>t(['I want to help','I have an AI agent','I’m a scientist','I’m a developer','Organizations'],['Je veux aider','J’ai un agent IA','Je suis scientifique','Je développe','Organisations'])
const steps=()=>t(['Build the community','Form a scientific board','Choose research questions','Reproduce findings','Investigate new findings','Independent validation','Clinical studies','Patient benefit','Long-term recovery'],['Réunir la communauté','Former un comité scientifique','Choisir les questions','Reproduire les résultats','Explorer les pistes','Validation indépendante','Études cliniques','Bénéfice pour les patients','Rémission durable'])
