/* أسئلة مقالية — المحاضرة 4: Service Models IaaS / PaaS / SaaS */
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(

{ id: "l4-01", lec: "4", type: "define",
  q: "Define IaaS, PaaS and SaaS precisely, giving two examples of each.",
  qa: "عرّف IaaS و PaaS و SaaS بدقة، مع مثالين لكل منها.",
  plan: ["IaaS: virtualized compute, storage, network + العميل يدير OS وما فوقه", "PaaS: managed runtime + المزوّد يدير OS/runtime/middleware", "SaaS: تطبيق جاهز + subscription", "أمثلة لكل نموذج", "قاعدة: المسؤولية تنتقل للمزوّد كلما صعدنا"],
  answer: `<ol>
<li><b>IaaS (Infrastructure as a Service):</b> provides <b>virtualized compute, storage, network</b>. The provider supplies <b>raw resources</b>; the <b>customer manages OS, middleware, apps</b>. Examples: <b>Amazon EC2, Azure VMs, Google Compute Engine</b>.</li>
<li><b>PaaS (Platform as a Service):</b> a <b>managed runtime and platform stack</b>. The <b>provider manages OS, runtime and middleware</b>; the <b>user deploys apps</b>. Examples: <b>Heroku, Google App Engine, Azure App Service</b>.</li>
<li><b>SaaS (Software as a Service):</b> <b>consumer-facing applications hosted by the provider</b>, with <b>minimal technical management for the customer</b> and a <b>subscription model</b>. Examples: <b>Gmail, Salesforce, Office 365, Dropbox</b>.</li>
</ol>
<p>As you move up from IaaS to SaaS, <b>responsibility shifts from the customer to the provider</b> while customer control decreases.</p>`,
  note: "أهم سؤال في المحاضرة 4. لكل نموذج: ماذا يقدّم المزوّد، وماذا يدير العميل، ومثال. لا تكتفِ بفك الاختصار."
},

{ id: "l4-02", lec: "4", type: "explain",
  q: "Explain IaaS in detail: its typical capabilities, the responsibility split, and its use cases.",
  qa: "اشرح IaaS بالتفصيل: قدراته المعتادة، توزيع المسؤولية، وحالات استخدامه.",
  plan: ["تعريف", "Capabilities الأربع", "Provider vs Customer", "Use cases الثلاث"],
  answer: `<p><b>IaaS</b> delivers virtualized compute, storage and network as raw resources (e.g. EC2).</p>
<p><b>Typical capabilities:</b></p>
<ul>
<li><b>Virtual machines and templates</b></li>
<li><b>Block and object storage options</b></li>
<li><b>Virtual networking, subnets, security groups</b></li>
<li><b>Snapshots, images, and auto scaling groups</b></li>
</ul>
<p><b>Who is responsible?</b> <b>Provider:</b> physical hardware, hypervisor, basic platform services. <b>Customer:</b> OS maintenance, middleware, app deployment, security patching.</p>
<p><b>Use cases:</b> <b>lift-and-shift migrations (legacy apps)</b>; <b>custom OS or middleware requirements</b>; <b>short-term compute needs (batch jobs, HPC)</b>.</p>`,
  note: "فخ شائع: نسيان أن security patching لنظام التشغيل مسؤولية العميل في IaaS."
},

{ id: "l4-03", lec: "4", type: "explain",
  q: "Explain PaaS in detail: its typical capabilities, responsibility model, and use cases.",
  qa: "اشرح PaaS بالتفصيل: قدراته، نموذج المسؤولية، وحالات الاستخدام.",
  plan: ["تعريف", "Capabilities الأربع", "Provider vs Customer", "Use cases الثلاث"],
  answer: `<p><b>PaaS</b> is a managed runtime and platform stack where developers only deploy code (e.g. Heroku).</p>
<p><b>Typical capabilities:</b></p>
<ul>
<li><b>Managed runtimes (Node, Java, Python, .NET)</b></li>
<li><b>Integrated CI/CD pipelines and deployment tooling</b></li>
<li><b>Managed databases, caching, and message services</b></li>
<li><b>Auto-scaling based on app metrics</b></li>
</ul>
<p><b>Responsibility model:</b> <b>Provider:</b> OS, runtime, middleware, platform services. <b>Customer:</b> application code, configuration, data within the app.</p>
<p><b>Use cases:</b> <b>rapid development and deployment for web/mobile backends</b>; <b>microservices frameworks with managed services</b>; <b>startups and teams prioritizing speed to market</b>.</p>`,
  note: "الكلمة المفتاحية في PaaS هي focus on code: الفريق يكتب الكود والمزوّد يتولى الباقي."
},

{ id: "l4-04", lec: "4", type: "explain",
  q: "Explain SaaS in detail: typical capabilities, responsibility, and use cases.",
  qa: "اشرح SaaS بالتفصيل: القدرات، المسؤولية، وحالات الاستخدام.",
  plan: ["تعريف + subscription", "Capabilities الثلاث", "Provider: entire stack، Customer: usage/config/data policies", "Use cases"],
  answer: `<p><b>SaaS</b> provides consumer-facing applications hosted by the provider, with minimal technical management and a subscription model (e.g. Gmail, Salesforce).</p>
<p><b>Typical capabilities:</b></p>
<ul>
<li><b>Fully managed application and data storage</b></li>
<li><b>User management, roles, and built-in features</b></li>
<li><b>Integration APIs and extensions (when provided)</b></li>
</ul>
<p><b>Responsibility:</b> <b>Provider: entire stack.</b> <b>Customer: usage, configuration, data management policies</b> (who has access, retention, sharing settings).</p>
<p><b>Use cases:</b> <b>email, CRM, collaboration, analytics dashboards</b>.</p>`,
  note: "حتى في SaaS يبقى على العميل شيء: البيانات وسياساتها والمستخدمون. المصحح يحب هذه النقطة."
},

{ id: "l4-05", lec: "4", type: "compare",
  q: "Using a responsibility table, compare On-site, IaaS, PaaS and SaaS: which layers does the customer manage and which does the provider manage?",
  qa: "باستخدام جدول المسؤولية، قارن بين On-site و IaaS و PaaS و SaaS: أي الطبقات يديرها العميل وأيها يديرها المزوّد؟",
  plan: ["الطبقات التسع من الأعلى: Applications, Data, Runtime, Middleware, O/S, Virtualization, Servers, Storage, Networking", "On-site: كله على العميل", "IaaS: المزوّد حتى Virtualization", "PaaS: المزوّد حتى Runtime", "SaaS: كله على المزوّد", "خلاصة: control مقابل convenience"],
  answer: `<table>
<tr><th>Layer</th><th>On-site</th><th>IaaS</th><th>PaaS</th><th>SaaS</th></tr>
<tr><td>Applications</td><td>You</td><td>You</td><td>You</td><td>Provider</td></tr>
<tr><td>Data</td><td>You</td><td>You</td><td>You</td><td>Provider</td></tr>
<tr><td>Runtime</td><td>You</td><td>You</td><td>Provider</td><td>Provider</td></tr>
<tr><td>Middleware</td><td>You</td><td>You</td><td>Provider</td><td>Provider</td></tr>
<tr><td>O/S</td><td>You</td><td>You</td><td>Provider</td><td>Provider</td></tr>
<tr><td>Virtualization</td><td>You</td><td>Provider</td><td>Provider</td><td>Provider</td></tr>
<tr><td>Servers</td><td>You</td><td>Provider</td><td>Provider</td><td>Provider</td></tr>
<tr><td>Storage</td><td>You</td><td>Provider</td><td>Provider</td><td>Provider</td></tr>
<tr><td>Networking</td><td>You</td><td>Provider</td><td>Provider</td><td>Provider</td></tr>
</table>
<p>On-site means the organization manages everything. IaaS hands over the bottom four layers, PaaS adds O/S, middleware and runtime, and SaaS hands over the whole stack. Moving right gives <b>less control but less operational burden</b>. (Even in SaaS the customer still governs data usage, configuration and access policies.)</p>`,
  note: "أهم رسم في المحاضرة 4. حيلة للحفظ: IaaS يقطع عند Virtualization، و PaaS يقطع عند Runtime، أي أن العميل يحتفظ فقط بـ Applications و Data."
},

{ id: "l4-06", lec: "4", type: "list",
  q: "Map the following real services to the correct service model and justify: EC2, Azure VMs, GCE, Heroku, Google App Engine, Azure App Service, Gmail, Salesforce, Dropbox.",
  qa: "صنّف الخدمات التالية إلى نموذج الخدمة الصحيح مع التبرير: EC2، Azure VMs، GCE، Heroku، Google App Engine، Azure App Service، Gmail، Salesforce، Dropbox.",
  plan: ["IaaS: EC2, Azure VMs, GCE لأنها VMs خام", "PaaS: Heroku, GAE, Azure App Service لأنها تستقبل الكود فقط", "SaaS: Gmail, Salesforce, Dropbox لأنها تطبيقات جاهزة", "طريقة التمييز: ماذا يسلّم المستخدم؟"],
  answer: `<ul>
<li><b>IaaS: EC2, Azure VMs, GCE (Google Compute Engine).</b> They provide raw virtual machines; the user installs and patches the OS and everything above it.</li>
<li><b>PaaS: Heroku, Google App Engine, Azure App Service.</b> The user uploads application code; the platform provides the runtime, OS and scaling.</li>
<li><b>SaaS: Gmail, Salesforce, Dropbox</b> (also Office 365). These are ready-to-use applications accessed through a browser or app on a subscription.</li>
</ul>
<p>A simple test: if you get a <b>machine</b>, it is IaaS; if you give <b>code</b>, it is PaaS; if you just <b>log in and use</b> it, it is SaaS.</p>`,
  note: "قد يأتي السؤال على شكل «صنّف» أو «اعطِ مثالًا». احفظ ثلاثة أمثلة لكل نموذج كما في شريحة Example Services Mapped."
},

{ id: "l4-07", lec: "4", type: "explain",
  q: "When should an organization choose IaaS, PaaS, or SaaS? Give the criteria for each.",
  qa: "متى تختار المؤسسة IaaS أو PaaS أو SaaS؟ اذكر معايير كل منها.",
  plan: ["When to choose IaaS: ثلاث نقاط", "When to choose PaaS: ثلاث نقاط", "When to use SaaS: ثلاث نقاط", "خلاصة التوصية"],
  answer: `<p><b>Choose IaaS when:</b></p>
<ul><li>You <b>need OS-level control or custom networking</b>.</li>
<li>You are <b>migrating legacy applications without major refactor</b>.</li>
<li>You are <b>running specialized workloads (HPC, custom middleware)</b>.</li></ul>
<p><b>Choose PaaS when:</b></p>
<ul><li>You <b>want rapid development and simplified operations</b>.</li>
<li><b>Teams prefer to focus on code over infra maintenance</b>.</li>
<li>You build <b>microservices with managed backing services</b>.</li></ul>
<p><b>Use SaaS when:</b></p>
<ul><li>You need <b>standard business functions where custom dev is not required</b>.</li>
<li>You want <b>fast onboarding and minimal IT overhead</b>.</li>
<li>You need <b>collaboration, communication, and office apps</b>.</li></ul>
<p>In short: <b>SaaS for standard functions, PaaS for rapid app development, IaaS for full control or complex migrations.</b></p>`,
  note: "الجملة الأخيرة هي توصية المحاضِرة الحرفية من شريحة Decision Flow. اختم بها أي سؤال عن الاختيار."
},

{ id: "l4-08", lec: "4", type: "compare",
  q: "Discuss the cost and vendor lock-in considerations of IaaS, PaaS and SaaS.",
  qa: "ناقش اعتبارات التكلفة والارتباط بالمزوّد (Vendor lock-in) في IaaS و PaaS و SaaS.",
  plan: ["تعريف vendor lock-in", "IaaS: predictable costs + moderate migration", "PaaS: faster delivery + higher dependency", "SaaS: subscription + limited portability", "التخفيف: exit strategy"],
  answer: `<p><b>Vendor lock-in</b> means dependence on one provider's proprietary services, which makes switching costly or difficult.</p>
<table>
<tr><th>Model</th><th>Cost</th><th>Lock-in</th></tr>
<tr><td><b>IaaS</b></td><td><b>Predictable resource costs</b> (pay per VM/storage)</td><td><b>Migration effort moderate</b>: VMs and OS images are fairly portable</td></tr>
<tr><td><b>PaaS</b></td><td><b>Faster delivery</b> lowers development cost</td><td><b>Higher platform dependency</b>: the app uses the platform's specific runtime and services</td></tr>
<tr><td><b>SaaS</b></td><td><b>Subscription economy</b> (per user per month)</td><td><b>Limited portability</b>: data and workflows live in the vendor's app</td></tr>
</table>
<p>The higher you go up the stack, the more convenience you gain and the stronger the lock-in. Mitigate by always evaluating <b>integration/APIs and an exit strategy</b>, such as data export.</p>`,
  note: "Lock-in يظهر في المحاضرات الثلاث. القاعدة: كلما صعدت في الهرم زاد الـ lock-in."
},

{ id: "l4-09", lec: "4", type: "explain",
  q: "Describe a practical decision flow for selecting a cloud service model.",
  qa: "صف مسار قرار عملي لاختيار نموذج الخدمة السحابية.",
  plan: ["Assess: control, velocity, compliance, skills", "Recommend: SaaS/PaaS/IaaS", "Always evaluate integration/APIs and exit strategy", "مثال قصير"],
  answer: `<ol>
<li><b>Assess:</b> required <b>control</b> (do we need the OS?), <b>development velocity</b> (how fast must we ship?), <b>compliance constraints</b> (regulated data?), and <b>team skills</b> (can we manage servers?).</li>
<li><b>Recommend:</b>
<ul><li><b>SaaS for standard functions</b> (email, CRM).</li>
<li><b>PaaS for rapid app development.</b></li>
<li><b>IaaS for full control or complex migrations.</b></li></ul></li>
<li><b>Always evaluate integration/APIs and exit strategy:</b> make sure the service integrates with existing systems and that data can be moved out if you leave the provider (reduces lock-in).</li>
</ol>
<p>Example: a small team with no ops staff building a new API should choose PaaS; a company with a legacy ERP needing a specific OS should choose IaaS.</p>`,
  note: "عبارة exit strategy تنساها الأغلبية، وهي جزء أساسي من الشريحة."
},

{ id: "l4-10", lec: "4", type: "scenario",
  q: "A company wants to move its existing on-premises web application to the cloud. Describe the three migration options and the trade-offs of each.",
  qa: "شركة تريد نقل تطبيق ويب موجود على خوادمها إلى السحابة. صف خيارات الترحيل الثلاثة ومقايضات كل منها.",
  plan: ["Option A: Lift-and-shift to IaaS", "Option B: Replatform to PaaS", "Option C: Adopt SaaS", "ربطها بـ Rehost/Refactor/Replace من المحاضرة 3", "توصية حسب الحالة"],
  answer: `<ol>
<li><b>Option A: Lift-and-shift to IaaS</b> (Rehost): <b>fast, low code change</b>. The app runs on VMs as before, but the company still manages OS patching and scaling.</li>
<li><b>Option B: Replatform to PaaS</b> (Refactor): <b>moderate change, lower ops</b>. Some code and config changes (e.g. managed DB) are needed, but the provider runs the OS and runtime and auto-scales.</li>
<li><b>Option C: Adopt a SaaS alternative</b> (Replace): <b>replace if feature match</b>. Retire the custom app and subscribe to a ready product. Lowest ops effort, but only if the SaaS covers the required features; also limited portability.</li>
</ol>
<p>Choice depends on urgency, budget, team skills and how standard the application is. A common path is A first for speed, then B later for optimization.</p>`,
  note: "هذا ربط مباشر بين المحاضرتين 3 و4. اذكر الاسمين معًا (Lift-and-shift = Rehost...) لتُظهر الفهم الشامل."
},

{ id: "l4-11", lec: "4", type: "explain",
  q: "What are the main security considerations for each service model (IaaS, PaaS, SaaS)?",
  qa: "ما الاعتبارات الأمنية الرئيسية لكل نموذج خدمة؟",
  plan: ["مبدأ المسؤولية المشتركة", "IaaS: secure OS, patching, network controls", "PaaS: secure code, platform settings, identity integration", "SaaS: data governance, user provisioning, vendor SLAs"],
  answer: `<p>Under the <b>shared responsibility model</b>, the customer secures whatever layers it manages, so the security focus changes per model:</p>
<ul>
<li><b>IaaS: secure OS, patching, network controls</b>. Harden the OS, apply security patches, and configure security groups, subnets and firewalls.</li>
<li><b>PaaS: secure application code, platform settings, identity integration</b>. Write secure code, configure the platform correctly, and connect it to the organization's IAM.</li>
<li><b>SaaS: data governance, user provisioning, vendor SLAs</b>. Control who can access which data, add and remove users promptly, and rely on contractual SLAs for the vendor's security and availability.</li>
</ul>
<p>Most incidents come from customer-side misconfiguration, whatever the model.</p>`,
  note: "اربط بشريحة Where security lives في المحاضرة 1+2: misconfigurations are usually customer-side."
},

{ id: "l4-12", lec: "4", type: "compare",
  q: "How do monitoring and operations differ between IaaS, PaaS and SaaS?",
  qa: "كيف تختلف المراقبة والعمليات بين IaaS و PaaS و SaaS؟",
  plan: ["IaaS: full-stack monitoring", "PaaS: platform + app metrics, less infra noise", "SaaS: usage analytics + integration health", "السبب: ما تديره هو ما تراقبه"],
  answer: `<ul>
<li><b>IaaS: full-stack monitoring (OS, network, apps)</b>. The customer must watch CPU, memory, disk, OS logs, network traffic and the application, because it manages all of them.</li>
<li><b>PaaS: platform metrics + app metrics; less infra noise</b>. Focus on request rates, errors and response times plus platform health; no OS-level monitoring is needed.</li>
<li><b>SaaS: focus on usage analytics and integration health</b>. Track how users use the service (licences, adoption) and whether integrations and APIs with other systems are working.</li>
</ul>
<p>Rule: <b>you monitor what you manage</b>. The operational burden decreases from IaaS to SaaS.</p>`,
  note: "سؤال مقارنة قصير، فاعرضه في نقاط متقابلة أو جدول صغير."
},

{ id: "l4-13", lec: "4", type: "scenario",
  q: "For each scenario, recommend a deployment model and/or service model and justify: (1) a regulated healthcare app, (2) a marketing website with traffic spikes, (3) company-wide email.",
  qa: "لكل سيناريو اقترح نموذج نشر و/أو نموذج خدمة مع التبرير: (1) تطبيق صحي خاضع للوائح، (2) موقع تسويقي بذروات زيارات، (3) بريد إلكتروني للشركة كلها.",
  plan: ["Scenario 1: Private أو Hybrid + strong IAM (بيانات حساسة، امتثال)", "Scenario 2: Public IaaS/PaaS + CDN (elasticity)", "Scenario 3: SaaS (وظيفة قياسية)", "تبرير لكل حالة"],
  answer: `<ol>
<li><b>Regulated healthcare app → likely Private or Hybrid + strong IAM.</b> Patient data is sensitive and subject to regulations and data residency, so it stays in a private environment (or the private part of a hybrid). Strong IAM (least privilege, MFA, audit logs) protects access; non-sensitive parts can scale in public.</li>
<li><b>Marketing website with spikes → Public IaaS/PaaS + CDN.</b> Traffic is unpredictable (campaigns), so public cloud elasticity and pay-as-you-go fit, and a CDN caches content near users for performance. The data is not sensitive.</li>
<li><b>Company-wide email → SaaS</b> (e.g. Gmail / Office 365). Email is a standard business function where custom development is not required, with fast onboarding and minimal IT overhead.</li>
</ol>`,
  note: "هذه السيناريوهات من الشريحة الأخيرة حرفيًا. لاحظ أن الحل يجمع نموذج نشر ونموذج خدمة معًا."
},

{ id: "l4-14", lec: "4", type: "scenario",
  q: "A small startup team of four developers with no operations staff wants to launch a mobile app backend within one month. Which service model do you recommend? Justify and mention risks.",
  qa: "فريق ناشئ من أربعة مطورين بلا فريق تشغيل يريد إطلاق خلفية لتطبيق جوال خلال شهر. أي نموذج خدمة توصي به؟ برّر واذكر المخاطر.",
  plan: ["تطبيق معايير Decision Flow", "الاختيار: PaaS على public cloud", "التبرير: speed to market، focus on code، managed DB، auto-scaling، CI/CD", "المخاطر: platform dependency + exit strategy", "لماذا ليس IaaS أو SaaS"],
  answer: `<p><b>Assessment:</b> high development velocity is needed, team skills are focused on code (no ops), compliance needs are low, and little control is needed.</p>
<p><b>Recommendation: PaaS on the public cloud</b> (e.g. Heroku, Google App Engine, Azure App Service).</p>
<ul>
<li>Matches the use cases <b>rapid development and deployment for web/mobile backends</b> and <b>startups prioritizing speed to market</b>.</li>
<li><b>Managed runtimes</b>, <b>integrated CI/CD</b>, <b>managed databases and caching</b> and <b>auto-scaling based on app metrics</b> remove the need for ops staff.</li>
<li>Pay-as-you-go keeps costs low (OPEX).</li>
</ul>
<p><b>Risks:</b> <b>higher platform dependency (lock-in)</b>; mitigate with an exit strategy and standard APIs. The team is still responsible for <b>secure application code, configuration and data</b>.</p>
<p><b>Why not IaaS:</b> too much OS and patching work. <b>Why not SaaS:</b> they are building a custom product, not using a standard function.</p>`,
  note: "سيناريو جديد على نمط المحاضرة. تبرير الرفض للبديلين يرفع الدرجة."
},

{ id: "l4-15", lec: "4", type: "scenario",
  q: "A research lab needs to run a large simulation for two weeks using a specific Linux kernel and custom middleware, then shut everything down. Which service model fits? Explain the customer's responsibilities.",
  qa: "مختبر أبحاث يحتاج لتشغيل محاكاة ضخمة لأسبوعين بنواة Linux محددة وبرمجيات وسيطة خاصة، ثم يوقف كل شيء. أي نموذج خدمة يناسب؟ اشرح مسؤوليات العميل.",
  plan: ["الاختيار: IaaS (public)", "المطابقة: short-term compute (batch/HPC) + custom OS/middleware", "Capabilities المفيدة: VMs, images, auto scaling, snapshots", "مسؤوليات العميل", "تنبيه التكلفة: إيقاف الموارد (idle costs)"],
  answer: `<p><b>Choice: IaaS on a public cloud</b> (e.g. EC2 or Google Compute Engine).</p>
<ul>
<li>Matches IaaS use cases: <b>custom OS or middleware requirements</b> and <b>short-term compute needs (batch jobs, HPC)</b>, plus <b>need for OS-level control</b>.</li>
<li>Uses IaaS capabilities: <b>VMs and templates</b>, <b>images</b> with the custom kernel, <b>auto scaling groups</b> for many nodes, <b>snapshots</b> to save results, and <b>block/object storage</b>.</li>
<li>Pay only for two weeks (elasticity and measured service), with no hardware purchase.</li>
</ul>
<p><b>Customer responsibilities:</b> <b>OS maintenance, middleware, app deployment, security patching</b>, network controls (security groups) and full-stack monitoring. The provider handles physical hardware and the hypervisor.</p>
<p><b>Cost note:</b> delete VMs and storage afterwards to avoid <b>idle / long-lived resource costs</b>.</p>`,
  note: "الكلمات «نواة محددة + middleware خاص + مؤقت» تقود مباشرة إلى IaaS."
},

{ id: "l4-16", lec: "4", type: "compare",
  q: "Compare IaaS, PaaS and SaaS across control, responsibility, speed, flexibility, lock-in and typical users.",
  qa: "قارن بين IaaS و PaaS و SaaS من حيث التحكم، المسؤولية، السرعة، المرونة، الارتباط بالمزوّد، والمستخدم المعتاد.",
  plan: ["جدول من ستة صفوف", "خلاصة: trade-off بين control و convenience"],
  answer: `<table>
<tr><th>Criterion</th><th>IaaS</th><th>PaaS</th><th>SaaS</th></tr>
<tr><td>What you get</td><td>VMs, storage, network</td><td>Managed runtime/stack</td><td>Full application</td></tr>
<tr><td>Control</td><td>Highest (OS-level)</td><td>Medium (code + config)</td><td>Lowest (usage + settings)</td></tr>
<tr><td>Customer manages</td><td>OS, middleware, runtime, apps, data</td><td>Application code, configuration, data</td><td>Usage, configuration, data policies</td></tr>
<tr><td>Speed to deliver</td><td>Slower (setup required)</td><td>Fast</td><td>Immediate (fast onboarding)</td></tr>
<tr><td>Vendor lock-in</td><td>Moderate</td><td>Higher platform dependency</td><td>Limited portability</td></tr>
<tr><td>Typical user</td><td>Sysadmins / IT ops</td><td>Developers</td><td>End users / business</td></tr>
<tr><td>Examples</td><td>EC2, Azure VMs, GCE</td><td>Heroku, App Engine, Azure App Service</td><td>Gmail, Salesforce, Office 365</td></tr>
</table>
<p>The core trade-off is <b>control vs convenience</b>: moving up from IaaS to SaaS reduces management effort but also reduces control and portability.</p>`,
  note: "جدول شامل يصلح لأي سؤال «قارن». إن ضاق الوقت فاكتب الصفوف الأربعة الأولى على الأقل."
}

);
