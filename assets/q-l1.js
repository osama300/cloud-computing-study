/* أسئلة مقالية — المحاضرة 1+2 */
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
{
  id: "l1-01", lec: "1", type: "define",
  q: "Define cloud computing. Explain the 'utility model' analogy and state the main benefits of cloud computing for businesses.",
  qa: "عرّف الحوسبة السحابية، واشرح تشبيه «نموذج المرافق»، واذكر أهم فوائدها للشركات.",
  plan: [
    "التعريف العملي: On-demand network access إلى shared configurable resources (servers, storage, apps)",
    "تُجهَّز وتُحرَّر بسرعة (provisioned and released rapidly)",
    "التشبيه: utility/energy model، أي تدفع مقابل ما تستهلكه (pay-for-use) مثل الكهرباء",
    "الوصول للبيانات والتطبيقات عبر الإنترنت بدل الخوادم المحلية: flexibility, scalability, efficiency",
    "الفوائد: reduced costs, enhanced collaboration, innovation",
    "خاتمة: المستقبل، أي أنها تغيّر طريقة العمل والتعامل مع التقنية"
  ],
  answer: `<p><b>Cloud computing</b> is <b>on-demand network access</b> to a <b>shared pool of configurable computing resources</b> (servers, storage, applications) that can be <b>provisioned and released rapidly</b> with minimal management effort. In practice, it means accessing data and applications <b>over the internet instead of local servers</b>.</p>
<p><b>Utility analogy:</b> cloud works like electricity or water. You do not build a power plant; you plug in and <b>pay only for what you use (pay-for-use)</b>. In the same way, an organization does not buy and maintain its own data center; it consumes computing as a metered service.</p>
<p><b>Benefits for businesses:</b></p>
<ul>
<li><b>Flexibility</b>: resources are available anytime, from anywhere.</li>
<li><b>Scalability</b>: capacity grows or shrinks with demand.</li>
<li><b>Efficiency and reduced costs</b>: no large upfront hardware investment; pay per use.</li>
<li><b>Enhanced collaboration</b>: teams share the same data and apps online.</li>
<li><b>Innovation</b>: new services can be tried quickly.</li>
</ul>
<p>Overall, cloud computing has the potential to <b>transform how we work and interact with technology</b>.</p>`,
  note: "سؤال افتتاحي شبه مؤكد. المصحّح يبحث عن الكلمات: on-demand, shared, configurable, provisioned and released rapidly, pay-for-use. لا تنسَ التشبيه بالكهرباء، فهو مذكور حرفيًا في الشريحة."
},
{
  id: "l1-02", lec: "1", type: "list",
  q: "List and explain the five essential characteristics of cloud computing.",
  qa: "عدّد واشرح الخصائص الخمس الأساسية للحوسبة السحابية.",
  plan: [
    "مقدمة: هذه الخصائص تميّز السحابة عن البنية التقليدية (من «self-service» إلى «measured usage»)",
    "1. On-demand self-service: المستخدم يجهّز الموارد بنفسه دون تدخّل بشري من المزوّد",
    "2. Broad network access: الموارد متاحة عبر الشبكة من أي جهاز",
    "3. Resource pooling: موارد مشتركة بين عدة مستخدمين (multi-tenant)",
    "4. Rapid elasticity: التوسّع والانكماش بسرعة حسب الطلب",
    "5. Measured service: الاستهلاك يُقاس ويُفوتر (metering/billing)",
    "مثال لكل خاصية إن أمكن"
  ],
  answer: `<p>The cloud is defined by <b>five essential characteristics</b>, which go "from self-service to measured usage":</p>
<ol>
<li><b>On-demand self-service</b>: users <b>provision resources independently</b> (e.g., launch a VM from a web console) without contacting the provider.</li>
<li><b>Broad network access</b>: resources are <b>available over the network</b> through standard mechanisms, from laptops, phones and browsers.</li>
<li><b>Resource pooling</b>: the provider's resources are <b>shared among multiple users</b> (multi-tenant) and assigned dynamically; users do not know the exact physical location.</li>
<li><b>Rapid elasticity</b>: resources <b>scale up or down quickly</b>, often automatically, to match demand (e.g., more servers during a sale).</li>
<li><b>Measured service</b>: resource usage is <b>tracked and billed</b> (metering/billing), giving transparency and pay-per-use pricing.</li>
</ol>
<p>Together these characteristics distinguish cloud from <b>traditional infrastructure</b>, which lacks both flexibility and cost-effectiveness.</p>`,
  note: "مكرّر في المحاضرتين 1+2 و3، لذلك احتماله مرتفع جدًا. احفظ العدد (5) والترتيب. خطأ شائع: كتابة «scalability» بدل «rapid elasticity»، أو نسيان «measured service»."
},
{
  id: "l1-03", lec: "1", type: "explain",
  q: "Using the 'Cloud Computing Characteristics' diagram, compare traditional infrastructure, on-demand resources, scalable resources and measured service in terms of flexibility and cost-effectiveness.",
  qa: "باستخدام مخطط خصائص السحابة، قارن بين البنية التقليدية والموارد عند الطلب والموارد القابلة للتوسع والخدمة المقاسة من حيث المرونة وفعالية التكلفة.",
  plan: [
    "المخطط مصفوفة بمحورين: Flexibility و Cost-effectiveness",
    "Traditional infrastructure: لا مرونة ولا فعالية تكلفة",
    "On-demand resources: مرونة، لكنها قد لا تكون فعالة التكلفة",
    "Measured service: فعالية تكلفة مع مرونة محدودة",
    "Scalable: يجمع الاثنين، أي فعالية تكلفة عبر المرونة (الأفضل)",
    "خاتمة: الهدف هو الجمع بين الخصائص"
  ],
  answer: `<p>The diagram places four approaches on two dimensions: <b>flexibility</b> and <b>cost-effectiveness</b>.</p>
<table>
<tr><th>Approach</th><th>Flexibility</th><th>Cost-effectiveness</th></tr>
<tr><td><b>Traditional infrastructure</b></td><td>Low</td><td>Low</td></tr>
<tr><td><b>On-demand resources</b></td><td>High</td><td>May be low</td></tr>
<tr><td><b>Measured service</b></td><td>Limited</td><td>High</td></tr>
<tr><td><b>Scalable resources</b></td><td>High</td><td>High</td></tr>
</table>
<ul>
<li><b>Traditional infrastructure</b> lacks both flexibility and cost-effectiveness: hardware is bought upfront and sits idle.</li>
<li><b>On-demand resources</b> offer flexibility, but if left running they <b>may not be cost-effective</b>.</li>
<li><b>Measured service</b> ensures cost-effectiveness because you pay for exactly what you use, but with <b>limited flexibility</b> on its own.</li>
<li><b>Scalable resources</b> enhance cost-effectiveness <b>through flexibility</b>: capacity follows demand.</li>
</ul>
<p>The real value of cloud comes from <b>combining</b> these characteristics: on-demand + measured + scalable.</p>`,
  note: "سؤال تحليلي على مخطط الشريحة 4. ارسم جدولًا أو مربعًا 2×2، فهذا يختصر الوقت ويُظهر الفهم."
},
{
  id: "l1-04", lec: "1", type: "compare",
  q: "Describe the four cloud deployment models (Public, Private, Hybrid, Community). What criteria should an organization use to choose between them?",
  qa: "صِف نماذج النشر الأربعة، وما المعايير التي تختار المؤسسة على أساسها؟",
  plan: [
    "Public: بنية مشتركة يملكها المزوّد؛ رخيصة وقابلة للتوسع لكن فيها مخاوف أمنية",
    "Private: بنية مخصصة لمؤسسة واحدة؛ أمان وتحكم أعلى لكنها أغلى",
    "Hybrid: مزيج منسّق (orchestrated mix)؛ توازن بين التكلفة والأمان لكنه معقّد",
    "Community: مشتركة بين مؤسسات متشابهة؛ توافر محدود",
    "معايير الاختيار: control, compliance, latency, cost"
  ],
  answer: `<p>A deployment model describes <b>who owns the infrastructure and who shares it</b>.</p>
<table>
<tr><th>Model</th><th>Description</th><th>Strength</th><th>Weakness</th></tr>
<tr><td><b>Public</b></td><td>Provider-owned <b>shared infrastructure</b></td><td>Cost-effective, scalable</td><td>Security concerns</td></tr>
<tr><td><b>Private</b></td><td><b>Dedicated infrastructure</b> for one organization</td><td>Enhanced security and control</td><td>More expensive</td></tr>
<tr><td><b>Hybrid</b></td><td><b>Orchestrated mix</b> of public and private</td><td>Balances cost and security with flexibility</td><td>Complex to manage</td></tr>
<tr><td><b>Community</b></td><td><b>Shared by similar organizations</b></td><td>Shared resources for similar needs</td><td>Limited availability</td></tr>
</table>
<p><b>Choosing a model</b> depends on four factors:</p>
<ol>
<li><b>Control</b>: how much control over hardware and data is needed.</li>
<li><b>Compliance</b>: regulations (e.g., medical or financial data) may require private or hybrid.</li>
<li><b>Latency</b>: where users and data are located.</li>
<li><b>Cost</b>: budget and preference for upfront vs pay-as-you-go spending.</li>
</ol>
<p>Example: a startup often picks public cloud for cost and scale, while a bank may prefer private or hybrid for control and compliance.</p>`,
  note: "المعايير الأربعة (control, compliance, latency, cost) هي مفتاح أي سؤال «اختر نموذجًا». المحاضرة 3 تتوسع في هذا الموضوع، فاربط بين الاثنتين."
},
{
  id: "l1-05", lec: "1", type: "explain",
  q: "Explain the three cloud service models (IaaS, PaaS, SaaS). How does responsibility shift between customer and provider as you move up the stack?",
  qa: "اشرح نماذج الخدمة الثلاثة، وكيف تنتقل المسؤولية بين العميل والمزوّد كلما صعدنا في الهرم؟",
  plan: [
    "IaaS (قاعدة الهرم): VMs, storage, network، أي موارد حوسبة أساسية",
    "PaaS (الوسط): managed runtime/stack، أي أدوات لتطوير التطبيقات",
    "SaaS (القمة): full application service، أي تطبيق جاهز للاستخدام",
    "المسؤولية تنتقل من العميل إلى المزوّد كلما صعدنا",
    "أمثلة: EC2 / Heroku / Gmail",
    "ربط بالأمان: who secures what"
  ],
  answer: `<p>Cloud services are delivered in three layers, often drawn as a pyramid:</p>
<ol>
<li><b>IaaS (Infrastructure as a Service)</b>, at the base: provides <b>basic computing resources</b>, namely <b>VMs, storage and network</b>. The customer installs and manages the OS and everything above it. Example: AWS EC2.</li>
<li><b>PaaS (Platform as a Service)</b>, in the middle: provides a <b>managed runtime/stack</b>, i.e. <b>tools for application development</b>. The customer only deploys code and data. Example: Heroku, Google App Engine.</li>
<li><b>SaaS (Software as a Service)</b>, at the top: a <b>full application service</b>, i.e. <b>ready-to-use software</b>. The customer only uses and configures it. Example: Gmail, Office 365.</li>
</ol>
<p><b>Responsibility shift:</b> <b>responsibility shifts from customer to provider as you move up</b>. In IaaS the customer secures the OS, apps, data and configuration; in PaaS the provider also handles the OS and runtime; in SaaS the provider manages almost the entire stack, while the customer remains responsible for <b>its data, users and access settings</b>.</p>`,
  note: "العبارة الأهم حرفيًا: «Responsibility shifts from customer to provider as you move up». المحاضرة 4 تفصّل هذا السؤال، فراجع جدول You manage / Provider manages."
},
{
  id: "l1-06", lec: "1", type: "explain",
  q: "\"Where does security live in the cloud?\" Explain the shared responsibility between provider and customer, and why misconfigurations are usually the customer's fault.",
  qa: "«أين يعيش الأمان في السحابة؟» اشرح المسؤولية المشتركة بين المزوّد والعميل، ولماذا تكون أخطاء الإعدادات غالبًا من جهة العميل.",
  plan: [
    "مفهوم Shared responsibility model",
    "المزوّد: physical facilities, hypervisor, global infrastructure",
    "العميل: OS, apps, data, config, IAM",
    "المسؤولية تختلف حسب نموذج الخدمة (IaaS > PaaS > SaaS)",
    "Misconfigurations usually customer-side: أمثلة (public bucket, broad IAM)",
    "خاتمة: السحابة آمنة بقدر إعداداتك"
  ],
  answer: `<p>Cloud security follows a <b>shared responsibility model</b>: the provider and the customer each secure a different part of the stack.</p>
<ul>
<li><b>Provider responsibilities</b>: security <b>of</b> the cloud, namely the <b>physical facilities</b> (data centers, guards, power), the <b>hypervisor</b>, and the <b>global infrastructure</b> (hardware, network backbone).</li>
<li><b>Customer responsibilities</b>: security <b>in</b> the cloud, namely the <b>OS, applications, data, configuration and IAM</b> (who can access what).</li>
</ul>
<p>The split <b>varies by service model</b>: in IaaS the customer manages the most (OS, patches, network rules); in PaaS less; in SaaS mainly data and user access.</p>
<p><b>Misconfigurations are usually customer-side</b> because the customer controls the settings: making a storage bucket public, writing overly broad IAM policies, opening management ports, or forgetting encryption. The provider's infrastructure may be secure, but a wrong setting by the customer can still expose data.</p>
<p>Conclusion: the cloud is only as secure as the customer's configuration, so governance and IaC checks are essential.</p>`,
  note: "موضوع الأمان يتكرر في المحاضرة 4 أيضًا (Who is responsible?). فرّق بين security OF the cloud (مسؤولية المزوّد) و security IN the cloud (مسؤولية العميل)."
},
{
  id: "l1-07", lec: "1", type: "explain",
  q: "Why do organizations adopt the cloud? Discuss the benefits and the hidden costs they must watch for.",
  qa: "لماذا تتبنّى المؤسسات السحابة؟ ناقش الفوائد والتكاليف الخفية التي يجب الانتباه لها.",
  plan: [
    "الدوافع الأربعة: Agility, cost model, resilience, speed",
    "الفوائد: rapid provisioning, OPEX model, global scale, managed services",
    "التكاليف الخفية: egress (نقل البيانات للخارج)",
    "Long-lived test resources (موارد اختبار منسيّة تعمل)",
    "خاتمة: الحاجة إلى مراقبة التكلفة (tagging, governance)"
  ],
  answer: `<p>Organizations adopt cloud for <b>agility, a better cost model, resilience and speed</b>.</p>
<p><b>Benefits:</b></p>
<ul>
<li><b>Rapid provisioning</b>: servers are ready in minutes instead of weeks of procurement.</li>
<li><b>OPEX model</b>: pay monthly operating costs instead of large upfront capital spending.</li>
<li><b>Global scale</b>: deploy close to users in many regions.</li>
<li><b>Managed services</b>: the provider runs databases, backups and so on, which reduces the operations burden.</li>
</ul>
<p><b>Hidden costs to watch:</b></p>
<ul>
<li><b>Egress charges</b>: fees for moving data <b>out</b> of the cloud.</li>
<li><b>Long-lived test resources</b> and <b>idle</b> resources: forgotten VMs or environments that keep billing.</li>
</ul>
<p>Therefore cloud saves money only with good cost governance, such as tagging resources and shutting down unused ones.</p>`,
  note: "كلمة egress مهمة جدًا وتتكرر في المحاضرات 1+2 و3. اشرحها: رسوم إخراج البيانات من السحابة."
},
{
  id: "l1-08", lec: "1", type: "list",
  q: "Identify the main risks an organization should manage early when moving to the cloud, and explain how each can be mitigated.",
  qa: "حدّد المخاطر الرئيسية التي يجب إدارتها مبكرًا عند الانتقال للسحابة، وكيف نخفّف كل منها.",
  plan: [
    "4 مخاطر: Cost, Security, Lock-in, Skills",
    "Cost surprises: egress/idle",
    "Misconfigs (أمان)",
    "Vendor lock-in",
    "Lack of cloud skills",
    "التخفيف: governance, tagging, IaC, training، واربط كل حل بمخاطرة"
  ],
  answer: `<p>The early risks fall into four groups: <b>cost, security, lock-in and skills</b>.</p>
<ol>
<li><b>Cost surprises</b>, from <b>egress</b> charges and <b>idle</b> resources. Mitigation: <b>tagging</b> every resource with owner/project plus budgets and alerts, so waste is visible.</li>
<li><b>Misconfigurations</b> (a security risk), such as public buckets or broad permissions. Mitigation: <b>Infrastructure as Code (IaC)</b> with automated checks, so configurations are reviewed and repeatable.</li>
<li><b>Vendor lock-in</b>: dependence on one provider's proprietary services makes leaving hard. Mitigation: <b>governance</b> policies, portable designs and an exit strategy.</li>
<li><b>Lack of cloud skills</b>: teams unfamiliar with cloud make mistakes. Mitigation: <b>training</b> and certification.</li>
</ol>
<p>In short: <b>mitigate with governance, tagging, IaC and training</b>.</p>`,
  note: "اربط كل حل بمخاطرة محددة؛ هذا ما يميّز الإجابة الكاملة عن مجرد سرد الكلمات."
},
{
  id: "l1-09", lec: "1", type: "compare",
  q: "Differentiate between CAPEX and OPEX in the context of cloud computing, and explain egress and idle costs.",
  qa: "فرّق بين CAPEX و OPEX في سياق الحوسبة السحابية، واشرح تكاليف egress و idle.",
  plan: [
    "CAPEX: إنفاق رأسمالي مقدّم (شراء خوادم ومركز بيانات)",
    "OPEX: إنفاق تشغيلي مستمر (pay-as-you-go)",
    "السحابة تحوّل الإنفاق من CAPEX إلى OPEX",
    "Egress: رسوم نقل البيانات خارج السحابة",
    "Idle: موارد تعمل دون استخدام وتستمر في الفوترة",
    "خاتمة: الفوائد (scalability, flexibility, cost efficiency, innovation) مقابل التكاليف"
  ],
  answer: `<table>
<tr><th></th><th>CAPEX (Capital Expenditure)</th><th>OPEX (Operational Expenditure)</th></tr>
<tr><td><b>Meaning</b></td><td>Large <b>upfront</b> investment in assets</td><td><b>Ongoing</b> pay-as-you-go spending</td></tr>
<tr><td><b>Example</b></td><td>Buying servers and building a data center</td><td>Monthly bill for cloud VMs and storage</td></tr>
<tr><td><b>Risk</b></td><td>Over- or under-buying capacity</td><td>Bills can grow if not monitored</td></tr>
</table>
<p>Cloud computing shifts spending from <b>CAPEX to OPEX</b>, which lowers the barrier to start and matches cost to usage.</p>
<p><b>Egress costs</b> are charges for <b>transferring data out</b> of the provider's network (to the internet or another cloud); they can be surprisingly large.</p>
<p><b>Idle costs</b> come from resources that are <b>running but not used</b> (forgotten test servers, oversized instances); they keep billing.</p>
<p>So cloud offers <b>scalability, flexibility, cost efficiency and innovation</b>, but the costs (CAPEX/OPEX, egress, idle) must be actively managed.</p>`,
  note: "CAPEX vs OPEX يظهر أيضًا في المحاضرة 3 ضمن معايير اختيار النموذج. استخدم جدولًا للمقارنة."
},
{
  id: "l1-10", lec: "1", type: "compare",
  q: "Compare virtual machines and containers. Include their architecture, performance, the role of Kubernetes, and the security trade-off.",
  qa: "قارن بين الآلات الافتراضية والحاويات من حيث المعمارية والأداء ودور Kubernetes والمقايضة الأمنية.",
  plan: [
    "VM stack: Infrastructure ← Hypervisor ← Guest OS لكل VM ← Bins/Lib ← App",
    "Container stack: Infrastructure ← OS ← Container Engine ← Bins/Lib ← App",
    "VMs: full OS per instance؛ Containers: share kernel, faster start, higher density",
    "Kubernetes orchestrates containers at scale",
    "الأمان: kernel sharing (أضعف) vs stronger isolation (VMs)"
  ],
  answer: `<p>Both are ways to run multiple workloads on shared hardware, but they virtualize at different levels.</p>
<table>
<tr><th></th><th>Virtual Machines</th><th>Containers</th></tr>
<tr><td><b>Stack</b></td><td>Infrastructure → <b>Hypervisor</b> → <b>Guest OS</b> (one per VM) → Bins/Libs → App</td><td>Infrastructure → Host <b>OS</b> → <b>Container Engine</b> → Bins/Libs → App</td></tr>
<tr><td><b>OS</b></td><td><b>Full OS per instance</b></td><td><b>Share the host kernel</b></td></tr>
<tr><td><b>Startup</b></td><td>Minutes</td><td><b>Faster start</b> (seconds)</td></tr>
<tr><td><b>Density</b></td><td>Fewer per host</td><td><b>Higher density</b></td></tr>
<tr><td><b>Isolation</b></td><td><b>Stronger isolation</b></td><td>Weaker, due to <b>kernel sharing</b></td></tr>
</table>
<p><b>Kubernetes</b> <b>orchestrates containers at scale</b>: it schedules, scales, restarts and networks containers across many machines.</p>
<p><b>Security trade-off:</b> containers are lighter and faster, but because they share one kernel, a kernel vulnerability can affect all of them; VMs give stronger isolation at the cost of more overhead. Sensitive workloads may therefore run containers inside VMs.</p>`,
  note: "ارسم المكدّسين (الطبقات) جنبًا إلى جنب؛ الفرق الجوهري Guest OS لكل VM مقابل Container Engine فوق OS واحد."
},
{
  id: "l1-11", lec: "1", type: "explain",
  q: "Explain how virtual networks are built in the cloud (VPCs, subnets, routing, IGW/NAT, Security Groups, NACLs). Why is segmentation important?",
  qa: "اشرح بناء الشبكات الافتراضية في السحابة، ولماذا التقسيم (segmentation) مهم؟",
  plan: [
    "VPC: شبكة خاصة معزولة داخل السحابة",
    "Subnets: public و private",
    "Routing tables: توجيه الحركة",
    "IGW: بوابة للإنترنت؛ NAT: خروج الخوادم الخاصة للإنترنت دون أن تكون مكشوفة",
    "Security Groups (stateful) vs NACLs (stateless)",
    "Segmentation to limit blast radius"
  ],
  answer: `<p>In the cloud, the customer builds a private, isolated network called a <b>VPC (Virtual Private Cloud)</b>, made of:</p>
<ul>
<li><b>Subnets</b>: <b>public</b> subnets (e.g., web servers, reachable from the internet) and <b>private</b> subnets (e.g., databases, not directly reachable).</li>
<li><b>Routing tables</b>: rules that decide where traffic goes.</li>
<li><b>IGW (Internet Gateway)</b>: connects public subnets to the internet. <b>NAT</b>: lets private resources reach the internet (e.g., for updates) without exposing them to inbound traffic.</li>
<li><b>Security Groups</b>: instance-level firewalls that are <b>stateful</b>; if inbound traffic is allowed, the reply is automatically allowed.</li>
<li><b>NACLs (Network ACLs)</b>: subnet-level rules that are <b>stateless</b>; inbound and outbound must each be allowed explicitly.</li>
</ul>
<p><b>Segmentation</b> divides the network into separate zones so that if one part is compromised, the attacker cannot easily move to others. It is used <b>to limit the blast radius</b> of an attack or failure.</p>`,
  note: "أكثر نقطة يُسأل عنها: stateful vs stateless. واحفظ مصطلح blast radius حرفيًا."
},
{
  id: "l1-12", lec: "1", type: "explain",
  q: "Explain IAM fundamentals: principals, roles, policies and the principle of least privilege. Describe the access flow with its security enhancements.",
  qa: "اشرح أساسيات IAM: الكيانات والأدوار والسياسات ومبدأ أقل صلاحية، وصِف تدفق الوصول مع التحسينات الأمنية.",
  plan: [
    "IAM = Identity and Access Management: من يصل إلى ماذا",
    "العناصر: users, groups, roles, policies (principals = user أو service principal)",
    "Least privilege: أقل صلاحية تكفي لأداء العمل",
    "Prefer roles & short-lived credentials؛ MFA للحسابات ذات الصلاحيات",
    "التدفق: User/Service Principal ← assumes Role ← Policy attached ← grants access to Resource",
    "MFA enforced + actions logged إلى Audit Logs"
  ],
  answer: `<p><b>IAM (Identity and Access Management)</b> controls <b>who</b> can do <b>what</b> on <b>which</b> resources.</p>
<p><b>IAM elements:</b></p>
<ul>
<li><b>Principals</b>: the identity making a request, either a human <b>user</b> or a <b>service principal</b> (an application).</li>
<li><b>Users and groups</b>: individuals, and collections of users sharing permissions.</li>
<li><b>Roles</b>: a set of permissions that a principal can <b>assume</b> temporarily.</li>
<li><b>Policies</b>: documents that <b>grant or deny</b> specific actions on specific resources.</li>
</ul>
<p><b>Principle of least privilege:</b> give each identity only the minimum permissions it needs, nothing more. Best practices: <b>prefer roles and short-lived credentials</b> over permanent keys, and <b>enable MFA for privileged accounts</b>.</p>
<p><b>Access flow:</b> a User or Service Principal → <b>assumes a Role</b> → the Role <b>is attached to a Policy</b> → the Policy <b>grants access to the Resource</b>. Security enhancements: <b>MFA is enforced</b> to add extra identity verification for sensitive access, and all <b>actions are logged</b> to <b>Audit Logs</b>, which track access events for compliance and review.</p>`,
  note: "ارسم سلسلة التدفق (User ← Role ← Policy ← Resource) مع MFA و Audit Logs؛ الرسم موجود في الشريحة ومرشّح للسؤال."
},
{
  id: "l1-13", lec: "1", type: "explain",
  q: "How should secrets and encryption keys be managed in the cloud? Describe the key management lifecycle.",
  qa: "كيف تُدار الأسرار ومفاتيح التشفير في السحابة؟ صِف دورة حياة إدارة المفاتيح.",
  plan: [
    "الأدوات: Vaults, KMS, parameter stores, HSM",
    "القاعدة: Don't store secrets in code or repos",
    "Automate rotation and access auditing",
    "Short-lived credentials where possible",
    "الدورة: Create ← Store ← Retrieve ← Rotate ← Audit ← (تعود)"
  ],
  answer: `<p><b>Secrets</b> (passwords, API keys, database credentials) and <b>encryption keys</b> must be protected because whoever holds them holds the data.</p>
<p><b>Best practices:</b></p>
<ul>
<li><b>Don't store secrets in code or repositories</b>: anyone with access to the repo (or a leaked copy) would get them.</li>
<li>Use a <b>secrets manager / vault, KMS (Key Management Service) or HSM (Hardware Security Module)</b>, plus <b>parameter stores</b>.</li>
<li><b>Automate rotation</b> and <b>access auditing</b>.</li>
<li>Use <b>short-lived credentials</b> where possible, so a stolen credential expires quickly.</li>
</ul>
<p><b>Key management lifecycle</b> (a continuous cycle):</p>
<ol>
<li><b>Create</b>: generate new keys securely.</li>
<li><b>Store</b>: store keys in a vault.</li>
<li><b>Retrieve</b>: access keys only when needed.</li>
<li><b>Rotate</b>: change keys regularly.</li>
<li><b>Audit</b>: review key usage and security, then the cycle repeats.</li>
</ol>`,
  note: "احفظ الدورة بالترتيب: Create, Store, Retrieve, Rotate, Audit. وأهم جملة: لا تخزّن الأسرار في الكود."
},
{
  id: "l1-14", lec: "1", type: "define",
  q: "What is Infrastructure as Code (IaC)? Explain how IaC helps move from vulnerable to secure infrastructure.",
  qa: "ما هي البنية التحتية ككود (IaC)؟ وكيف تساعد في الانتقال من بنية ضعيفة إلى بنية آمنة؟",
  plan: [
    "تعريف IaC: تعريف البنية (شبكات، خوادم، صلاحيات) في ملفات كود",
    "Vulnerable infrastructure: unsecured, risky configurations",
    "Code analysis: identify anti-patterns in code",
    "Policy enforcement: policy gates in CI",
    "Secure infrastructure: protected, compliant configurations",
    "فوائد: repeatable, reviewable, يقلل misconfigs"
  ],
  answer: `<p><b>Infrastructure as Code (IaC)</b> means defining and provisioning infrastructure (networks, servers, storage, permissions) through <b>code files</b> instead of manual clicks. The code can be versioned, reviewed and reused, so environments are <b>repeatable</b>.</p>
<p>IaC acts as a bridge from insecure to secure infrastructure in four stages:</p>
<ol>
<li><b>Vulnerable infrastructure</b>: the starting point, with <b>unsecured, risky configurations</b> (e.g., open ports, public storage).</li>
<li><b>Code analysis</b>: scan the IaC files to <b>identify anti-patterns in code</b> before anything is deployed.</li>
<li><b>Policy enforcement</b>: implement <b>policy gates in CI</b>, so a change that breaks security rules is blocked automatically.</li>
<li><b>Secure infrastructure</b>: the result is <b>protected, compliant configurations</b>.</li>
</ol>
<p>Because most cloud breaches come from customer misconfigurations, IaC is a key mitigation: security is checked <b>before</b> deployment rather than after an incident.</p>`,
  note: "اربط IaC بالمخاطر (misconfigs) وبالـ CI/CD. المراحل الأربع من مخطط الجسر في الشريحة."
},
{
  id: "l1-15", lec: "1", type: "compare",
  q: "Compare object, block and file storage in the cloud and state when to use each (with AWS examples). How should stored data be protected?",
  qa: "قارن بين التخزين الكائني والكتلي والملفي ومتى نستخدم كلًا منها مع أمثلة AWS، وكيف نحمي البيانات المخزنة؟",
  plan: [
    "Object (S3): blobs, backups, logs؛ يدعم Versioning و Immutability",
    "Block (EBS): أقراص، boot volumes, databases",
    "File (EFS/NFS): shared mounts، وصول مشترك",
    "Archive (Glacier): long-term retention",
    "Managed DBs للبيانات المنظمة، و Cache",
    "الحماية: encryption in transit + at rest؛ KMS/HSM لإدارة المفاتيح"
  ],
  answer: `<table>
<tr><th>Type</th><th>AWS service</th><th>Use case</th></tr>
<tr><td><b>Object</b></td><td><b>Amazon S3</b></td><td><b>Blobs</b>: backups, logs, images. Supports <b>versioning</b> (keeps object history) and <b>immutability</b> (prevents deletion or overwrite)</td></tr>
<tr><td><b>Block</b></td><td><b>Amazon EBS</b></td><td><b>Disks</b> attached to VMs: boot volumes, databases</td></tr>
<tr><td><b>File</b></td><td><b>Amazon EFS (NFS)</b></td><td><b>Shared mounts</b>: many servers access the same files</td></tr>
<tr><td><b>Archive</b></td><td><b>Amazon Glacier</b></td><td><b>Long-term retention</b> at low cost</td></tr>
<tr><td><b>Database</b></td><td>Managed DBs</td><td><b>Structured data</b></td></tr>
</table>
<p>A <b>cache</b> layer can also be used for fast access to frequently read data.</p>
<p><b>Protection:</b></p>
<ul>
<li>Apply <b>encryption in transit</b> (e.g., TLS) and <b>at rest</b> (encrypted disks and buckets).</li>
<li><b>Manage keys properly</b> with centralized <b>KMS / HSM</b>: KMS encrypts S3 objects, EBS volumes, secures EFS file systems and manages Glacier archive keys.</li>
<li>Use S3 versioning and immutability to recover from deletion or ransomware.</li>
</ul>`,
  note: "اربط كل نوع بخدمته: S3 = object، EBS = block، EFS = file، Glacier = archive. هذا ما يُسأل عنه غالبًا."
},
{
  id: "l1-16", lec: "1", type: "explain",
  q: "Explain the role of logs, metrics, traces and SIEM in cloud security. Why does observability matter?",
  qa: "اشرح دور السجلات والمقاييس والتتبعات و SIEM في أمن السحابة، ولماذا تهم قابلية المراقبة؟",
  plan: [
    "Structured logs: سجل الأحداث (من فعل ماذا ومتى)",
    "Metrics: أرقام عبر الزمن (CPU، عدد الطلبات)",
    "Distributed traces: تتبّع الطلب عبر الخدمات",
    "SIEM: تجميع السجلات للكشف (detection) والجاهزية الجنائية (forensic readiness)",
    "Define retention and access controls",
    "لماذا: لا يمكنك حماية ما لا تراه"
  ],
  answer: `<p><b>Observability</b> is the ability to understand what is happening inside systems from the data they produce. It matters for security because <b>you cannot detect or investigate what you cannot see</b>.</p>
<ul>
<li><b>Structured logs</b>: records of events (who did what, when, from where) in a consistent, searchable format.</li>
<li><b>Metrics</b>: numeric measurements over time (CPU, error rate, request count); unusual spikes may indicate attacks.</li>
<li><b>Distributed traces</b>: follow one request across many services to find where failures or delays occur.</li>
<li><b>SIEM (Security Information and Event Management)</b>: <b>security logs are forwarded to the SIEM</b>, which correlates them for <b>detection</b> of threats and <b>forensic readiness</b> (evidence available after an incident).</li>
</ul>
<p>Organizations must also <b>define retention</b> (how long logs are kept, often set by regulations) and <b>access controls</b> on the logs themselves, so attackers cannot read or delete them.</p>`,
  note: "الكلمتان المفتاحيتان لدور SIEM: detection و forensic readiness. ولا تنسَ retention و access controls."
},
{
  id: "l1-17", lec: "1", type: "list",
  q: "List the most frequent cloud misconfigurations and explain their potential impact.",
  qa: "عدّد أكثر أخطاء الإعدادات شيوعًا في السحابة واشرح أثرها المحتمل.",
  plan: [
    "Public storage buckets",
    "Overly broad IAM policies",
    "Exposed management ports (SSH/RDP)",
    "Missing encryption",
    "Misrouted network ACLs",
    "الأثر: data exfiltration أو lateral movement",
    "الوقاية: IaC, least privilege, segmentation"
  ],
  answer: `<p>Most cloud breaches come from <b>open storage, permissive IAM and exposed endpoints</b>. The frequent mistakes are:</p>
<ol>
<li><b>Public storage buckets</b>: anyone on the internet can read (or even write) the data.</li>
<li><b>Overly broad IAM policies</b>: e.g., giving "admin on everything", which violates least privilege.</li>
<li><b>Exposed management ports</b> (such as SSH 22 or RDP 3389 open to the internet), inviting brute-force attacks.</li>
<li><b>Missing encryption</b>: data at rest or in transit can be read if intercepted or stolen.</li>
<li><b>Misrouted network ACLs</b>: wrong network rules that allow traffic between zones that should be isolated.</li>
</ol>
<p><b>Impact:</b> each of these can lead to <b>data exfiltration</b> (data stolen out of the organization) or <b>lateral movement</b> (an attacker who enters one resource moves to others).</p>
<p><b>Prevention:</b> IaC with policy checks, least-privilege IAM, network segmentation and default encryption.</p>`,
  note: "احفظ الخمسة والأثرين (data exfil و lateral movement). وتذكّر أن هذه الأخطاء غالبًا من جهة العميل."
},
{
  id: "l1-18", lec: "1", type: "explain",
  q: "How are regulations mapped to cloud architecture? Explain data residency, auditability and contractual SLAs, and describe the compliance checklist.",
  qa: "كيف تُربط اللوائح التنظيمية بمعمارية السحابة؟ اشرح data residency و auditability و SLAs، وصِف قائمة فحص الامتثال.",
  plan: [
    "Identify regulatory constraints: data residency, retention, access controls",
    "Data residency: البيانات يجب أن تبقى في بلد أو منطقة معينة",
    "Auditability: audit trails and evidence for compliance",
    "Contractual SLAs: التزامات المزوّد في العقد",
    "Involve legal early for medical/financial projects",
    "Checklist: 1 Residency، 2 Logs، 3 Encryption، 4 Consent"
  ],
  answer: `<p>Compliance requirements must be translated into <b>architecture decisions</b> from the start.</p>
<ul>
<li><b>Identify regulatory constraints</b>: <b>data residency</b> (data must stay within a certain country or region, which determines which cloud region you use), <b>retention</b> (how long data or logs must be kept) and <b>access controls</b> (who may see the data).</li>
<li><b>Auditability</b>: <b>maintain audit trails and evidence for compliance</b>, so the organization can prove to auditors who accessed what.</li>
<li><b>Contractual SLAs (Service Level Agreements)</b>: the provider's guarantees (availability, support, data handling) must meet regulatory needs.</li>
<li><b>Involve legal early</b>, especially for <b>medical/financial projects</b>.</li>
</ul>
<p><b>Compliance checklist card:</b></p>
<ol>
<li><b>Residency</b>: verify data residency requirements.</li>
<li><b>Logs</b>: ensure proper logging and auditing.</li>
<li><b>Encryption</b>: implement data encryption measures.</li>
<li><b>Consent</b>: obtain user consent for data usage.</li>
</ol>`,
  note: "Data residency يتكرر في المحاضرة 3. احفظ قائمة الفحص الرباعية: Residency, Logs, Encryption, Consent."
},
{
  id: "l1-19", lec: "1", type: "list",
  q: "Describe the CI/CD pipeline security sequence and explain the purpose of each stage.",
  qa: "صِف تسلسل أمان خط CI/CD واشرح هدف كل مرحلة.",
  plan: [
    "CI/CD: بناء ونشر البرمجيات آليًا",
    "1. Build: المرحلة الأولى في تطوير البرنامج",
    "2. Scan: فحص الثغرات (security check for vulnerabilities)",
    "3. Sign: توقيع رقمي لإثبات الأصالة (authenticity)",
    "4. Push: النشر إلى المستودع (repository)",
    "5. Runtime Enforcement: إجراءات أمنية أثناء التشغيل"
  ],
  answer: `<p><b>CI/CD (Continuous Integration / Continuous Delivery)</b> automates building and deploying software. Security is built into each step of the pipeline:</p>
<ol>
<li><b>Build</b>: the initial phase, where code is compiled and packaged (e.g., into a container image).</li>
<li><b>Scan</b>: a <b>security check for vulnerabilities</b> in the code, dependencies and image.</li>
<li><b>Sign</b>: a <b>digital signature for authenticity</b>, proving the artifact came from the trusted pipeline and was not tampered with.</li>
<li><b>Push</b>: <b>deployment to the repository</b> (registry) from which it will be deployed.</li>
<li><b>Runtime Enforcement</b>: <b>security measures during execution</b>, e.g., only signed images may run and suspicious behavior is blocked.</li>
</ol>
<p>This sequence means only <b>scanned and signed</b> software reaches production, which protects against supply-chain attacks.</p>`,
  note: "الترتيب مهم: Build, Scan, Sign, Push, Runtime. خطأ شائع: وضع Sign قبل Scan."
},
{
  id: "l1-20", lec: "1", type: "scenario",
  q: "Scenario: A company stored customer files in a cloud storage bucket. An audit discovered the bucket was publicly readable and an administrator access key was committed to a public Git repository. Who is responsible according to the shared responsibility model? Explain the risks and recommend corrective measures.",
  qa: "سيناريو: شركة خزّنت ملفات العملاء في bucket سحابي، واكتشف التدقيق أنه مكشوف للعامة وأن مفتاح admin موجود في مستودع Git عام. من المسؤول؟ اشرح المخاطر واقترح الإجراءات التصحيحية.",
  plan: [
    "المسؤول: العميل (configuration, IAM, data هي customer-side)",
    "الخطأ الأول: public storage bucket ← data exfiltration",
    "الخطأ الثاني: secret in repo + overly broad IAM ← سيطرة كاملة و lateral movement",
    "التصحيح الفوري: اجعل الـ bucket خاصًا، ألغِ المفتاح وبدّله (rotate)، راجع Audit Logs",
    "الوقاية: secrets manager/KMS، least privilege، roles و short-lived credentials، MFA، encryption، IaC policy gates، SIEM"
  ],
  answer: `<p><b>Responsibility:</b> under the <b>shared responsibility model</b>, the provider secures the physical facilities, hypervisor and global infrastructure, while the <b>customer</b> is responsible for <b>data, configuration and IAM</b>. Both problems are <b>customer-side misconfigurations</b>, so the company is responsible.</p>
<p><b>Risks:</b></p>
<ul>
<li>The <b>public bucket</b> allows anyone to download customer files, leading to <b>data exfiltration</b> and regulatory violations.</li>
<li>The <b>admin key in a public repository</b> breaks the rule "don't store secrets in code or repos". Combined with an <b>overly broad IAM</b> permission, an attacker could take over the account, create resources and achieve <b>lateral movement</b>.</li>
</ul>
<p><b>Immediate actions:</b> make the bucket private, <b>revoke and rotate</b> the exposed key, and review <b>audit logs / SIEM</b> to see what was accessed.</p>
<p><b>Preventive measures:</b></p>
<ol>
<li>Store secrets in a <b>secrets manager / KMS</b>; use <b>roles and short-lived credentials</b> instead of permanent admin keys.</li>
<li>Apply <b>least privilege</b> and <b>MFA for privileged accounts</b>.</li>
<li><b>Encrypt data at rest and in transit</b>; enable S3 versioning.</li>
<li>Use <b>IaC with policy gates in CI</b> to block public buckets automatically, and secret scanning in the pipeline.</li>
<li>Forward logs to a <b>SIEM</b> for detection.</li>
</ol>`,
  note: "سؤال سيناريو يجمع عدة شرائح: Where security lives، Misconfigs، Secrets، IAM. الإجابة القوية تحدد المسؤول أولًا ثم المخاطر ثم إصلاحًا فوريًا ثم وقاية."
},
{
  id: "l1-21", lec: "1", type: "scenario",
  q: "Scenario: A startup wants to launch an online application quickly with a small budget and unpredictable traffic, but has a small team with little cloud experience. Recommend a deployment model and a service model, and identify the risks they should manage early.",
  qa: "سيناريو: شركة ناشئة تريد إطلاق تطبيق بسرعة بميزانية صغيرة وحركة غير متوقعة، وفريقها صغير وخبرته محدودة. اقترح نموذج نشر ونموذج خدمة، وحدد المخاطر التي يجب إدارتها مبكرًا.",
  plan: [
    "تحليل المتطلبات: سرعة، ميزانية صغيرة، حركة متقلبة، فريق صغير",
    "النشر: Public cloud (cost-effective, scalable, OPEX, rapid elasticity)",
    "الخدمة: PaaS أو SaaS (المزوّد يدير OS/runtime، والفريق يركّز على الكود)",
    "المخاطر: cost surprises (egress/idle)، misconfigs، vendor lock-in، lack of skills",
    "التخفيف: tagging/budgets، IaC، تصميم قابل للنقل، training"
  ],
  answer: `<p><b>Requirements:</b> fast launch, small budget, unpredictable load, limited skills.</p>
<p><b>Deployment model: Public cloud</b>, because it is <b>cost-effective and scalable</b>: no CAPEX, an <b>OPEX / pay-for-use</b> model, <b>rapid provisioning</b> and <b>rapid elasticity</b> to absorb traffic spikes. Private cloud would be too expensive and slow to build.</p>
<p><b>Service model: PaaS</b> (plus SaaS for standard tools like email). With PaaS the provider manages the <b>OS, runtime and middleware</b>, so the small team only deploys code; responsibility shifts toward the provider, which reduces the impact of the skills gap.</p>
<p><b>Risks to manage early:</b></p>
<ul>
<li><b>Cost surprises</b> from egress and idle resources: use <b>tagging</b> and budget alerts.</li>
<li><b>Misconfigurations</b>: the customer still owns data, config and IAM; use <b>IaC</b>, least privilege and MFA.</li>
<li><b>Vendor lock-in</b>: PaaS increases platform dependency, so keep an exit strategy.</li>
<li><b>Lack of cloud skills</b>: invest in <b>training</b>.</li>
</ul>`,
  note: "في أسئلة السيناريو: حلّل المتطلبات أولًا، ثم اختر، ثم برّر بمصطلحات الشرائح، ثم اذكر المخاطر. لا تكتفِ بقول «Public cloud» بدون تبرير."
}
);
