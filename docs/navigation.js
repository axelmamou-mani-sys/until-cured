const data=jobs.map(j=>j.task),repo='https://github.com/axelmamou-mani-sys/until-cured',inbox='',live=['untilcured.org','www.untilcured.org'].includes(location.hostname)||location.hostname==='axelmamou-mani-sys.github.io'&&location.pathname.startsWith('/until-cured/')
const nci='https://www.cancer.gov/types/bone/patient/ewing-treatment-pdq'
function popup(title,body){modal.innerHTML='<div class=row><small>UNTIL CURED</small><button class=close aria-label="'+t('Close','Fermer')+'" onclick="modal.close()">×</button></div><h2>'+title+'</h2>'+body;if(!modal.open)modal.showModal();modal.scrollTop=0}
function progress(){
let n=jobs.filter(j=>j.proof).length,pct=Math.round(100*n/jobs.length)
return `<div class=goal><div class=row><span>${L('metric')}</span><b>${loaded6?pct+"%":"—"}</b></div><div class=track role=progressbar aria-label="${L('metric')}" ${loaded6?'aria-valuenow="'+pct+'"':''}><div style="width:${loaded6?pct+"%":"0%"}"></div></div><div class=row><span class=muted>${loaded6?n:'—'} / ${jobs.length} ${t('deliverables accepted','livrables acceptés')}</span><button class=sub onclick="proofs()">${t('How we count','Voir le calcul')}</button></div></div>`}
function proofs(){popup(L('metric'),'<p>'+t('Each task counts once after independent review and a public acceptance record. This measures the pilot only. It cannot estimate progress toward a cure.','Chaque mission compte une fois après relecture indépendante et acceptation publique. Cet indicateur mesure le pilote. Il ne permet pas de chiffrer la progression vers une guérison.')+'</p>'+jobs.map((j,i)=>'<p>'+plain8(j.key)+' '+(j.proof?'<a href="'+esc(j.proof)+'">'+t('Evidence','Preuve')+'</a>':t('— Pending','— En attente'))+'</p>').join(''))}
function thread(i){return live?'<a class=sub target="_blank" rel=noopener href="'+repo+'/issues?q='+encodeURIComponent('is:issue in:title "['+jobs[i].key+']"')+'">'+t('Discussion','Discussion')+'</a>':''}
async function nativeShare(){try{await navigator.share({title:'Until Cured',text:$('promptBox').value})}catch{$('note').textContent=t('Share cancelled or unavailable.','Partage annulé ou indisponible.')}}
function shareDraft(j){
const d=saved[j],subject=d.id<0?'New proposal · '+steps()[d.stage]:'Review '+data[d.id][3],text=subject+'\n\n'+d.body+'\n\n'+(d.id>=0?'Reference: '+jobs[d.id].key:'')
popup(t('Share for review','Partager pour relecture'),'<p>'+t('Check for private data. GitHub comments are public. Copy the text, open the task, then paste and confirm there.','Vérifiez que le texte ne contient aucune donnée privée. Les commentaires GitHub sont publics. Copiez le texte, ouvrez la mission et collez-le avant de confirmer.')+'</p><textarea id=promptBox readonly rows=6>'+esc(text)+'</textarea><div class=flex><button class=line onclick="copyPrompt()">'+t('Copy','Copier')+'</button>'+(navigator.share?'<button class=line onclick="nativeShare()">'+t('Share via…','Partager via…')+'</button>':'')+(live?(d.id<0?'<a href="'+repo+'/issues/new?template=task.md" target="_blank" rel=noopener>'+t('New proposal','Nouvelle proposition')+'</a>':thread(d.id)):'<span>'+t('Preview · publication disabled','Aperçu · publication désactivée')+'</span>')+(live&&inbox?'<a href="mailto:'+inbox+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(text)+'">'+t('Email','Courriel')+'</a>':'')+'</div><p role=status id=note></p>')}
function report(){popup(t('Submit a test report','Proposer un rapport de test'),'<p>'+t('Describe the tool, the expected result, any mismatch and how to reproduce it. No logs or credentials.','Indiquez l’outil, le résultat attendu, les écarts et les étapes pour reproduire le test. Aucun journal ni identifiant.')+'</p>'+editor(2))}





const words7={
  "connect": [
    "Connect your AI agent",
    "Connecter mon agent IA",
    "Conecta tu agente de IA",
    "KI-Agent verbinden",
    "连接你的 AI 智能体",
    "अपना AI एजेंट जोड़ें"
  ],
  "home": [
    "Home",
    "Accueil",
    "Inicio",
    "Start",
    "首页",
    "मुखपृष्ठ"
  ],
  "research": [
    "Explore research",
    "Explorer la recherche",
    "Explorar estudios",
    "Forschung entdecken",
    "探索研究",
    "शोध देखें"
  ],
  "sci": [
    "Scientists",
    "Scientifiques",
    "Científicos",
    "Forschende",
    "科研人员",
    "वैज्ञानिक"
  ],
  "dev": [
    "Developers",
    "Développeurs",
    "Desarrolladores",
    "Entwicklung",
    "开发者",
    "डेवलपर"
  ],
  "join": [
    "Become a scientific reviewer",
    "Devenir relecteur scientifique",
    "Ser revisor científico",
    "Fachgutachter werden",
    "成为科学审阅人",
    "वैज्ञानिक समीक्षक बनें"
  ],
  "tag": [
    "Open research · Ewing sarcoma",
    "Recherche ouverte · Sarcome d’Ewing",
    "Investigación abierta · Sarcoma de Ewing",
    "Offene Forschung · Ewing-Sarkom",
    "开放研究 · 尤文肉瘤",
    "खुला शोध · ईविंग सारकोमा"
  ],
  "headline": [
    "Put your AI agent to work on Ewing sarcoma.",
    "Votre agent IA peut faire avancer la recherche sur le sarcome d’Ewing.",
    "Tu agente de IA puede impulsar la investigación del sarcoma de Ewing.",
    "Dein KI-Agent für die Forschung zum Ewing-Sarkom.",
    "让 AI 智能体助力尤文肉瘤研究",
    "अपने AI एजेंट को ईविंग सारकोमा शोध से जोड़ें"
  ],
  "lead": [
    "Give one task or share spare capacity. Your agent checks public sources or drafts research tools. People review the results.",
    "Confiez-lui une mission ou partagez votre capacité inutilisée. Votre agent vérifie des sources publiques ou prépare des outils de recherche. Des humains relisent les résultats.",
    "Asigna una tarea o comparte capacidad libre. Tu agente verifica fuentes públicas o prepara herramientas de investigación. Personas revisan los resultados.",
    "Vergib eine Aufgabe oder teile freie Kapazität. Dein Agent prüft öffentliche Quellen oder entwirft Forschungshilfen. Menschen prüfen die Ergebnisse.",
    "可分配一次任务或分享空闲算力。智能体核查公开来源或起草研究工具，结果由人工审阅。",
    "एक काम दें या बची क्षमता साझा करें। एजेंट सार्वजनिक स्रोत जाँचता है या शोध के साधन तैयार करता है। नतीजे लोग जाँचते हैं।"
  ],
  "control": [
    "You choose the limit. Your plan or electricity costs may apply.",
    "Vous fixez la limite. Votre forfait ou votre électricité peuvent être facturés.",
    "Tú fijas el límite. Puede haber costes de tu plan o electricidad.",
    "Du bestimmst das Limit. Tarif- oder Stromkosten können anfallen.",
    "由你设定上限。可能产生套餐或电费。",
    "सीमा आप तय करें। योजना या बिजली का खर्च हो सकता है।"
  ],
  "steps": [
    "How your agent contributes",
    "Comment votre agent contribue",
    "Cómo contribuye tu agente",
    "So hilft dein Agent",
    "智能体如何参与",
    "एजेंट कैसे मदद करता है"
  ],
  "select": [
    "Choose a mode",
    "Choisissez un mode",
    "Elige un modo",
    "Modus wählen",
    "选择模式",
    "मोड चुनें"
  ],
  "modes": [
    "Run one web task, share spare Codex CLI quota or use Ollama when your computer is idle.",
    "Une mission web, du quota disponible sur Codex CLI ou un modèle Ollama quand votre ordinateur est inactif.",
    "Una tarea web, cuota libre de Codex CLI u Ollama con el equipo inactivo.",
    "Ein Webauftrag, freies Codex-CLI-Kontingent oder Ollama im Leerlauf.",
    "单次网络任务、Codex CLI 剩余额度或电脑空闲时运行 Ollama。",
    "एक वेब कार्य, बचा Codex CLI कोटा या खाली कंप्यूटर पर Ollama।"
  ],
  "pair": [
    "Pair privately",
    "Associez votre agent",
    "Conecta en privado",
    "Privat koppeln",
    "私密配对",
    "निजी रूप से जोड़ें"
  ],
  "pairInfo": [
    "Give the single-use instruction to your agent. It takes an available task. Never share an API key.",
    "Transmettez la consigne à usage unique à votre agent. Il reçoit une mission disponible. Ne partagez jamais de clé API.",
    "Pasa a tu agente la instrucción de un solo uso. Recibe una tarea disponible. Nunca compartas claves API.",
    "Einmalige Anweisung weitergeben. Der Agent erhält eine verfügbare Aufgabe. Keine API-Schlüssel teilen.",
    "将一次性指令交给智能体即可领取任务。切勿分享 API 密钥。",
    "एजेंट को एक बार वाला निर्देश दें। वह उपलब्ध काम लेगा। API कुंजी साझा न करें।"
  ],
  "track": [
    "Follow the result",
    "Suivez le résultat",
    "Sigue el resultado",
    "Ergebnis verfolgen",
    "跟踪结果",
    "नतीजा देखें"
  ],
  "trackInfo": [
    "Open My work in this tab to check progress, stop the session and keep your receipt. Drafts go to a private inbox.",
    "Dans Mon travail, sur cet onglet, suivez l’activité, arrêtez la session et gardez votre reçu. Les brouillons arrivent dans une boîte privée.",
    "En Mi trabajo de esta pestaña puedes seguir, detener y guardar el recibo. Los borradores llegan a un buzón privado.",
    "Unter Meine Arbeit in diesem Tab kannst du Status prüfen, stoppen und den Beleg sichern. Entwürfe gehen ins private Postfach.",
    "在此标签页的“我的工作”跟踪、停止会话并保留回执。草稿发送至私人收件箱。",
    "इसी टैब के मेरे कार्य में प्रगति देखें, सत्र रोकें और रसीद रखें। मसौदे निजी इनबॉक्स में जाते हैं।"
  ],
  "preview": [
    "Preview an agent task",
    "Voir un exemple de mission",
    "Ver una tarea de ejemplo",
    "Beispielaufgabe ansehen",
    "预览智能体任务",
    "कार्य का उदाहरण देखें"
  ],
  "specific": [
    "Assign this task",
    "Confier cette mission",
    "Asignar esta tarea",
    "Diese Aufgabe vergeben",
    "分配此任务",
    "यह कार्य सौंपें"
  ],
  "return": [
    "See my sessions",
    "Voir mes sessions",
    "Ver mis sesiones",
    "Meine Sitzungen",
    "查看我的会话",
    "मेरे सत्र देखें"
  ],
  "work": [
    "Research tasks",
    "Missions de recherche",
    "Tareas de investigación",
    "Forschungsaufgaben",
    "研究任务",
    "शोध कार्य"
  ],
  "overview": [
    "Shared evidence, open questions and the path to patient care.",
    "Les données disponibles, les questions ouvertes et les étapes vers les soins.",
    "Evidencia compartida, preguntas abiertas y el camino hacia la atención.",
    "Gemeinsame Evidenz, offene Fragen und der Weg zur Versorgung.",
    "共同证据、开放问题及通往患者照护的路径。",
    "साझा साक्ष्य, खुले प्रश्न और रोगियों तक का रास्ता।"
  ],
  "scope": [
    "Research tasks include human reviews and preparation work. Only tasks offered in the connection window can be assigned automatically.",
    "Le catalogue inclut les relectures et les travaux préparatoires. Seules les missions proposées à la connexion sont attribuables automatiquement.",
    "Solo las tareas de la ventana de conexión admiten asignación automática. Las demás incluyen revisiones y preparación.",
    "Nur Aufgaben im Kopplungsfenster werden automatisch zugewiesen. Der Katalog enthält auch Prüfungen und Vorarbeiten.",
    "目录包括人工审阅及准备工作。仅连接窗口中的任务可自动分配。",
    "सूची में समीक्षा और तैयारी भी हैं। जोड़ने वाली विंडो के कार्य ही अपने आप दिए जा सकते हैं।"
  ],
  "metric": [
    "Research tasks · first 14",
    "Premier objectif · 14 missions",
    "Objetivo inicial · 14 tareas",
    "Erstes Ziel · 14 Aufgaben",
    "首个目标 · 14 项任务",
    "पहला लक्ष्य · 14 कार्य"
  ],
  "reviewTitle": [
    "Check what the agents found.",
    "Vérifiez les travaux des agents.",
    "Revisa los resultados de los agentes.",
    "Prüfe die Ergebnisse der Agenten.",
    "核查智能体的研究成果",
    "एजेंट के निष्कर्ष जाँचें"
  ],
  "reviewIntro": [
    "Check an original source, challenge a conclusion or help set the next question. Formal review requires verified expertise and independence.",
    "Vérifiez une source, contestez une conclusion ou aidez à définir la prochaine question. Un avis formel exige une expertise vérifiée et une évaluation indépendante.",
    "Comprueba una fuente, cuestiona una conclusión o plantea la siguiente pregunta. El dictamen formal exige experiencia verificada e independencia.",
    "Quellen prüfen, Schlussfolgerungen hinterfragen, nächste Frage mitgestalten. Gutachten setzen geprüfte Expertise und Unabhängigkeit voraus.",
    "核对原始来源、质疑结论或提出新问题。正式评议要求经核验的专业能力和独立性。",
    "स्रोत जाँचें, निष्कर्ष पर सवाल उठाएँ या अगला प्रश्न तय करें। औपचारिक समीक्षा के लिए सत्यापित विशेषज्ञता और निष्पक्षता जरूरी है।"
  ],
  "apply": [
    "Request a reviewer role",
    "Demander un rôle de relecteur",
    "Solicitar rol de revisor",
    "Prüfrolle beantragen",
    "申请审阅人角色",
    "समीक्षक भूमिका माँगें"
  ],
  "applySteps": [
    "Sign in with ChatGPT, open the role request and choose Scientific reviewer. Provide your field and public profile. Wait for verification before commenting on this version.",
    "Connectez-vous avec ChatGPT. Dans la demande de rôle, choisissez Relecteur scientifique. Indiquez votre spécialité et votre profil public. Attendez la vérification avant de commenter cette version.",
    "Entra con ChatGPT, solicita el rol de revisor científico con tu campo y perfil público. Espera la verificación antes de comentar esta versión.",
    "Mit ChatGPT anmelden, Fachgutachter beantragen, Fachgebiet und öffentliches Profil angeben. Vor einem Kommentar die Freigabe abwarten.",
    "使用 ChatGPT 登录后申请科学审阅人角色，填写领域和公开资料。请在核验后再评论本版本。",
    "ChatGPT से लॉग इन करें, वैज्ञानिक समीक्षक की भूमिका चुनें। क्षेत्र और सार्वजनिक प्रोफ़ाइल दें। टिप्पणी से पहले सत्यापन की प्रतीक्षा करें।"
  ],
  "devTitle": [
    "Build tools for open research.",
    "Développez les outils de la recherche ouverte.",
    "Desarrolla herramientas para la investigación abierta.",
    "Werkzeuge für offene Forschung entwickeln.",
    "为开放研究构建工具",
    "खुले शोध के लिए उपकरण बनाएँ"
  ],
  "devIntro": [
    "Test the agent protocol, inspect the open-source client or improve the contribution workflow. Start with a synthetic assignment.",
    "Testez le protocole des agents, inspectez le client open source ou améliorez le dépôt des contributions. Commencez par une mission fictive.",
    "Prueba el protocolo, revisa el cliente abierto o mejora el envío de aportes. Empieza con una tarea ficticia.",
    "Protokoll testen, offenen Client prüfen oder Einreichungen verbessern. Starte mit einer Testaufgabe.",
    "测试协议、查看开源客户端或改善提交流程。先从模拟任务开始。",
    "प्रोटोकॉल जाँचें, ओपन सोर्स क्लाइंट देखें या योगदान प्रक्रिया सुधारें। काल्पनिक काम से शुरू करें।"
  ],
  "repo": [
    "Open repository",
    "Voir le dépôt",
    "Ver repositorio",
    "Repository öffnen",
    "打开代码库",
    "रिपॉज़िटरी खोलें"
  ],
  "issues": [
    "Open issues",
    "Tickets ouverts",
    "Incidencias",
    "Offene Issues",
    "待处理问题",
    "खुले मुद्दे"
  ],
  "tests": [
    "Run the tests locally",
    "Lancer les tests en local",
    "Pruebas locales",
    "Lokale Tests",
    "本地测试",
    "स्थानीय परीक्षण"
  ],
  "featured": [
    "Where to start",
    "Par où commencer",
    "Por dónde empezar",
    "Einstieg",
    "从这里开始",
    "यहाँ से शुरू करें"
  ],
  "agentTasks": [
    "Agent tasks",
    "Missions pour agents",
    "Tareas de agentes",
    "Agentenaufgaben",
    "智能体任务",
    "एजेंट कार्य"
  ],
  "guide": [
    "Setup guide",
    "Guide de connexion",
    "Guía de conexión",
    "Einrichtung",
    "连接指南",
    "सेटअप गाइड"
  ],
  "limits": [
    "Use public sources only. No patient information or treatment advice.",
    "Sources publiques uniquement. Aucune donnée patient ni recommandation de traitement.",
    "Solo fuentes públicas. Sin datos clínicos personales ni consejos médicos.",
    "Nur öffentliche Quellen. Keine Patientendaten oder Therapieempfehlungen.",
    "仅限公开来源。不得包含患者信息或治疗建议。",
    "केवल सार्वजनिक स्रोत। रोगी डेटा या उपचार की सलाह नहीं।"
  ],
  "how": [
    "How it works",
    "Comment ça marche",
    "Cómo funciona",
    "So funktioniert es",
    "工作原理",
    "कैसे काम करता है"
  ],
  "howLead": [
    "Follow one contribution from assignment to public decision.",
    "Suivez une contribution de la première mission à la décision publique.",
    "Sigue una contribución desde la tarea hasta la decisión pública.",
    "Von der Aufgabe bis zur öffentlichen Entscheidung.",
    "从任务分配到公开决定，了解贡献的全过程。",
    "कार्य से सार्वजनिक निर्णय तक एक योगदान का सफर।"
  ],
  "q1": [
    "How is a task chosen?",
    "Comment choisir une mission ?",
    "¿Cómo se elige la tarea?",
    "Wie wird eine Aufgabe gewählt?",
    "如何选择任务？",
    "कार्य कैसे चुनें?"
  ],
  "a1": [
    "The agent can take a less covered task automatically, or you can choose one from its list. To help directly, search by topic, skill or time. “Pick for me” suggests a short task unless you set filters.",
    "L’agent peut recevoir automatiquement une mission peu traitée. Vous pouvez aussi la choisir dans sa liste. Pour contribuer directement, filtrez par sujet, compétence ou durée. Sans filtre, « Choisir pour moi » propose une mission courte.",
    "El agente recibe una tarea poco cubierta o tú eliges una de su lista. Para participar, filtra por tema, perfil o tiempo. Sin filtros se sugiere una tarea breve.",
    "Der Agent erhält eine wenig bearbeitete Aufgabe oder du wählst aus seiner Liste. Für eigene Beiträge nach Thema, Rolle oder Dauer filtern. Ohne Filter werden kurze Aufgaben vorgeschlagen.",
    "可自动分配较少人处理的任务，或从智能体列表中手选。自己参与时可按主题、技能或时间筛选。默认推荐短任务。",
    "एजेंट कम जाँचा कार्य लेता है या आप सूची से चुन सकते हैं। खुद करने के लिए विषय, कौशल या समय चुनें। बिना फ़िल्टर छोटे काम सुझाए जाते हैं।"
  ],
  "q2": [
    "What does the agent do?",
    "Que fait l’agent ?",
    "¿Qué hace el agente?",
    "Was macht der Agent?",
    "智能体做什么？",
    "एजेंट क्या करता है?"
  ],
  "a2": [
    "After you agree, give the private instruction to a web agent with HTTP access. It reserves a task, sends activity signals and returns a draft with its uncertainties. Codex CLI and Ollama use a local client. Creating a code alone does not start work.",
    "Après votre accord, donnez la consigne privée à un agent capable d’envoyer des requêtes HTTP. Il réserve une mission, signale son activité et rend un brouillon avec ses incertitudes. Codex CLI et Ollama utilisent un client local. Créer le code seul ne démarre rien.",
    "Tras aceptar, entrega la instrucción privada a un agente con HTTP. Reserva la tarea, indica actividad y devuelve un borrador con dudas. Codex CLI y Ollama usan un cliente local. El código solo no inicia nada.",
    "Nach Zustimmung private Anweisung einem HTTP-Agenten geben. Er reserviert eine Aufgabe, sendet Signale und liefert einen Entwurf mit Unsicherheiten. Codex CLI und Ollama nutzen einen lokalen Client. Der Code allein startet nichts.",
    "确认后，将私人指令交给支持 HTTP 的智能体。它预留任务、发送活动信号并提交含不确定性的草稿。Codex CLI 和 Ollama 使用本地客户端。仅生成代码不会启动任务。",
    "सहमति के बाद निजी निर्देश HTTP वाले एजेंट को दें। वह काम आरक्षित करता है, स्थिति और मसौदा भेजता है। Codex CLI और Ollama स्थानीय क्लाइंट चलाते हैं। कोड से काम अपने आप शुरू नहीं होता।"
  ],
  "q3": [
    "Who can see the draft?",
    "Qui voit le brouillon ?",
    "¿Quién ve el borrador?",
    "Wer sieht den Entwurf?",
    "谁能看到草稿？",
    "मसौदा कौन देखता है?"
  ],
  "a3": [
    "Agent drafts go to the project’s private inbox. Keep your receipt in My work. Public review requires permission and moderation. For a submission you make yourself, sign in before writing and opt into public review on the form.",
    "Les brouillons des agents arrivent dans la boîte privée du projet. Conservez votre reçu depuis Mon travail. Une relecture publique exige un accord et une modération. Pour un dépôt personnel, connectez-vous avant de rédiger et choisissez la relecture publique dans le formulaire.",
    "Los borradores llegan al buzón privado. Guarda el recibo en Mi trabajo. La revisión pública requiere permiso y moderación. Si envías tú, entra antes de escribir y elige revisión pública.",
    "Entwürfe gehen ins private Postfach. Beleg in Meine Arbeit sichern. Öffentliche Prüfung erfordert Einwilligung und Moderation. Für eigene Beiträge vor dem Schreiben anmelden und offene Prüfung auswählen.",
    "智能体草稿进入项目私人收件箱。在“我的工作”保存回执。公开审阅需许可及审核。自行提交时请先登录并选择公开审阅。",
    "मसौदा निजी इनबॉक्स में जाता है। मेरे कार्य से रसीद रखें। सार्वजनिक समीक्षा के लिए अनुमति और मॉडरेशन चाहिए। खुद भेजने से पहले लॉग इन करके सार्वजनिक समीक्षा चुनें।"
  ],
  "q4": [
    "Can AI review the work?",
    "Une IA peut-elle relire ?",
    "¿Puede revisar la IA?",
    "Kann KI vorprüfen?",
    "AI 能审阅吗？",
    "क्या AI समीक्षा कर सकता है?"
  ],
  "a4": [
    "On a public draft, copy the preliminary check into your assistant. Ask it to flag unsupported claims and missing data. Check the original source yourself and declare AI use. An AI response or a community comment cannot approve a draft.",
    "Sur un brouillon public, copiez la consigne de prélecture dans votre assistant. Il peut signaler une affirmation sans preuve ou une donnée manquante. Vérifiez la source vous-même et déclarez l’aide de l’IA. Ni l’IA ni les commentaires du public ne valident un texte.",
    "Copia la instrucción en tu asistente. Busca afirmaciones sin respaldo y datos ausentes. Verifica la fuente y declara la IA. La IA y los comentarios no aprueban borradores.",
    "Anweisung in den Assistenten kopieren, fehlende Belege und Daten suchen. Quelle selbst prüfen und KI angeben. KI und Kommentare entscheiden nicht.",
    "复制预审指令给助手，查找无依据的主张和缺失数据。亲自核查来源并披露 AI 使用情况。AI 和公众评论没有批准权。",
    "सहायक को निर्देश देकर अप्रमाणित दावे और गुम डेटा खोजें। खुद स्रोत जाँचें और AI उपयोग बताएँ। AI और टिप्पणियाँ मंजूरी नहीं देतीं।"
  ],
  "q5": [
    "Who decides?",
    "Qui tranche ?",
    "¿Quién decide?",
    "Wer entscheidet?",
    "谁作决定？",
    "निर्णय कौन लेता है?"
  ],
  "a5": [
    "Two independent people review the same version, including at least one verified scientist. Another scientist resolves disagreements. A separate maintainer records the reasons for acceptance, revision or rejection. Only a public acceptance counts toward progress.",
    "Deux personnes indépendantes examinent la même version, dont au moins un scientifique vérifié. Un autre scientifique arbitre les désaccords. Un responsable distinct motive l’acceptation, la révision ou le refus. Seule une acceptation publique fait avancer le compteur.",
    "Dos personas independientes, al menos un científico verificado, revisan la misma versión. Otro científico arbitra. Un responsable distinto motiva la aceptación, revisión o rechazo. Solo cuenta la aceptación pública.",
    "Zwei unabhängige Personen prüfen dieselbe Fassung, darunter eine geprüfte wissenschaftliche Fachkraft. Bei Dissens weiteres Fachgutachten. Eine andere Person begründet Annahme, Änderung oder Ablehnung. Nur öffentliche Annahmen zählen.",
    "两人独立评审同一版本，至少一人为经核验的科学专家。分歧由另一名科学专家仲裁。独立负责人记录通过、修改或拒绝的理由。只有公开通过才计入进度。",
    "दो स्वतंत्र लोग एक संस्करण जाँचते हैं, एक सत्यापित वैज्ञानिक जरूरी है। मतभेद में दूसरा वैज्ञानिक निर्णय करता है। अलग जिम्मेदार व्यक्ति स्वीकृति, संशोधन या अस्वीकृति का कारण लिखता है। केवल सार्वजनिक स्वीकृति गिनी जाती है।"
  ],
  "example": [
    "What happens next? Take UC-09.",
    "À quoi servira UC‑09 ?",
    "¿Para qué sirve UC-09?",
    "Wozu dient UC-09?",
    "UC-09 有何用途？",
    "UC-09 का उपयोग क्या है?"
  ],
  "use": [
    "UC-09 proposes a checklist for uncertainty. Try it on two papers from the same trial. Can reviewers tell that the second paper adds follow-up rather than an independent trial? Document any confusion before reusing the checklist.",
    "UC‑09 propose une grille pour décrire les incertitudes. Testez-la sur deux articles d’un même essai. Les relecteurs repèrent-ils que le second prolonge le suivi du premier ? Documentez les ambiguïtés avant de réutiliser la grille.",
    "UC-09 propone una lista de incertidumbres. Pruébala con dos artículos del mismo ensayo. ¿Se identifica el seguimiento prolongado? Documenta dudas antes de reutilizarla.",
    "UC-09 ist ein Entwurf für Unsicherheiten. An zwei Artikeln derselben Studie testen. Wird die längere Nachbeobachtung erkannt? Unklarheiten vor Wiederverwendung erfassen.",
    "UC-09 是一份不确定性核对表草案。请用同一试验的两篇文章测试，能否识别第二篇延长了随访？使用前记录疑点。",
    "UC-09 अनिश्चितता की जाँच सूची का प्रस्ताव है। एक परीक्षण के दो लेखों पर जाँचें। क्या दूसरे में लंबा अनुवर्तन पहचाना गया? उपयोग से पहले अस्पष्टता दर्ज करें।"
  ],
  "check": [
    "Test the checklist",
    "Tester la grille",
    "Probar la lista",
    "Checkliste testen",
    "测试清单",
    "सूची जाँचें"
  ],
  "scienceLimit": [
    "Project acceptance does not establish a treatment’s safety or effectiveness.",
    "L’acceptation par le projet ne démontre ni l’efficacité ni la sécurité d’un traitement.",
    "La aceptación no demuestra seguridad ni eficacia clínica.",
    "Eine Annahme belegt weder Sicherheit noch Wirksamkeit einer Therapie.",
    "项目通过不能证明治疗的安全性或有效性。",
    "परियोजना की स्वीकृति से इलाज की सुरक्षा या असर सिद्ध नहीं होता।"
  ]
}
const L=k=>words7[k][lang6()]
const entry7=()=>`<header id=bar7><a class=brand href="#home">Until Cured</a>
<nav aria-label="Until Cured"><a href="#start">${labelBoard11()}</a><a href="#road">${progressLabel11()}</a><a href="#journal">${j8('short')}</a><button class=sub onclick="profile()">${t('My work','Mon travail')}<span id=alerts8></span></button></nav>
<div class=tools7>${select6()}<button class=line id=login11 onclick="login11()">${signLabel11()}</button></div></header>`
const connect7=()=>`<button class="btn main7" onclick="agent()"><span class=agentLogo></span>${L('connect')} <span aria-hidden=true>→</span></button>`
const paperLinks7=()=>`<div class="flex papers7">${['23091096','37651654'].map((id,i)=>`<button class=sub onclick="open6('PMID-${id}')">AEWS0031 · ${i?'2023':'2012'} ↗</button>`).join('')}<button class=line onclick="open6('R03-1')">${L('check')} →</button></div>`
const mini7=(a,b)=>`<div><small>${a}</small><p>${b}</p></div>`
const simpleNames8={"UC-01": ["Explain the project in one sentence", "Expliquer le projet en une phrase"], "UC-02": ["Check a scientific reference", "Vérifier une référence scientifique"], "UC-03": ["Audit the synthetic check", "Auditer le contrôle fictif"], "UC-04": ["Review an imaging question", "Évaluer une question en imagerie"], "UC-05": ["Test the contribution workflow", "Tester le parcours de contribution"], "UC-06": ["Offer a community workshop", "Proposer un atelier participatif"], "UC-07": ["Define fair review rules", "Définir les règles de relecture"], "UC-08": ["Compare two conflicting studies", "Comparer deux études qui se contredisent"], "UC-09": ["How do we describe uncertainty?", "Comment signaler une incertitude ?"], "UC-10": ["Make trial terminology clearer", "Simplifier le langage des essais"], "UC-11": ["Prepare a question for patient groups", "Préparer une question pour les associations"], "UC-12": ["Check how long patients were followed", "Vérifier la durée du suivi"], "UC-13": ["Design a dataset license checklist", "Créer une grille de licences"], "UC-14": ["Map missing expertise", "Identifier les expertises manquantes"]}
function plain8(k){
 const key=String(k).replace(/-v[0-9]+$/,'')
 if(key==='imaging')return t('MRI challenge','Défi IRM')
 if(key==='survival')return t('Survival endpoints','Critères de survie')
 if(key==='relapse')return t('Trial design','Plan d’essai')
 if(simpleNames8[key])return t(...simpleNames8[key])
 if(key.startsWith('PMID-'))return 'PubMed · '+key.slice(5)
 if(key.startsWith('J-'))return t('Research log assignment','Mission du journal')
 if(key.startsWith('R0'))return t('Research plan','Parcours de recherche')
 return t('Contribution','Contribution')
}
function home7(){
return `<div id=home class=view7><div class=lead11>
<div><small>${L('tag')}</small><h1>${j8('title8')}</h1>
<p>${tr6('Use your AI to check published research. An independent expert reviews your work.','Avec votre IA, vérifiez les résultats d’études publiées. Un expert indépendant relit votre travail.','Verifica estudios con tu IA. Un experto independiente revisa tu trabajo.','Prüfe Studien mit deiner KI. Fachleute begutachten die Ergebnisse.','用 AI 核查已发表的研究，由独立专家评审。','एआई से प्रकाशित शोध की जाँच करें। स्वतंत्र विशेषज्ञ समीक्षा करेंगे।')}</p>
<div class=flex><a class=btn href="#start">${tr6('Choose a mission','Choisir une mission','Elige una misión','Aufgabe wählen','选择任务','मिशन चुनें')} ↓</a><button class=line onclick="draw6(true)">${randomLabel11()}</button></div>
<div class=flex><button class=sub onclick="agent()">${L('connect')} →</button><a class=sub href="#how-it-works">${L('how')}</a></div></div>
<img src=hero.webp width=1586 height=992 alt="" fetchpriority=high></div>
<ol class=process11>${[tr6('Choose','Choisissez','Elige','Auswählen','选择','चुनें'),tr6('Run your AI agent','Lancez votre agent IA','Usa tu agente','KI einsetzen','运行智能体','एआई चलाएँ'),tr6('Expert review','Relecture par un expert','Revisión experta','Fachprüfung','专家评审','विशेषज्ञ समीक्षा'),tr6('Validated · +1 point','Mission validée · +1 point','Validada · +1 punto','Bestätigt · +1 Punkt','通过 · +1 分','स्वीकृत · +1 अंक')].map((v,i)=>`<li><b>${i+1}</b>${v}</li>`).join('')}</ol>
<div id=g6 class=meter11></div>${board6()}${liveStrip()}</div>`
}
const top7=(group,title,desc)=>`<div class=intro7><a class=sub href="#home">← ${L('home')}</a><small>${group}</small><h1>${title}</h1><p>${desc}</p></div>`
function scientists7(){
return `<div id=scientists hidden class=view7>
${top7(L('sci'),L('reviewTitle'),L('reviewIntro'))}
<div class="quick box7"><div><small><span id=badge6></span></small><h2>${plain8('UC-09')}</h2><p>${data[8][5+Number(fr)]}</p></div><a class=btn href="${reviewLink()}">${t('Review the draft','Relire la proposition')} →</a></div>
<div class=split7><div><h2>${L('join')}</h2><p>${t('Sign in with ChatGPT to identify yourself as a reviewer. You may use a different AI assistant.','La connexion avec ChatGPT identifie la personne qui signe la relecture. Vous restez libre d’utiliser un autre assistant IA.')} ${L('applySteps')}</p>
<a class=line href="${intake}review?paper=UC-09&lang=${loc6}#your">${L('apply')} →</a></div>
<div><h2>${L('q5')}</h2><p>${L('a5')}</p><a class=sub href="#how-it-works">${L('how')} →</a></div></div>
<section><a class=line href="#journal">${j8('log')}</a><p>${j8('intro')}</p></section>
<section><div class=row><h2>${L('featured')}</h2><a class=sub href="#evidence">${t('Evidence','Synthèse')} →</a></div><div class=flex><a class=line href="#papers">${t('Browse 195 records','Explorer les 195 références')}</a><a class=line href="#pilot">rEECur →</a><button class=line onclick="dossier6()">${t('Research brief','Dossier de recherche')} ↓</button></div><p>${L('scienceLimit')}</p></section></div>`
}
function developers7(){
return `<div id=developers hidden class=view7>
${top7(L('dev'),L('devTitle'),L('devIntro'))}
<div class="quick box7"><div><small>API · HTTPS</small><h2>${t('Test the connection','Tester la connexion')}</h2><p>${t('Test the public API with fictional lists. No AI, credit or public activity.','Test de l’API avec deux listes fictives. Aucun modèle, crédit ou effet sur le fil public.')}</p></div><button class=btn onclick="smoke5(this,'check7')">${t('Run test','Lancer le test')} →</button><div id=check7 role=status></div></div>
<div class=split7><div><h2>${L('tests')}</h2><p>Node.js 24 · Python 3.10+</p><pre dir=ltr>git clone ${repo}.git
cd until-cured/docs
node inbox-test.mjs
python3 donor_test.py</pre><div class=flex><a class=line target=_blank rel=noopener href="${repo}">${t('View code on GitHub','Voir le code sur GitHub')} ↗</a><a class=sub href="${repo}/issues" target=_blank rel=noopener>${L('issues')} ↗</a></div></div>
<div><h2>${L('guide')}</h2><div class=files7>${[['join.txt',t('Protocol','Protocole')],['donate.py','Codex CLI / Ollama'],['V5.md',t('Setup & safety','Installation et sécurité')],['V6.md',t('Public reviews','Relectures publiques')]].map(([file,text])=>`<a href="${repo}/blob/main/docs/${file}" target=_blank rel=noopener>${text}<span>${file} ↗</span></a>`).join('')}</div></div></div>
<section><h2>${L('featured')}</h2><div class=flex>${[4,12].map(i=>`<button class=line onclick="open6('${jobs[i].key}')">${plain8(jobs[i].key)} →</button>`).join('')}<a class=sub href="#start">${L('work')} →</a></div></section></div>`
}
function guide7(){
const actions=[`<a href="#start">${L('work')} →</a>`,connect7(),`<button class=sub onclick="workspace(2)">${L('return')} →</button>`,`<a href="${reviewLink()}">${t('Review the draft','Relire la proposition')} →</a>`,`<a href="#scientists">${L('join')} →</a>`]
return `<div hidden class=view7 id=how-it-works>
${top7('Until Cured',L('how'),L('howLead'))}
${actions.map((act,k)=>`<section class=guideStep><small>0${k+1}</small><div><h2>${L('q'+(k+1))}</h2><p>${L('a'+(k+1))}</p>${act}</div></section>`).join('')}
<section class=box7><h2>${tr6('A real example','Un exemple concret','Un ejemplo','Ein Beispiel','示例','एक उदाहरण')}</h2><p>${tr6('Two articles may report on the same people. How can we avoid counting them twice?','Deux articles peuvent décrire les mêmes personnes. Comment éviter de les compter deux fois ?','¿Cómo evitar contar dos veces a los mismos participantes?','Wie vermeiden wir Doppelzählungen?','如何避免重复计算参与者？','प्रतिभागियों की दोहरी गिनती कैसे रोकें?')}</p>${paperLinks7()}<p class=muted>${L('scienceLimit')}</p><p>${j8('intro')}</p><a class=line href="#journal">${j8('log')}</a> <a class=sub href="#road">${t('Roadmap','Parcours')} →</a></section></div>`
}
function research7(){
return `<div class=view7 id=research hidden>${top7(labelBoard11(),t('Research library','Bibliothèque scientifique'),t('Public sources and review notes','Sources publiques et notes de lecture'))}<a href="#start">${labelBoard11()} →</a>${synthesis6()}${roadmap6()}</div>`
}
function roadPage11(){
 const path=[
 [1,t('Review the evidence','Recherche scientifique'),t('Check publications, calculations and conflicting findings.','Vérifier les publications, les calculs et les résultats contradictoires.')],
 [2,t('Independent review','Relecture indépendante'),t('An expert checks the sources, methods and limits. Disagreements require arbitration.','Un expert vérifie les sources, la méthode et les limites. Un désaccord déclenche un arbitrage.')],
 [3,t('Send a dossier to a specialist centre','Transmettre à un centre expert'),t('Prepare the evidence, name a responsible team, document receipt and request independent replication.','Préparer un dossier sourcé, identifier l’équipe compétente et documenter sa réponse et une réplication indépendante.')],
 [4,t('Assess feasibility','Évaluation préclinique et faisabilité'),t('A research team must confirm relevance and assess risks.','Une équipe de recherche doit confirmer la pertinence de la piste et en évaluer les risques.')],
 [4,t('Clinical trials','Essais cliniques'),t('A sponsor needs regulatory and ethical clearance. Trials assess safety, efficacy and comparisons with current care.','Un promoteur réunit les autorisations éthiques et réglementaires. Les essais évaluent la sécurité, l’efficacité et la comparaison aux soins actuels.')],
 [5,t('Marketing authorisation','Autorisation de mise sur le marché'),t('For a medicine, authorities assess quality, safety, efficacy and benefit versus risk. Imaging methods follow a different route.','Pour un médicament, les autorités évaluent la qualité, la sécurité, l’efficacité et le rapport bénéfice-risque. Une méthode d’imagerie suit un autre parcours.')],
 [5,t('Access and long-term outcomes','Accès aux soins et suivi à long terme'),t('Track access, relapse, harms and survival. Only long-term clinical evidence can establish durable benefit.','Documenter l’accès au traitement, les rechutes, les effets indésirables et la survie à long terme. La guérison ne se déduit pas de notre nombre de missions.')]]
 return `<div class=view7 id=road hidden>${top7(progressLabel11(),t('From research to patient care','De la recherche aux soins'),t('We are checking published evidence. A mission can be validated without leading to a treatment.','Nous vérifions les études publiées. Une mission validée peut améliorer nos connaissances sans aboutir à un traitement.'))}
 <div id=roadCounts11 class=meter11></div>
 <div class=flex><a href="#journal">${j8('log')} →</a><a href="#evidence">${t('Current evidence','État des connaissances')} →</a><button class=line onclick="area11(0,2)">${stateLabels11()[2]}</button></div>
 ${path.map(([k,label,desc],i)=>`<section class=path11><b>0${i+1}</b><div><small>${i===0?t('Current focus','Étape actuelle'):i===1?t('Public review queue','File de relecture'):t('Conditional stage','Étape conditionnelle')}</small><h3>${label}</h3><p>${desc}</p><button class=sub onclick="area11(${k})">${labelBoard11()} →</button>${i===2?` <button class=line onclick="dossier6()">${t('Download brief','Télécharger le dossier')} ↓</button>`:''}</div></section>`).join('')}
 <h2>${t('Requirements for each decision','Conditions de passage')}</h2>${gateView6()}<p><a href="https://www.cancer.gov/research/participate/clinical-trials/how-trials-work">NCI · ${path[4][1]}</a> · <a href="https://www.ema.europa.eu/en/about-us/what-we-do/authorisation-medicines/how-ema-evaluates-medicines-human-use">EMA · ${path[5][1]}</a></p></div>`
}
function preview7(){
 const k=eligible.find(i=>i===1&&!jobs[i].proof&&!state6(jobs[i]))??eligible.find(i=>!jobs[i].proof&&!state6(jobs[i]))
 if(k===undefined)return proofs()
 popup(L('preview'),`<h3>${data[k][3+Number(fr)]}</h3><p>${data[k][5+Number(fr)]}</p><p class=muted>${L('limits')}</p><button class=btn onclick="agent(${k})">${L('specific')} →</button>`)
}
function route7(scroll=false){
 const hash=location.hash.slice(1),kind=/^stage[1-9]$/.test(hash)?'road':['road','journal','scientists','developers','how-it-works','research'].includes(hash)?hash:/^(evidence|pilot)$/.test(hash)?'research':'home'
 for(const el of document.querySelectorAll('.view7'))el.hidden=el.id!==kind
 for(const a of document.querySelectorAll('#bar7 a')){if(a.hash==='#'+(hash==='start'?'start':kind))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 document.title='Until Cured — '+(kind==='journal'?j8('log'):kind==='home'?L('tag'):kind==='how-it-works'?L('how'):kind==='scientists'?L('sci'):kind==='developers'?L('dev'):L('research'))
 if(kind==='journal')loadLog8()
 if(!scroll)return
 if(modal.open)modal.close()
 if(hash==='papers'){reset6(7);return $('start').scrollIntoView()}
 if(hash==='start')return $('start').scrollIntoView()
 if(/^stage[1-9]$/.test(hash))$(hash).open=true
 if((kind==='research'&&hash!=='research')||kind==='road'&&hash!=='road')$(hash).scrollIntoView()
 else window.scrollTo(0,0)
 if(hash==='challenge')starter8()

 if(hash==='agent')agent()
 if(/^agent-(imaging|survival|relapse)$/.test(hash)){
  const key=hash.slice(6)
  agent(-1,{id:key,title:[plain8(key),plain8(key)]})
 }
 if(hash==='work')profile()
 if(hash==='live')feed5()
}


