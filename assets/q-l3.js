/* أسئلة مقالية — المحاضرة 3: Cloud Deployment Models */
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(

{ id: "l3-01", lec: "3", type: "list",
  q: "List and explain the five essential characteristics of cloud computing.",
  qa: "اذكر واشرح الخصائص الخمس الأساسية للحوسبة السحابية.",
  plan: ["جملة تعريف قصيرة للسحابة", "On-demand self-service + مثال", "Broad network access", "Resource pooling (multi-tenant)", "Rapid elasticity", "Measured service (metering/billing)", "خاتمة: هذه الخصائص تميّز السحابة عن البنية التقليدية"],
  answer: `<p>Cloud computing is <b>on-demand network access to shared configurable computing resources</b> (servers, storage, apps) that can be <b>provisioned and released rapidly</b>. Five essential characteristics define it:</p>
<ol>
<li><b>On-demand self-service:</b> users manage and provision resources independently (e.g. launch a VM from a web console) without contacting the provider.</li>
<li><b>Broad network access:</b> services are accessible via standard networks (Internet/LAN) from many devices: laptops, phones, browsers.</li>
<li><b>Resource pooling:</b> the provider's physical resources are shared across applications and multiple users (multi-tenant) and assigned dynamically.</li>
<li><b>Rapid elasticity:</b> quick scaling of resources up or down to match demand, so capacity appears unlimited.</li>
<li><b>Measured service:</b> resource utilization is tracked (metering) and used for billing, i.e. a pay-for-use / utility model.</li>
</ol>
<p>Together these characteristics distinguish cloud from traditional infrastructure, which lacks flexibility and cost-effectiveness.</p>`,
  note: "الخصائص الخمس تكررت في المحاضرة 1+2 والمحاضرة 3، لذا احتمالها عالٍ جدًا. المصحح يبحث عن الأسماء الخمسة بالإنجليزية حرفيًا، مع سطر شرح لكل واحدة."
},

{ id: "l3-02", lec: "3", type: "explain",
  q: "Explain the cloud computing architecture in terms of Front End and Back End.",
  qa: "اشرح معمارية الحوسبة السحابية من حيث الواجهة الأمامية والواجهة الخلفية.",
  plan: ["تقسيم المعمارية إلى جزأين يربطهما الإنترنت", "Front End: واجهات العميل + مثال المتصفح أو التطبيق", "Back End: Services, Management, Infrastructure", "عناصر الرسم: Application, Service, Cloud Runtime, Storage, Infrastructure + Management و Security على الجانبين"],
  answer: `<p>Cloud architecture is divided into two main parts connected through the <b>Internet</b>:</p>
<ol>
<li><b>Front End (Client Infrastructure):</b> the client interfaces which help to access cloud computing. Example: a <b>browser</b> or an <b>app created by the company itself</b>.</li>
<li><b>Back End:</b> the cloud side managed by the provider. It contains:
<ul>
<li><b>Application</b>: the software or platform the client accesses.</li>
<li><b>Service</b> and <b>Cloud Runtime</b>: the services offered (IaaS/PaaS/SaaS) and the runtime environment that executes them.</li>
<li><b>Storage</b> and <b>Infrastructure</b>: the hardware and storage resources.</li>
<li><b>Management</b>: allocates and coordinates resources.</li>
<li><b>Security</b>: protects all back-end components.</li>
</ul></li>
</ol>
<p>So the user interacts only with the front end, while the back end delivers <b>services, management and infrastructure</b>.</p>`,
  note: "اذكر أن الإنترنت هو الرابط بين الجزأين، وأن Management و Security يحيطان بكل مكونات الـ Back End كما في الرسم."
},

{ id: "l3-03", lec: "3", type: "list",
  q: "Describe the four layers of cloud architecture. What is the role of the Cloud Management Layer?",
  qa: "صف الطبقات الأربع لمعمارية السحابة. ما دور طبقة إدارة السحابة؟",
  plan: ["Layer 1 User/Client", "Layer 2 Network: Internet للعامة و LAN للخاصة", "Layer 3 Cloud Management: cloud OS + scheduling/provisioning + optimization + governance", "Layer 4 Hardware Resource", "تفصيل دور طبقة الإدارة"],
  answer: `<ol>
<li><b>Layer 1: User/Client Layer.</b> All the users or clients belong to this layer. This is the place where the client/user <b>initiates the connection</b>.</li>
<li><b>Layer 2: Network Layer.</b> Allows the users to connect to the cloud. This is primarily the <b>Internet in the case of a public cloud</b> or a <b>LAN in the case of a private cloud</b>.</li>
<li><b>Layer 3: Cloud Management Layer.</b> Software that acts as an <b>interface between the resources and the user</b> (a <b>cloud OS</b>).</li>
<li><b>Layer 4: Hardware Resource Layer.</b> The actual hardware resources: <b>servers, storage, network components</b>.</li>
</ol>
<p><b>Role of the Cloud Management Layer:</b></p>
<ul>
<li><b>Resource management:</b> scheduling and provisioning of resources to users.</li>
<li><b>Optimization:</b> server consolidation and storage workload consolidation, to use hardware efficiently.</li>
<li><b>Internal cloud governance:</b> enforcing policies and control.</li>
</ul>
<p>It hides the complexity of the physical layer and presents it to users as usable services.</p>`,
  note: "لا تخلط بين الطبقات الأربع (User, Network, Management, Hardware) والمكوّنات الخمسة (Application, Platform...). وطبقة الإدارة هي الأكثر تفصيلًا في الشريحة، فاذكر أمثلتها الثلاثة."
},

{ id: "l3-04", lec: "3", type: "list",
  q: "Explain the five components of cloud computing architecture.",
  qa: "اشرح المكوّنات الخمسة لمعمارية الحوسبة السحابية.",
  plan: ["الترتيب من الأعلى للأسفل", "Application", "Platform بين البنية والتطبيق", "Virtualized Infrastructure", "Virtualization: مكونات منطقية معزولة ومستقلة", "Physical hardware"],
  answer: `<p>From top to bottom:</p>
<ol>
<li><b>Application:</b> the upper layer, where any applications are executed.</li>
<li><b>Platform:</b> platforms responsible for the execution of the application. It sits <b>between the infrastructure and the application</b>.</li>
<li><b>Virtualized Infrastructure:</b> the resources over which the other components work. It provides <b>computational capability to the user</b>.</li>
<li><b>Virtualization:</b> the process of making <b>logical components of resources over the existing physical resources</b>. The logical components are <b>isolated and independent</b>, and they form the infrastructure.</li>
<li><b>Physical hardware:</b> provided by <b>server and storage units</b> (servers, storage, data centers).</li>
</ol>
<p>Virtualization is the key enabler: it turns physical hardware into isolated virtual resources that can be pooled and scaled.</p>`,
  note: "رتّبها بنفس ترتيب الرسم. أهم سطر هو تعريف Virtualization (logical components... isolated and independent)."
},

{ id: "l3-05", lec: "3", type: "define",
  q: "What is a cloud deployment model? What does it determine? List the main deployment models.",
  qa: "ما نموذج النشر السحابي؟ وماذا يحدّد؟ اذكر نماذج النشر الرئيسية.",
  plan: ["التعريف: where and how + who manages", "يحدد: control, isolation, operational responsibility", "النماذج: Public, Private, Hybrid, Community, Multi-Cloud مع سطر لكل منها"],
  answer: `<p>A <b>deployment model</b> defines <b>where and how cloud resources are provisioned and who manages them</b>.</p>
<p>It <b>determines control, isolation, and operational responsibility</b>, i.e. how much control the organization has, how isolated its resources are from others, and who operates the environment.</p>
<p>Main models:</p>
<ul>
<li><b>Public cloud:</b> provider-owned shared infrastructure (e.g. AWS, Azure).</li>
<li><b>Private cloud:</b> dedicated infrastructure for a single organization.</li>
<li><b>Hybrid cloud:</b> combination of private and public with orchestration between them.</li>
<li><b>Community cloud:</b> shared by organizations with similar needs.</li>
<li><b>Multi-cloud:</b> using services from multiple public cloud providers.</li>
</ul>`,
  note: "الكلمات الثلاث control, isolation, operational responsibility هي جوهر التعريف، فلا تنسها."
},

{ id: "l3-06", lec: "3", type: "explain",
  q: "What are the primary criteria for choosing a cloud deployment model? Explain CAPEX vs OPEX.",
  qa: "ما المعايير الرئيسية لاختيار نموذج النشر؟ اشرح الفرق بين CAPEX و OPEX.",
  plan: ["المعايير الأربعة بالترتيب", "شرح كل معيار وأثره على الاختيار", "CAPEX: إنفاق رأسمالي مقدّم", "OPEX: إنفاق تشغيلي حسب الاستخدام", "ربط: Public = OPEX، Private = CAPEX"],
  answer: `<p>Four primary criteria:</p>
<ol>
<li><b>Data sensitivity and compliance needs:</b> highly sensitive or regulated data pushes toward private or hybrid.</li>
<li><b>Expected load pattern and scalability needs:</b> variable or spiky loads favor public cloud elasticity; stable loads can fit private.</li>
<li><b>Cost model preference (CAPEX vs OPEX).</b></li>
<li><b>Operational capabilities and vendor strategy:</b> in-house skills to run infrastructure, and whether to avoid dependency on one vendor (e.g. multi-cloud).</li>
</ol>
<p><b>CAPEX (Capital Expenditure)</b> is a large upfront investment in owned assets such as servers and data centers, typical of private/on-premises clouds.<br>
<b>OPEX (Operational Expenditure)</b> is ongoing pay-as-you-go spending on services consumed, typical of public cloud. Public cloud converts CAPEX into OPEX, which lowers the entry cost.</p>
<p>Lecture 1 adds that the choice also depends on <b>control, compliance, latency and cost</b>.</p>`,
  note: "سؤال المعايير يأتي غالبًا قبل سؤال سيناريو أو داخله. احفظ المعايير الأربعة بالترتيب، واعرف الاختصارين CAPEX و OPEX كاملين."
},

{ id: "l3-07", lec: "3", type: "explain",
  q: "Describe the public cloud model and discuss its advantages and disadvantages.",
  qa: "صف نموذج السحابة العامة وناقش مزاياه وعيوبه.",
  plan: ["تعريف: third-party providers", "on-demand, multi-tenant, pay-as-you-go", "Pros الأربعة", "Cons الثلاثة", "أفضل استخدام + مثال"],
  answer: `<p><b>Public cloud:</b> resources are <b>owned and operated by third-party providers</b> (e.g. AWS, Azure, Google Cloud) and the infrastructure is shared among users. It is <b>on-demand, multi-tenant, pay-as-you-go</b>.</p>
<p><b>Advantages:</b></p>
<ul>
<li><b>Elasticity:</b> extremely high scalability; resources can be added instantly.</li>
<li><b>Low CAPEX:</b> no upfront hardware cost; pay-as-you-go suits limited budgets.</li>
<li><b>Global footprint:</b> data centers in many regions worldwide.</li>
<li><b>Managed services:</b> ready-made databases and storage without managing infrastructure.</li>
</ul>
<p><b>Disadvantages:</b></p>
<ul>
<li><b>Less control</b> over data location and infrastructure.</li>
<li><b>Data residency concerns</b> and possible regulatory challenges.</li>
<li><b>Potential vendor lock-in</b> when relying on one provider.</li>
</ul>
<p><b>Best fit:</b> startups, web applications and workloads that need flexibility and dynamic scaling.</p>`,
  note: "الكلمة multi-tenant مهمة: تعني أن عدة عملاء يتشاركون نفس البنية، وهي سبب مخاوف الأمان في Public."
},

{ id: "l3-08", lec: "3", type: "explain",
  q: "Describe the private cloud model and discuss its advantages and disadvantages. Who should use it?",
  qa: "صف نموذج السحابة الخاصة وناقش مزاياه وعيوبه. من يجب أن يستخدمه؟",
  plan: ["Dedicated لمؤسسة واحدة", "on-premises أو hosted by a vendor (single-tenant)", "Pros", "Cons", "Use cases: بنوك، جهات حكومية"],
  answer: `<p><b>Private cloud:</b> <b>dedicated resources for a single organization</b>. It <b>can be on-premises or hosted by a vendor (single-tenant)</b>.</p>
<p><b>Advantages:</b></p>
<ul>
<li><b>Control:</b> full control over network, storage, encryption, access and policies.</li>
<li><b>Compliance:</b> simplifies meeting regulations; highest security level.</li>
<li><b>Predictable performance:</b> resources are not shared with other tenants.</li>
</ul>
<p><b>Disadvantages:</b></p>
<ul>
<li><b>Higher OPEX/CAPEX:</b> significant investment in dedicated infrastructure and maintenance.</li>
<li><b>Requires in-house skills</b> to manage.</li>
<li><b>Less elastic than public:</b> scaling requires purchasing or installing additional hardware.</li>
</ul>
<p><b>Who should use it:</b> banks, government agencies and organizations handling sensitive or regulated data.</p>`,
  note: "فخ شائع: الظن أن Private تعني دائمًا داخل مبنى الشركة. الشريحة تقول إنها قد تكون hosted by a vendor ما دامت single-tenant."
},

{ id: "l3-09", lec: "3", type: "explain",
  q: "What is a hybrid cloud? Explain the key considerations when designing a hybrid cloud.",
  qa: "ما السحابة الهجينة؟ اشرح الاعتبارات الأساسية عند تصميمها.",
  plan: ["التعريف + orchestration", "الفكرة: sensitive data on-prem + burst to public", "Data gravity and replication strategy", "Connectivity: VPN, Direct Connect, bandwidth, latency", "Unified monitoring and identity", "مزايا وعيوب مختصرة"],
  answer: `<p><b>Hybrid cloud:</b> a <b>combination of private and public clouds with orchestration between them</b>. The typical pattern is to <b>keep sensitive data on-prem and burst to public for scale</b>.</p>
<p><b>Key considerations:</b></p>
<ol>
<li><b>Data gravity and replication strategy:</b> large data sets attract applications and are expensive to move, so decide where data lives and how and when it is replicated between environments.</li>
<li><b>Connectivity:</b> secure links such as <b>VPN</b> or <b>Direct Connect</b> (dedicated line), with enough <b>bandwidth</b> and low <b>latency</b>, because integration may introduce delay.</li>
<li><b>Unified monitoring and identity:</b> one view of both environments and one identity system (federated IAM), so there are no security gaps.</li>
</ol>
<p><b>Pros:</b> balances control with cost efficiency and good scalability. <b>Cons:</b> requires robust integration tools and secure networking; managing identity and monitoring across environments is complex.</p>
<p><b>Best fit:</b> enterprises with both sensitive data and scalable workload needs.</p>`,
  note: "مصطلح data gravity قد يغيب عن كثير من الطلاب: البيانات الضخمة تجذب التطبيقات إليها ويصعب نقلها. شرحه في سطر يميّز إجابتك."
},

{ id: "l3-10", lec: "3", type: "compare",
  q: "Define multi-cloud, discuss its pros and cons, and compare it with hybrid cloud.",
  qa: "عرّف الـ Multi-Cloud، ناقش مزاياه وعيوبه، وقارنه بالسحابة الهجينة.",
  plan: ["تعريف Multi-Cloud + الهدف", "Pros: resilience, best service, negotiation leverage", "Cons: complexity, integration cost, fragmented visibility", "جدول مقارنة مع Hybrid"],
  answer: `<p><b>Multi-cloud:</b> <b>using services from multiple public cloud providers</b> simultaneously. Intent: <b>avoid vendor lock-in</b> and <b>leverage best-of-breed services</b>.</p>
<p><b>Pros:</b> <b>resilience</b> (an outage at one provider does not stop everything), <b>best service selection</b> per function, <b>negotiation leverage</b> with providers.<br>
<b>Cons:</b> <b>operational complexity</b> (different tools and policies), <b>higher integration cost</b>, <b>fragmented visibility</b> (unified monitoring is difficult).</p>
<table>
<tr><th></th><th>Hybrid cloud</th><th>Multi-cloud</th></tr>
<tr><td>Composition</td><td>Private + public</td><td>Several public providers</td></tr>
<tr><td>Main goal</td><td>Keep sensitive data on-prem, burst to public</td><td>Avoid lock-in, best-of-breed</td></tr>
<tr><td>Key challenge</td><td>Connectivity, data gravity, unified identity</td><td>Policy unification, fragmented visibility</td></tr>
<tr><td>Best fit</td><td>Enterprises with sensitive + scalable workloads</td><td>Global companies needing geographic/functional distribution</td></tr>
</table>`,
  note: "الفرق الجوهري: Hybrid = خاص + عام، و Multi = أكثر من مزوّد عام. يمكن أن تكون الشركة Hybrid و Multi معًا."
},

{ id: "l3-11", lec: "3", type: "explain",
  q: "Explain the community cloud model: ownership, advantages, limitations and use cases.",
  qa: "اشرح نموذج السحابة المجتمعية: الملكية، المزايا، القيود، وحالات الاستخدام.",
  plan: ["مشترك بين مؤسسات من قطاع واحد", "الإدارة مشتركة أو عبر طرف ثالث", "مزايا: cost sharing, tailored compliance", "قيود: limited scalability, shared governance", "أمثلة"],
  answer: `<p><b>Community cloud:</b> infrastructure <b>shared by organizations within a specific community or sector</b> that have similar needs, <b>managed jointly or by a third party</b>.</p>
<p><b>Advantages:</b> enables <b>cost sharing</b>, <b>collaborative infrastructure</b>, and <b>tailored compliance</b> for sectors with common regulatory or security needs; provides sector-specific security with shared policies.</p>
<p><b>Limitations:</b> <b>limited scalability</b> compared to other models (depends on the community's ability to invest collectively); requires <b>strong coordination and shared governance</b> among participants and clear agreements on funding and upkeep.</p>
<p><b>Use cases:</b> <b>healthcare networks, government coalitions, and educational institutions</b> with shared goals.</p>`,
  note: "المحاضرة 3 لم تخصص شريحة overview للـ Community، لكنه موجود في جدولي المقارنة وفي المحاضرة 1+2، فاحفظ صفّه في الجدولين."
},

{ id: "l3-12", lec: "3", type: "compare",
  q: "Compare the five deployment models (public, private, hybrid, multi-cloud, community) in terms of security, performance, ease of management, cost and scalability.",
  qa: "قارن بين نماذج النشر الخمسة من حيث الأمان، الأداء، سهولة الإدارة، التكلفة، وقابلية التوسع.",
  plan: ["جدول 5×5", "كلمة أو جملة قصيرة في كل خانة", "خلاصة: لا يوجد نموذج أفضل مطلقًا، الاختيار حسب المعايير"],
  answer: `<table>
<tr><th>Model</th><th>Security</th><th>Performance</th><th>Management</th><th>Cost</th><th>Scalability</th></tr>
<tr><td><b>Public</b></td><td>Strong vendor layers (encryption, IAM) but limited internal control</td><td>Good, may vary due to shared tenants</td><td>Easy; provider handles most tasks</td><td>Low initial cost, pay-as-you-go</td><td>Extremely high, instant</td></tr>
<tr><td><b>Private</b></td><td>Highest; full control of network, encryption, access, data location</td><td>Predictable and tunable (dedicated)</td><td>Complex; needs internal team</td><td>High (dedicated infra + maintenance)</td><td>Limited; must buy hardware</td></tr>
<tr><td><b>Hybrid</b></td><td>Tailored per environment; needs coordination to avoid gaps</td><td>Good if workloads distributed wisely; integration may add latency</td><td>Moderate complexity; needs monitoring and integration</td><td>Moderate; flexible budgeting</td><td>Good; expand to public, keep sensitive data on-prem</td></tr>
<tr><td><b>Multi-cloud</b></td><td>Diverse options per provider; policy unification is hard</td><td>Optimized by best-fit services; uneven distribution may cause issues</td><td>Complex; needs unified monitoring</td><td>Potentially high, but negotiation leverage</td><td>Excellent; needs careful planning</td></tr>
<tr><td><b>Community</b></td><td>Sector-specific with shared policies; needs alignment</td><td>Good if designed collaboratively</td><td>Shared; needs ongoing coordination</td><td>Moderate; costs shared</td><td>Limited; depends on collective investment</td></tr>
</table>
<p>No model is best overall; the choice depends on data sensitivity, load pattern, cost model and operational capabilities.</p>`,
  note: "هذا الجدول من أكثر ما يُتوقع في الامتحان. احفظ كلمة مفتاحية لكل خانة: Public = Easy, Low, Extremely high. Private = Highest, Predictable, High cost, Limited."
},

{ id: "l3-13", lec: "3", type: "explain",
  q: "Explain the basics of Total Cost of Ownership (TCO) when choosing a cloud deployment.",
  qa: "اشرح أساسيات التكلفة الإجمالية للملكية (TCO) عند اختيار نموذج النشر.",
  plan: ["تعريف TCO", "Direct costs", "Indirect costs", "Data transfer and egress", "لماذا مهم: التكلفة الحقيقية أكبر من سعر الخادم"],
  answer: `<p><b>Total Cost of Ownership (TCO)</b> is the full cost of running a solution over its lifetime, not only the price of resources.</p>
<ol>
<li><b>Direct costs:</b> <b>compute, storage, network</b>, the resources you pay for directly.</li>
<li><b>Indirect costs:</b> <b>staff, training, migration, integration</b>, the hidden effort around the platform.</li>
<li><b>Data transfer and egress charges:</b> fees for moving data out of the cloud or between regions/providers. These are often overlooked and can cause cost surprises, especially in hybrid and multi-cloud setups.</li>
</ol>
<p>Comparing models by TCO gives a realistic picture. For example, a private cloud has high CAPEX, while a public cloud may accumulate egress and idle costs.</p>`,
  note: "اربط egress بالمحاضرة 1+2 (hidden costs: egress, long-lived test resources). ذكر الربط يُظهر فهمًا شاملًا للمادة."
},

{ id: "l3-14", lec: "3", type: "explain",
  q: "What is data residency and sovereignty? How does it affect the choice of deployment model?",
  qa: "ما المقصود بإقامة البيانات وسيادتها؟ وكيف تؤثر على اختيار نموذج النشر؟",
  plan: ["التعريف: قيود قانونية على مكان البيانات", "التأثير على اختيار النموذج", "التأثير على cross-border flows", "مثال: بيانات صحية أو مصرفية", "حلول: private/hybrid أو region محدد"],
  answer: `<p><b>Data residency & sovereignty</b> means <b>legal/regulatory constraints on where data may reside</b>. Data may be subject to the laws of the country where it is stored, and some regulations require that data stays inside national borders.</p>
<p><b>Impact:</b></p>
<ul>
<li><b>Impact on deployment choice:</b> if data must stay in-country, an organization may choose a private or hybrid cloud, or a public provider region located in that country.</li>
<li><b>Impact on cross-border flows:</b> replication, backup and multi-cloud designs must not move data to unauthorized countries.</li>
</ul>
<p>Example: a hospital or bank keeps patient or financial records on-prem (private/hybrid) to satisfy regulators. Data residency concerns are listed among the cons of public cloud.</p>`,
  note: "المصطلح يظهر في المحاضرة 1+2 (Compliance checklist: Residency) وفي 3 (Public cons)، فاحتماله مرتفع."
},

{ id: "l3-15", lec: "3", type: "explain",
  q: "Discuss the security and governance implications of cloud deployment models.",
  qa: "ناقش التبعات الأمنية والحوكمية لنماذج النشر السحابي.",
  plan: ["Centralized policy enforcement vs distributed controls", "Identity federation", "Encryption & key management", "Auditability & compliance reporting", "ربط بنماذج hybrid/multi"],
  answer: `<ol>
<li><b>Centralized policy enforcement vs distributed controls:</b> in a single (private or public) environment, policies can be enforced centrally. In hybrid and multi-cloud, controls are distributed across environments, so policies must be unified to avoid gaps.</li>
<li><b>Identity federation:</b> one identity across clouds (single sign-on), so users and roles are managed consistently.</li>
<li><b>Encryption and key management:</b> encrypt data in transit and at rest; decide who holds and rotates the keys (KMS/HSM).</li>
<li><b>Auditability and compliance reporting:</b> maintain logs and audit trails in every environment to prove compliance to regulators.</li>
</ol>
<p>The more environments a model includes, the harder governance becomes. That is why hybrid and multi-cloud need unified monitoring and identity.</p>`,
  note: "اربطها بالمحاضرة 1+2 (IAM, KMS, audit logs). أسلوب المحاضِرة يربط كل موضوع بالأمان."
},

{ id: "l3-16", lec: "3", type: "compare",
  q: "Explain the integration patterns used in hybrid architectures: Data Replication vs Data Federation, API Gateway vs Message Bus, and Edge Processing vs Cloud Burst.",
  qa: "اشرح أنماط التكامل في المعماريات الهجينة: تكرار البيانات مقابل اتحادها، بوابة API مقابل ناقل الرسائل، والمعالجة الطرفية مقابل التمدد السحابي.",
  plan: ["الزوج الأول: Replication (نسخ) و Federation (عرض موحد دون نسخ)", "الزوج الثاني: API Gateway (نقطة دخول مركزية) و Message Bus (غير متزامن)", "الزوج الثالث: Edge (قرب المصدر) و Cloud Burst (تمدد مؤقت)", "مثال لكل واحد"],
  answer: `<ol>
<li><b>Data Replication vs Data Federation</b>
<ul><li><b>Data Replication:</b> copies data from one system to another, ensuring availability in multiple locations (e.g. a copy of on-prem DB in the cloud for disaster recovery).</li>
<li><b>Data Federation:</b> accesses data from multiple sources without duplicating it, presenting a unified view.</li></ul></li>
<li><b>API Gateway vs Message Bus</b>
<ul><li><b>API Gateway:</b> acts as a centralized entry point for services, managing access, security and routing.</li>
<li><b>Message Bus:</b> enables asynchronous communication between systems, ideal for event-driven architectures.</li></ul></li>
<li><b>Edge Processing vs Cloud Burst</b>
<ul><li><b>Edge Processing:</b> performs data analysis near the source (e.g. IoT devices) to reduce latency and bandwidth usage.</li>
<li><b>Cloud Burst:</b> temporarily expands workloads to the cloud when on-premises resources reach capacity (e.g. a retailer during a holiday sale).</li></ul></li>
</ol>`,
  note: "المحاضِرة عرضت الأنماط على شكل أزواج متقابلة، فقدّمها كأزواج. Replication = نسخ، Federation = بدون نسخ: هذا هو الفرق الذي يُسأل عنه."
},

{ id: "l3-17", lec: "3", type: "list",
  q: "Describe the three cloud migration strategies and when each is appropriate.",
  qa: "صف استراتيجيات الترحيل إلى السحابة الثلاث ومتى تناسب كل منها.",
  plan: ["Rehost (Lift and Shift)", "Refactor (Replatform)", "Rearchitect / Replace", "مقارنة السرعة والفائدة طويلة المدى"],
  answer: `<ol>
<li><b>Rehost (Lift and Shift):</b> move applications to the cloud <b>without modifying their architecture</b>. The <b>fastest and simplest</b> approach, ideal for <b>legacy systems that need quick migration</b>. Usually onto IaaS VMs.</li>
<li><b>Refactor (Replatform):</b> make <b>minimal changes</b> to optimize the application for the cloud, such as <b>switching databases or using cloud-native services</b> (managed DB) <b>without redesigning the entire system</b>. Often moves the app onto PaaS.</li>
<li><b>Rearchitect / Replace:</b> <b>redesign</b> the application to fully leverage cloud capabilities, or <b>replace it with a new cloud-native solution</b> (e.g. SaaS). Offers <b>the most long-term benefits</b> but <b>requires more time and resources</b>.</li>
</ol>
<p>Trade-off: speed and low effort (Rehost) versus long-term optimization (Rearchitect).</p>`,
  note: "يتكرر في المحاضرة 4 (Migration Example: Option A/B/C). اربط كل استراتيجية بنموذج خدمة: Rehost مع IaaS، Replatform مع PaaS، Replace مع SaaS."
},

{ id: "l3-18", lec: "3", type: "scenario",
  q: "An e-commerce startup wants to launch its online store. Recommend a cloud deployment approach and justify your answer.",
  qa: "شركة ناشئة للتجارة الإلكترونية تريد إطلاق متجرها. اقترح نهج النشر السحابي المناسب وبرّر إجابتك.",
  plan: ["تحليل المتطلبات: ميزانية محدودة، أحمال متغيرة، سرعة", "Public cloud للويب والتطبيق والتخزين (elasticity)", "Managed DB و CDN للأداء", "Archive & backup للامتثال", "مخاطر: lock-in و egress"],
  answer: `<p><b>Requirements:</b> a startup has a limited budget, unpredictable traffic (sales and holidays), and needs speed to market.</p>
<p><b>Recommendation: public cloud.</b></p>
<ul>
<li><b>Use public cloud for web/app and storage (elasticity):</b> auto-scale during traffic peaks and pay-as-you-go with low CAPEX.</li>
<li><b>Use managed DB and CDN for performance:</b> the provider handles database patching and backups, and the CDN serves content close to customers worldwide.</li>
<li><b>Plan data archive and backup strategy for compliance:</b> customer and payment records must be retained and protected (e.g. archival storage, encryption).</li>
</ul>
<p><b>Risks to manage:</b> vendor lock-in, egress/idle cost surprises, and misconfigurations. Use tagging, budgets and least-privilege IAM.</p>`,
  note: "هذه دراسة الحالة من الشرائح نفسها. احفظ النقاط الثلاث حرفيًا وأضف إليها المخاطر لتحصل على الدرجة كاملة."
},

{ id: "l3-19", lec: "3", type: "scenario",
  q: "A national bank must keep customer financial data inside the country under strict regulations, but its mobile banking app has heavy peaks at the end of each month. Which deployment model would you choose? Justify.",
  qa: "بنك وطني يجب أن يحتفظ ببيانات العملاء داخل البلد وفق لوائح صارمة، لكن تطبيقه يشهد ذروة كبيرة في نهاية كل شهر. أي نموذج نشر تختار؟ برّر.",
  plan: ["تطبيق المعايير: حساسية عالية + أحمال متذبذبة", "الاختيار: Hybrid", "البيانات الحساسة في private على الموقع", "الواجهات أو المعالجة غير الحساسة: cloud burst إلى public", "الاعتبارات: connectivity, identity, data residency, encryption", "لماذا ليس public وحده أو private وحده"],
  answer: `<p><b>Analysis by criteria:</b> data sensitivity and compliance are very high (financial data, data residency); the load pattern is spiky; the bank has in-house IT capability.</p>
<p><b>Choice: Hybrid cloud.</b></p>
<ul>
<li>Keep core banking data on a <b>private cloud on-prem</b> for control, compliance and predictable performance.</li>
<li><b>Burst to public</b> for end-of-month peaks (<b>cloud burst</b>) for stateless front-end components, ideally in a provider region located in the same country (data residency).</li>
<li><b>Key considerations:</b> secure connectivity (<b>VPN/Direct Connect</b>), <b>unified monitoring and identity</b>, encryption with bank-controlled keys, and audit trails for regulators.</li>
</ul>
<p><b>Why not the others:</b> public alone raises data residency and control concerns; private alone would require buying hardware that sits idle most of the month (less elastic, high CAPEX).</p>`,
  note: "سؤال السيناريو يكافئ التبرير أكثر من الاختيار نفسه. اذكر المعايير، ثم القرار، ثم لماذا رفضت البدائل."
},

{ id: "l3-20", lec: "3", type: "scenario",
  q: "Several universities in one region want to share research computing infrastructure that meets the same data-protection rules, while splitting the costs. Which model fits best and what challenges should they expect?",
  qa: "عدة جامعات في منطقة واحدة تريد مشاركة بنية حوسبة بحثية تلتزم بنفس قواعد حماية البيانات مع تقاسم التكاليف. أي نموذج أنسب، وما التحديات المتوقعة؟",
  plan: ["الاختيار: Community cloud", "التبرير: أهداف مشتركة، امتثال مشترك، cost sharing", "الإدارة: مشتركة أو طرف ثالث", "التحديات: shared governance، limited scalability، اتفاقيات التمويل"],
  answer: `<p><b>Best fit: Community cloud</b>, shared by organizations within a specific community (education) with shared goals.</p>
<ul>
<li><b>Cost sharing:</b> costs are split among the universities.</li>
<li><b>Tailored compliance:</b> one set of security and data-protection policies fits all members.</li>
<li><b>Collaborative infrastructure:</b> researchers can share data sets and resources.</li>
<li>Managed jointly or by a third-party provider.</li>
</ul>
<p><b>Expected challenges:</b> requires <b>strong coordination and shared governance</b>, clear agreements on funding and upkeep, and <b>limited scalability</b> that depends on the community's collective investment. Peak research jobs could burst to public cloud if allowed.</p>`,
  note: "الكلمات التي تكشف أن الحل Community: «عدة مؤسسات + نفس القطاع + نفس اللوائح + تقاسم التكلفة»."
},

{ id: "l3-21", lec: "3", type: "scenario",
  q: "A global company operating in Europe, Asia and the Middle East wants to avoid depending on a single provider and use the best AI service from one vendor and the best database from another. Recommend a model and discuss its trade-offs.",
  qa: "شركة عالمية تعمل في أوروبا وآسيا والشرق الأوسط تريد تجنب الاعتماد على مزوّد واحد، واستخدام أفضل خدمة ذكاء اصطناعي من مزوّد وأفضل قاعدة بيانات من آخر. اقترح نموذجًا وناقش مقايضاته.",
  plan: ["الاختيار: Multi-cloud", "التبرير: avoid lock-in, best-of-breed, geographic distribution", "Pros", "Cons وكيف نخففها", "data residency لكل منطقة"],
  answer: `<p><b>Recommendation: Multi-cloud</b>, using services from multiple public cloud providers.</p>
<p><b>Justification:</b> avoids <b>vendor lock-in</b>, allows <b>best-of-breed services</b> per function (AI from one, database from another), suits <b>global companies needing geographic or functional distribution</b>, and gives <b>negotiation leverage</b> and <b>resilience</b>.</p>
<p><b>Trade-offs:</b> <b>operational complexity</b> due to differing tools and policies, <b>higher integration cost</b>, <b>fragmented visibility</b>, policy unification across clouds is hard, and <b>egress charges</b> when data moves between providers.</p>
<p><b>Mitigation:</b> unified monitoring, identity federation, infrastructure as code, and careful placement of data per region to respect <b>data residency</b> laws.</p>`,
  note: "عبارة «تجنب الاعتماد على مزوّد واحد» إشارة مباشرة إلى Multi-cloud. لا تنسَ ذكر egress بين المزوّدين."
}

);
