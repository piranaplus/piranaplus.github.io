/* Pirana Plus — service pages content.
   One entry per service code, Arabic and English. Prices are NOT here:
   the price line comes from public.services so it stays editable in SQL. */
export const SERVICE_CONTENT = {
 "cleaning": {
  "ar": {
   "intro": "تنظيف بيوت ومكاتب بمعدات ومادة احترافية، بتوصل عندك بالوقت اللي بتحدده. المنظّفة بتشتغل قدّامك أو بتسلّمها المفتاح وترجع تلاقي المكان جاهز، وبتدفع بس بعد ما تشوف الشغل بعينك.",
   "includes": [
    "غبار لكل الأسطح والرفوف والأبواب",
    "مسح وتلميع الأرضيات والبلاط",
    "تنظيف الحمامات بالكامل وتعقيمها",
    "مطبخ من جوّا: خزائن، فرن، شفّاط، مغسلة",
    "زجاج ومرايا وسواكف",
    "ترتيب بسيط وفرش وتغيير أكياس الزبالة"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "اختار المنطقة والتاريخ والوقت، واكتب شو لازم نركّز عليه."
    },
    {
     "t": "منأكد",
     "d": "منختار منظّفة من منطقتك ومنبعتلك اسمها ورقمها قبل الموعد."
    },
    {
     "t": "بتوصل",
     "d": "بتجي بالمعدات والمواد، وإذا حابب تكون موجود بتتفقد معها أول شي."
    },
    {
     "t": "بتخلص",
     "d": "بتلفّ معك عالبيت أو المكتب وبتقول إذا في شي ناقص."
    },
    {
     "t": "بتدفع",
     "d": "الدفع بعد ما تقبل الشغل، والسعر النهائي بيحدده المكتب قبل البدء."
    }
   ],
   "price": "السعر بيغطي منظّفة وحدة لساعة عمل، مع النقل والمعدات. الساعات الزيادة بتنحسب عالساعة، والتنظيف العميق بعد التشطيب أو بعد الانتقال بيحتاج وقت أطول وبيتحدد سعره بعد المعاينة. المواد الاستهلاكية الخاصة (منظفات، أكياس، فوط) بتنحسب حسب الاتفاق قبل الموعد.",
   "areas_note": "كل مناطق بيروت وضواحيها. إذا منطقتك مش عاللائحة اختار «منطقة تانية» واكتب اسمك بالتفاصيل.",
   "faq": [
    {
     "q": "لازم أوفّر مواد التنظيف؟",
     "a": "لا، المنظّفة بتجي بمعداتها وموادها. إذا عندك مواد بتفضّلها، خبّرنا وبتستخدمها."
    },
    {
     "q": "شو الفرق بين التنظيف العادي والتنظيف العميق؟",
     "a": "العادي بيغطي الغبار والمسح والحمامات والمطبخ من برّا. العميق بيضيف الخزائن من جوّا، الفرن، الشفّاط، السواكف، والزجاج، وبياخد وقت أطول."
    },
    {
     "q": "بتقدروا تجوا اليوم نفسه؟",
     "a": "إذا في منظّفة فاضية بمنطقتك، منقدر نرتّب زيارة بنفس اليوم. اطلب وقلّنا إنك مستعجل ومنتصل فيك بأسرع وقت."
    },
    {
     "q": "إذا ما عجبني الشغل؟",
     "a": "قبل ما تدفع، لفّ مع المنظّفة وقلها شو ناقص، وبتكمّل عالطول. إذا بقي في مشكلة، بلّغ المكتب وما بتدفع عن الشغل اللي ما انعمل."
    },
    {
     "q": "كيف بينحسب السعر النهائي؟",
     "a": "السعر المعروض هو نقطة البداية للساعة. المكتب بيأكده معك بعد ما يعرف حجم المكان وعدد الساعات، وما في أي مبلغ مفاجئ بعد الشغل."
    },
    {
     "q": "في ضمانة على الشغالة؟",
     "a": "كل منظّفة بتمرّ على تحقّق من المكتب قبل ما تنزل عالشغل، والملف بيبيّن إذا كانت مقبولة أو موقوفة. وإذا صار أي إشكال، المكتب بيتصرّف بدالها."
    }
   ]
  },
  "en": {
   "intro": "Home and office cleaning with professional equipment and supplies, at the time you choose. The cleaner works in front of you or you hand over the key and come back to a finished place, and you pay only after you have seen the work.",
   "includes": [
    "Dusting every surface, shelf and door",
    "Mopping and polishing floors and tiles",
    "Full bathroom cleaning and disinfection",
    "Kitchen inside: cupboards, oven, extractor, sink",
    "Glass, mirrors and skirting boards",
    "Light tidying, bed making, bin change"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Pick the area, date and time, and tell us what matters most."
    },
    {
     "t": "We confirm",
     "d": "We assign a cleaner from your area and send you her name before the visit."
    },
    {
     "t": "She arrives",
     "d": "With equipment and supplies. If you want to be there, you walk through the job first."
    },
    {
     "t": "She finishes",
     "d": "You go round together and she takes care of anything still missing."
    },
    {
     "t": "You pay",
     "d": "Payment after you accept the work; the final price is set by the office before the visit."
    }
   ],
   "price": "The price covers one cleaner for one hour, transport and equipment included. Extra hours are charged by the hour. A deep clean after renovation or a move takes longer and is priced after we see the place. Special consumables (cleaning products, bags, cloths) are agreed before the visit.",
   "areas_note": "All Beirut areas and the surrounding suburbs. If your area is not listed, choose \"other area\" and write it in the details.",
   "faq": [
    {
     "q": "Do I need to provide cleaning products?",
     "a": "No. The cleaner brings her equipment and supplies. If you prefer your own products, tell us and she will use them."
    },
    {
     "q": "What is the difference between a normal and a deep clean?",
     "a": "A normal clean covers dusting, wiping, bathrooms and the kitchen from the outside. A deep clean adds cupboards inside, the oven, the extractor, skirting boards and glass, and takes longer."
    },
    {
     "q": "Can you come the same day?",
     "a": "If a cleaner is free in your area we can arrange a same-day visit. Request it and say you are in a hurry, and we call you back quickly."
    },
    {
     "q": "What if I am not happy with the work?",
     "a": "Before you pay, walk through the job with the cleaner and she finishes what is missing on the spot. If something remains, tell the office and you do not pay for work not done."
    },
    {
     "q": "How is the final price decided?",
     "a": "The price shown is the starting point per hour. The office confirms it with you once we know the size of the place and the hours, and nothing is added after the work."
    },
    {
     "q": "Is the cleaner vetted?",
     "a": "Every cleaner is checked by the office before she takes jobs, and her file shows whether she is approved or suspended. If anything goes wrong, the office handles it."
    }
   ]
  }
 },
 "massage": {
  "ar": {
   "intro": "جلسات مساج بمراكز شريكة في بيروت، مع معالجين ومعالجات محترفين وغرف خاصة نظيفة. الخدمة بمركز فقط، ما في زيارات منزلية، لأن الجلسة بدها طاولة ومعدات وتعقيم بين كل زبون.",
   "includes": [
    "مساج استرخائي، سويدي، أو مساج عضلات عميق",
    "زيوت طبيعية وفوط نظيفة لكل جلسة",
    "غرفة خاصة مع طاولة مساج",
    "اختيار معالج أو معالجة حسب تفضيلك",
    "مدة 30 أو 60 أو 90 دقيقة",
    "تعقيم كامل بين كل جلسة وجلسة"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "اختار المنطقة ونوع المساج والمدة، واكتب إذا بدك معالجة."
    },
    {
     "t": "منأكد المركز",
     "d": "منختار مركز قريب ومنبعتلك اسمه وعنوانه وسعر الجلسة كامل."
    },
    {
     "t": "بتوصل عالمكان",
     "d": "بتوصل قبل الموعد بعشر دقايق، والاستقبال بيكون مستنيك."
    },
    {
     "t": "الجلسة",
     "d": "المعالج بيسألك عن المناطق اللي بتوجعك وبيعدّل الضغط على طلبك."
    },
    {
     "t": "بتدفع",
     "d": "الدفع بالمركز بعد الجلسة، وما في أي مبلغ زيادة عاللي اتّفقنا عليه."
    }
   ],
   "price": "الحجز مجاني: ما بتدفعي شي لبيرانا. الجلسة نفسها 45 دقيقة بمركز شريك، وبتنحسب من $40 مع الطاولة والغرفة والمستلزمات، وبتندفع بالمركز. الجلسة 60 أو 90 دقيقة والأنواع الخاصة متل الأحجار الساخنة أو المساج الرياضي بيحدد سعرها المركز قبل الحجز. ما في زيارة منزلية: الشغل بالمراكز فقط.",
   "areas_note": "المراكز الشريكة موجودة ببيروت الكبرى. منقترح عليك أقرب مركز لمنطقتك.",
   "faq": [
    {
     "q": "بتقدروا تجوا عالبيت؟",
     "a": "لا. المساج بمركز فقط، لأن الجلسة بدها طاولة وغرفة مجهزة وتعقيم كامل بين الزباين."
    },
    {
     "q": "في معالجات نساء؟",
     "a": "في معالجات ومعالجين، وإذا بتفضّل معالجة نسائية اكتبها بالطلب ومنختار مركز فيه معالجة فاضية بوقتك."
    },
    {
     "q": "لازم حجز مسبق؟",
     "a": "نعم، لأن الغرف بتنحجز. منأكد الموعد مع المركز قبل ما تروح، وبتوصلك رسالة بالعنوان والوقت."
    },
    {
     "q": "شو بيلبس الزبون؟",
     "a": "المركز بيوفّر ملابس جلسة نظيفة. بتنزل للجلسة بملابس داخلية أو بإشراف المعالج، والخصوصية محفوظة."
    },
    {
     "q": "في إلغاء أو تعديل؟",
     "a": "بتقدر تعدّل أو تلغي قبل الموعد. إذا ما حضرت بدون إخبار، المركز بيتصرّف حسب سياسته ومنخبرك فيها قبل الحجز."
    },
    {
     "q": "السعر لكل شخص؟",
     "a": "نعم، السعر للجلسة لشخص واحد. الجلسات المزدوجة أو الثنائية بتنحجز كجلستين."
    }
   ]
  },
  "en": {
   "intro": "Massage sessions at partner centres in Beirut, with professional therapists and clean private rooms. Centre only, no home visits, because a session needs a table, equipment and disinfection between clients.",
   "includes": [
    "Relaxing, Swedish or deep tissue massage",
    "Natural oils and fresh towels for every session",
    "A private room with a massage table",
    "A male or female therapist, your choice",
    "30, 60 or 90 minutes",
    "Full disinfection between sessions"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Choose the area, the type of massage and the length, and say if you prefer a female therapist."
    },
    {
     "t": "We confirm the centre",
     "d": "We pick a nearby centre and send you its name, address and the full session price."
    },
    {
     "t": "You arrive",
     "d": "Ten minutes before your slot; reception is expecting you."
    },
    {
     "t": "The session",
     "d": "The therapist asks where it hurts and adjusts pressure as you ask."
    },
    {
     "t": "You pay",
     "d": "Payment at the centre after the session, nothing above what we agreed."
    }
   ],
   "price": "The booking is free: you pay us nothing. The session itself is 45 minutes at a partner centre, from $40 with the table, room and supplies, paid at the centre. Longer sessions and specialities such as hot stone or sports massage are priced by the centre before booking. There is no home visit: the work is at partner centres only.",
   "areas_note": "Partner centres are across greater Beirut. We suggest the closest one to your area.",
   "faq": [
    {
     "q": "Do you come to my home?",
     "a": "No. Massage is centre only, because a session needs a table, a prepared room and full disinfection between clients."
    },
    {
     "q": "Are there female therapists?",
     "a": "There are both. If you prefer a female therapist, write it in the request and we pick a centre with one free at your time."
    },
    {
     "q": "Do I need to book ahead?",
     "a": "Yes, rooms are booked. We confirm the slot with the centre before you go and send you the address and time."
    },
    {
     "q": "What do I wear?",
     "a": "The centre provides clean session clothing. You undress to your comfort level under the therapist's guidance, and privacy is respected."
    },
    {
     "q": "Can I cancel or change?",
     "a": "You can change or cancel before the slot. If you do not show up, the centre applies its policy, which we tell you before booking."
    },
    {
     "q": "Is the price per person?",
     "a": "Yes, one session for one person. Couples sessions are booked as two sessions."
    }
   ]
  }
 },
 "nursing": {
  "ar": {
   "intro": "ممرض أو ممرضة بتوصل عالبيت لرعاية مريض أو مسنّ: قياس ضغط وسكري، إعطاء حقن، غيار جروح، ومرافقة للمستشفى. الرعاية بتتم بأمان وبإشراف، والممرض بيوثّق كل زيارة.",
   "includes": [
    "قياس الضغط والسكري والحرارة",
    "إعطاء حقن وإبر حسب وصفة الطبيب",
    "غيار جروح وضمادات وعناية بجروح العمليات",
    "رعاية مسنّين: نظافة شخصية، أدوية، تنقّل داخل البيت",
    "مرافقة للمستشفى أو للعيادة",
    "تقرير بسيط عن حالة المريض بعد كل زيارة"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "اكتب عمر المريض وحالته وشو لازم ينعمل، وارفع صورة الوصفة إذا في."
    },
    {
     "t": "منأكد",
     "d": "منختار ممرض/ة حسب الحالة ومنأكد الموعد ونوع الشفت."
    },
    {
     "t": "بتوصل",
     "d": "بتوصل بالوقت ومعه/ا معدات القياس والتعقيم."
    },
    {
     "t": "الرعاية",
     "d": "بتنعمل الخدمة المطلوبة وبيتوثّق كل شي، والأهل بيوصلهم ملخّص."
    },
    {
     "t": "بتدفع",
     "d": "الدفع بعد الشفت، والسعر النهائي بيحدده المكتب قبل البدء."
    }
   ],
   "price": "السعر بيغطي زيارة ممرضة قصيرة. الرعاية الطويلة والشفتات (8 أو 12 ساعة) والرعاية المتواصلة لعدة أيام بتنحسب حسب الحالة وبتتحدد معك قبل البدء. الأدوية والمستلزمات الطبية وأجر الطبيب مش مشمولة.",
   "areas_note": "بيروت وضواحيها. للمناطق البعيدة منأكد توفر الممرض قبل ما نلتزم.",
   "faq": [
    {
     "q": "الممرض مجاز؟",
     "a": "الممرضين اللي منشتغل معهم بيمروا على تحقّق من الشهادات والخبرة قبل ما ينزلوا عالشغل، والملف بيبيّن إذا كان مقبول."
    },
    {
     "q": "بيعطوا حقن؟",
     "a": "نعم، إذا في وصفة من الطبيب. منطلب صورة الوصفة قبل الزيارة، وما منعطي أي دواء بدونها."
    },
    {
     "q": "في شفت ليلي؟",
     "a": "في، وبيتناسب مع رعاية المسنّين وحالات ما بعد العمليات. اطلب الشفت اللي بدك ياه ومنأكد التوفر."
    },
    {
     "q": "بتقعدوا مع مريض الزهايمر؟",
     "a": "نعم، الرعاية بتشمل المرافقة والتنقّل داخل البيت والأدوية، حسب ما بتحدده العيلة بالطلب."
    },
    {
     "q": "بتواكبوا المريض عالمستشفى؟",
     "a": "نعم، في مرافقة للمستشفى أو للعيادة. حدّد التاريخ والوقت بالمستشفى بالطلب."
    },
    {
     "q": "شو بيصير إذا الحالة تدهورت؟",
     "a": "الممرض بيتصرّف حسب الأصول وبيبلّغ الأهل فوراً. الرعاية المنزلية مش بديل عن الطوارئ، وبالحالات الحرجة لازم المستشفى."
    }
   ]
  },
  "en": {
   "intro": "A nurse comes to the home to care for a patient or an elderly person: blood pressure and sugar checks, injections, wound dressing, and hospital accompaniment. Care is delivered safely and every visit is documented.",
   "includes": [
    "Blood pressure, blood sugar and temperature checks",
    "Injections per the doctor's prescription",
    "Wound dressing and post-operative care",
    "Elderly care: personal hygiene, medication, moving around the home",
    "Accompaniment to hospital or clinic",
    "A short report on the patient after each visit"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Tell us the patient's age and condition and what is needed, and upload the prescription if there is one."
    },
    {
     "t": "We confirm",
     "d": "We match a nurse to the case and confirm the visit and shift type."
    },
    {
     "t": "They arrive",
     "d": "On time, with measuring and sterilising equipment."
    },
    {
     "t": "The care",
     "d": "The requested care is given and documented, and the family gets a summary."
    },
    {
     "t": "You pay",
     "d": "Payment after the shift; the final price is set by the office before it starts."
    }
   ],
   "price": "The price covers a short nurse visit. Long care, shifts (8 or 12 hours) and continuous care over several days are quoted per case and agreed with you before starting. Medication, medical supplies and the doctor's fee are not included.",
   "areas_note": "Beirut and its suburbs. For distant areas we confirm a nurse is available before committing.",
   "faq": [
    {
     "q": "Is the nurse licensed?",
     "a": "Nurses we work with are checked for certificates and experience before taking jobs, and the file shows whether they are approved."
    },
    {
     "q": "Do they give injections?",
     "a": "Yes, with a doctor's prescription. We ask for a photo of it before the visit and never administer without one."
    },
    {
     "q": "Is there a night shift?",
     "a": "Yes, for elderly care and post-operative cases. Ask for the shift you need and we confirm availability."
    },
    {
     "q": "Do you stay with an Alzheimer's patient?",
     "a": "Yes. Care covers companionship, moving around the home and medication, as the family sets out in the request."
    },
    {
     "q": "Can they accompany a patient to hospital?",
     "a": "Yes. Give the date, time and hospital in the request."
    },
    {
     "q": "What if the condition worsens?",
     "a": "The nurse acts correctly and informs the family immediately. Home care is not a substitute for emergency care, and critical cases belong in hospital."
    }
   ]
  }
 },
 "maintenance": {
  "ar": {
   "intro": "فني كهرباء أو سباكة أو تكييف بيوصل عالبيت أو المكتب، بيفحص المشكلة وبيصلّحها، وبيقولك السعر قبل ما يبلّش. إذا المشكلة بدها قطعة غيار، منخبرك بالسعر قبل ما نجيبه.",
   "includes": [
    "كهرباء: قواطع، مقابس، إضاءة، تماس",
    "سباكة: تسريبات، سيفونات، خلاطات، انسداد",
    "تكييف: تنظيف، تعبئة غاز، صيانة دورية",
    "نجارة خفيفة وتركيب أثاث",
    "فحص المشكلة وتشخيص واضح قبل التصليح",
    "قطع الغيار بسعر متفق عليه قبل الشراء"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "اكتب المشكلة وصوّرها إذا بتقدر، وحدّد المنطقة والوقت."
    },
    {
     "t": "منأكد",
     "d": "منختار فني حسب نوع المشكلة ومنأكد الزيارة."
    },
    {
     "t": "الفحص",
     "d": "الفني بيفحص ويقولك شو لازم يتصلّح وقديش."
    },
    {
     "t": "التصليح",
     "d": "بيبلّش بعد موافقتك، وإذا طلعت مشكلة تانية بيوقف ويسألك."
    },
    {
     "t": "بتدفع",
     "d": "الدفع بعد ما تشوف المشكلة محلولة."
    }
   ],
   "price": "السعر بيغطي زيارة الفني وشغل صغير (فحص، تعديل، تصليح سريع). قطع الغيار والشغل الكبير متل التمديدات أو تبديل جهاز بيتحدد سعرهم بعد الفحص وبموافقتك قبل ما يبلّش أي شغل زيادة.",
   "areas_note": "كل مناطق بيروت. للطوارئ الكهربائية أو تسريب مي، اكتب «مستعجل» بالطلب.",
   "faq": [
    {
     "q": "الزيارة بتشمل التصليح أو بس الفحص؟",
     "a": "الزيارة بتغطي الفحص والتشخيص. التصليح بيتحدد سعره بعد الفحص، وبتوافق قبل ما يبلّش."
    },
    {
     "q": "مين بيجيب قطع الغيار؟",
     "a": "الفني بيجيبها وبيعطيك سعرها قبل الشراء. إذا عندك القطعة، بيستخدمها."
    },
    {
     "q": "الفني كهربائي مجاز؟",
     "a": "الفنيين بيمروا على تحقّق من الخبرة قبل ما ينزلوا عالشغل. للأعمال اللي بدها ترخيص رسمي، منخبرك قبل ما نلتزم."
    },
    {
     "q": "بتنظفوا التكييف وبتعبوا غاز؟",
     "a": "نعم، تنظيف كامل وتعبئة غاز وصيانة دورية. الغاز بينحسب حسب النوع والكمية."
    },
    {
     "q": "إذا المشكلة كبيرة وبدها تبديل؟",
     "a": "الفني بيشرح الخيارات والسعر قبل أي شغل. ما في أي التزام من طرفك قبل موافقتك."
    },
    {
     "q": "بتشتغلوا نهار الأحد؟",
     "a": "في زيارات نهار الأحد والطوارئ، وبتنحسب حسب الوقت. اطلب ومنأكد معك."
    }
   ]
  },
  "en": {
   "intro": "An electrician, plumber or AC technician comes to your home or office, finds the problem, fixes it, and tells you the price before starting. If a part is needed, you hear the price before we buy it.",
   "includes": [
    "Electrical: breakers, sockets, lighting, shorts",
    "Plumbing: leaks, cisterns, mixers, blockages",
    "AC: cleaning, gas refill, periodic servicing",
    "Light carpentry and furniture assembly",
    "Diagnosis before any repair",
    "Spare parts at a price agreed before purchase"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Describe the problem, photograph it if you can, and give the area and time."
    },
    {
     "t": "We confirm",
     "d": "We match a technician to the problem and confirm the visit."
    },
    {
     "t": "Diagnosis",
     "d": "He checks it and tells you what needs doing and what it costs."
    },
    {
     "t": "The repair",
     "d": "He starts after you agree. If he finds a second problem he stops and asks."
    },
    {
     "t": "You pay",
     "d": "Payment once you see the problem solved."
    }
   ],
   "price": "The price covers the technician's call-out and a small job (a check, an adjustment, a quick repair). Parts and larger work such as new wiring or replacing a unit are priced after the inspection, with your agreement before any extra work starts.",
   "areas_note": "All Beirut areas. For an electrical emergency or a water leak, mark the request as urgent.",
   "faq": [
    {
     "q": "Does the visit include the repair or only the check?",
     "a": "The visit covers diagnosis. The repair is priced after it and you agree before work starts."
    },
    {
     "q": "Who buys the parts?",
     "a": "The technician does, and gives you the price before buying. If you already have the part, he uses it."
    },
    {
     "q": "Is the electrician licensed?",
     "a": "Technicians are checked for experience before taking jobs. For work that needs an official permit we tell you before committing."
    },
    {
     "q": "Do you clean ACs and refill gas?",
     "a": "Yes, full cleaning, gas refill and periodic servicing. Gas is charged by type and quantity."
    },
    {
     "q": "What if the problem needs a replacement?",
     "a": "He explains the options and the price before any work. You are not committed to anything before you agree."
    },
    {
     "q": "Do you work on Sundays?",
     "a": "Sunday visits and emergencies are available and priced by time. Ask and we confirm."
    }
   ]
  }
 },
 "logistics": {
  "ar": {
   "intro": "توصيل أغراض ووثائق وطلبات بين مناطق بيروت وضواحيها. بتطلب، منستلم من العنوان، وبنوصّل للمستلم مع تأكيد لما يوصل. التوصيلة بتتتبّع من أول ما تنزل لعند ما توصل.",
   "includes": [
    "استلام من بيت أو مكتب أو محل",
    "توصيل داخل بيروت وضواحيها",
    "وثائق وأوراق ومغلفات",
    "طرود صغيرة ومتوسطة",
    "تأكيد التسليم للمستلم",
    "متابعة الطلب من التطبيق"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "حدّد عنوان الاستلام والتسليم، واكتب شو الغرض ووزنه التقريبي."
    },
    {
     "t": "منأكد",
     "d": "منعطيك السعر والوقت المتوقع قبل ما ينزل السواق."
    },
    {
     "t": "الاستلام",
     "d": "السواق بيستلم من العنوان وبيفحص الغرض قدّامك."
    },
    {
     "t": "التوصيل",
     "d": "بيوصّل للمستلم وبيتأكد إنه استلم، وبتوصلك الحالة بالتطبيق."
    },
    {
     "t": "بتدفع",
     "d": "الدفع بعد التسليم، والسعر النهائي بيحدده المكتب قبل الاستلام."
    }
   ],
   "price": "السعر بيغطي توصيلة قصيرة داخل بيروت: استلام من عنوان وتوصيل لعنوان تاني. المناطق البعيدة، الأوزان الكبيرة، الانتظار، والتوصيل المستعجل بيتحدد سعرهم قبل الاستلام وبتوافق عليهم.",
   "areas_note": "بيروت وضواحيها. للتوصيل بين المدن، اختار «منطقة تانية» واكتب المدينة بالتفاصيل ومنعطيك سعر.",
   "faq": [
    {
     "q": "شو أقصى وزن للطرد؟",
     "a": "التوصيل العادي للأغراض الصغيرة والمتوسطة. إذا الغرض كبير أو تقيل، اكتب الوزن بالطلب ومنعطيك سعر خاص."
    },
    {
     "q": "بتوصلوا برّا بيروت؟",
     "a": "نعم، بس السعر بيتغير حسب المسافة. حدّد المدينة أو المنطقة ومنعطيك السعر قبل ما تطلب."
    },
    {
     "q": "قديش بياخد الوقت؟",
     "a": "داخل بيروت عادة نفس النهار. المناطق البعيدة والزحمة بتأخّر، ومنعطيك وقت متوقع وقت الطلب."
    },
    {
     "q": "الغرض مأمّن؟",
     "a": "الأغراض الثمينة أو القابلة للكسر لازم تنذكر بالطلب، ومنخبرك بشروط التأمين قبل ما نستلم."
    },
    {
     "q": "الدفع كاش أو أونلاين؟",
     "a": "الاتنين متاحين. إذا بدك الدفع عند التسليم، اختارها بالطلب."
    },
    {
     "q": "بقدر أتابع التوصيلة؟",
     "a": "نعم، من التطبيق بتشوف حالة الطلب من الاستلام للتسليم، وبيوصلك تأكيد لما يوصل."
    }
   ]
  },
  "en": {
   "intro": "Delivery of items, documents and orders across Beirut and its suburbs. You request, we collect from the address and hand it to the recipient with confirmation on arrival. The delivery is tracked from pickup to door.",
   "includes": [
    "Pickup from home, office or shop",
    "Delivery inside Beirut and the suburbs",
    "Documents and envelopes",
    "Small and medium parcels",
    "Confirmation from the recipient",
    "Live status in the app"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Give the pickup and drop-off addresses, and say what it is and roughly how heavy."
    },
    {
     "t": "We confirm",
     "d": "You get the price and the expected time before a driver sets off."
    },
    {
     "t": "Pickup",
     "d": "The driver collects from the address and checks the item with you."
    },
    {
     "t": "Delivery",
     "d": "He hands it to the recipient, confirms receipt, and the app updates."
    },
    {
     "t": "You pay",
     "d": "Payment after delivery; the final price is set by the office before pickup."
    }
   ],
   "price": "The price covers a short delivery inside Beirut: one pickup and one drop. Distant areas, heavy items, waiting time and urgent deliveries are priced before pickup and you agree first.",
   "areas_note": "Beirut and the suburbs. For intercity delivery, choose \"other area\", write the city in the details and we quote you.",
   "faq": [
    {
     "q": "What is the maximum weight?",
     "a": "Standard delivery covers small and medium items. For anything large or heavy, give the weight in the request and we quote separately."
    },
    {
     "q": "Do you deliver outside Beirut?",
     "a": "Yes, priced by distance. Give the city or area and we tell you the price before you order."
    },
    {
     "q": "How long does it take?",
     "a": "Inside Beirut usually the same day. Distant areas and traffic add time, and you get an estimate when you request."
    },
    {
     "q": "Is the item insured?",
     "a": "Valuable or fragile items must be stated in the request, and we tell you the insurance terms before pickup."
    },
    {
     "q": "Cash or online payment?",
     "a": "Both. If you want to pay on delivery, choose that in the request."
    },
    {
     "q": "Can I follow the delivery?",
     "a": "Yes, the app shows the status from pickup to delivery and confirms when it arrives."
    }
   ]
  }
 },
 "restaurants": {
  "ar": {
   "intro": "حجز طاولة بمطعم ببيروت، بدون ما تدقّ وتستنى عالخط. بتقول لنا عدد الأشخاص والوقت والمناسبة، ومنحجز وبنأكدلك الحجز بالمطعم، والخدمة مجانية عليك.",
   "includes": [
    "اختيار مطعم حسب المطبخ والمنطقة والميزانية",
    "حجز طاولة لعدد الأشخاص اللي بدك ياه",
    "مناسبات: عيد ميلاد، عشاء عمل، عرس",
    "طلبات خاصة: تراس، طاولة هادية، كيك",
    "تأكيد الحجز من المطعم ومنعناه لك",
    "متابعة إذا تغيّر العدد أو الوقت"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "اكتب عدد الأشخاص والوقت والمنطقة وأي طلب خاص."
    },
    {
     "t": "منقترح",
     "d": "منقترح عليك مطعم مناسب ومنأكد الطاولة معه."
    },
    {
     "t": "منأكدلك",
     "d": "بتوصلك تفاصيل الحجز: المطعم، العنوان، الوقت، اسم الحجز."
    },
    {
     "t": "بتمشي",
     "d": "بتوصل عالمطعم وبتذكر اسم الحجز، والطاولة بتكون محجوزة."
    },
    {
     "t": "بتدفع",
     "d": "بتدفع للمطعم على الأكل بس. الحجز مجاني عليك، وعمولتنا بتتّرتب مع المطعم."
    }
   ],
   "price": "الحجز مجاني: ما بتدفعي شي لبيرانا. الأكل بيندفع للمطعم عالطاولة، وعمولتنا بتتّرتب مع المطعم مش معك. وإذا في حد أدنى للاستهلاك أو مناسبة خاصة، منخبرك قبل ما نأكد.",
   "areas_note": "مطاعم ببيروت الكبرى. إذا بدك منطقة معينة أو مطبخ معين، اكتبه بالطلب.",
   "faq": [
    {
     "q": "شو بتاخدوا على الحجز؟",
     "a": "ولا شي منك. الحجز مجاني، وعمولتنا بتتّرتب مع المطعم على ترتيب الطاولة. حساب الأكل بيندفع للمطعم عالطاولة."
    },
    {
     "q": "كيف بعرف إنه الحجز تأكّد؟",
     "a": "بيوصلك تأكيد فيه اسم المطعم والعنوان والوقت واسم الحجز. ما بتحرّك عالمطعم قبل ما يوصلك."
    },
    {
     "q": "إذا تأخرت عن الموعد؟",
     "a": "خبّرنا ومنبلّغ المطعم. عادة بيحفظوا الطاولة فترة، وإذا التأخير طويل منأكدلك إذا الطاولة بعدها متاحة."
    },
    {
     "q": "بتقدروا تحجزوا لمجموعة كبيرة؟",
     "a": "نعم، للمجموعات والمناسبات. اكتب العدد والمناسبة ومنأكد مع المطعم الشروط والحد الأدنى إذا في."
    },
    {
     "q": "بتختاروا المطعم عني؟",
     "a": "إذا بدك، منقترح حسب المطبخ والمنطقة والميزانية. وإذا عندك مطعم بالبال، اكتب اسمه ومنحجز فيه."
    },
    {
     "q": "في إلغاء؟",
     "a": "نعم، بلّغنا ومنلغّي الحجز مع المطعم. إذا في شرط إلغاء خاص للمناسبات، منخبرك فيه قبل التأكيد."
    }
   ]
  },
  "en": {
   "intro": "A restaurant table in Beirut without calling and waiting on hold. Tell us the party size, time and occasion, we book and confirm with the restaurant, and the service costs you nothing.",
   "includes": [
    "A restaurant picked by cuisine, area and budget",
    "A table for the party size you need",
    "Occasions: birthday, business dinner, wedding",
    "Special requests: terrace, quiet table, cake",
    "Confirmation from the restaurant, passed to you",
    "Changes to the headcount or time handled for you"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Give the party size, time, area and any special request."
    },
    {
     "t": "We suggest",
     "d": "We propose a restaurant and secure the table with them."
    },
    {
     "t": "We confirm",
     "d": "You get the booking details: restaurant, address, time, name on the booking."
    },
    {
     "t": "You go",
     "d": "You arrive and give the booking name; the table is held."
    },
    {
     "t": "You pay",
     "d": "You pay the restaurant for the food only. The booking is free to you, and our commission is arranged with the restaurant."
    }
   ],
   "price": "The booking is free: you pay us nothing. The food is paid to the restaurant at the table, and our commission is arranged with the restaurant, not with you. If there is a minimum spend or a special-event condition, we tell you before confirming.",
   "areas_note": "Restaurants across greater Beirut. If you want a specific area or cuisine, put it in the request.",
   "faq": [
    {
     "q": "What do you charge for the booking?",
     "a": "Nothing from you. The booking is free, and our commission is arranged with the restaurant for securing the table. The food bill is paid to the restaurant at the table."
    },
    {
     "q": "How do I know it is confirmed?",
     "a": "You get a confirmation with the restaurant name, address, time and booking name. Do not head out before it arrives."
    },
    {
     "q": "What if I am late?",
     "a": "Tell us and we inform the restaurant. Tables are usually held for a while; for a long delay we check whether it is still available."
    },
    {
     "q": "Can you book for a large group?",
     "a": "Yes, for groups and occasions. Give the number and the occasion and we confirm the terms and any minimum spend."
    },
    {
     "q": "Will you choose the restaurant for me?",
     "a": "If you want, we suggest by cuisine, area and budget. If you have one in mind, name it and we book there."
    },
    {
     "q": "Can I cancel?",
     "a": "Yes, tell us and we cancel with the restaurant. If a special-event cancellation term applies, we tell you before confirming."
    }
   ]
  }
 },
 "cars": {
  "ar": {
   "intro": "تأجير سيارات بسواقة ذاتية، من سيارة اقتصادية لعيلية، مع تأمين وصيانة. السيارة بتوصلك نظيفة ومفحوصة، وبتقدر ترجّعها بنفس المكان أو بالمطار.",
   "includes": [
    "سيارات اقتصادية وعائلية وSUV",
    "تأمين ضد الغير مع خيار التأمين الشامل",
    "صيانة ومساعدة على الطريق",
    "كيلومترات محددة يومياً حسب الفئة",
    "تسليم واستلام بالمطار أو عندك",
    "سيارة نظيفة ومفحوصة قبل كل تسليم"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "حدّد التاريخ وعدد الأيام ونوع السيارة إذا بتفضّل."
    },
    {
     "t": "منأكد",
     "d": "منعطيك الفئة المتاحة والسعر الكامل مع التأمين والكيلومترات."
    },
    {
     "t": "المستندات",
     "d": "رخصة سواقة سارية وهوية أو إقامة، وبعض الفئات بتطلب بطاقة أو ودّيعة."
    },
    {
     "t": "التسليم",
     "d": "بتستلم السيارة مع فحص مشترك للخدوش والبنزين."
    },
    {
     "t": "الإرجاع",
     "d": "بترجّعها بنفس مستوى البنزين، وبتدفع الفرق إذا في كيلومترات زيادة."
    }
   ],
   "price": "السعر بيغطي يوم تأجير لسيارة سواقة ذاتية مع التأمين الأساسي والكيلومترات المتفوق عليها. السيارة مع سائق بتبلّش من $66/يوم. البنزين، التوصيل لعندك، التأمين الشامل، والكفالة أو التأمين عالبطاقة بيتنذكروا قبل الحجز.",
   "areas_note": "الاستلام والتسليم ببيروت ومطار رفيق الحريري. للمناطق البعيدة منأكد قبل الحجز.",
   "faq": [
    {
     "q": "شو لازم آخد معي؟",
     "a": "رخصة سواقة سارية، هوية أو إقامة، وبطاقة للضمان. بعض الفئات بتطلب ودّيعة مستردة."
    },
    {
     "q": "كم العمر المطلوب؟",
     "a": "عادة 23 سنة أو أكتر مع رخصة سنة على الأقل. الفئات الغالية والSUV بيطلبوا عمر أكبر."
    },
    {
     "q": "في تأمين؟",
     "a": "التأمين الأساسي ضد الغير مشمول، والتأمين الشامل اختياري وبيتنحسب معك قبل الحجز."
    },
    {
     "q": "البنزين عليّ؟",
     "a": "بتستلم السيارة بمستوى بنزين معين وبترجّعها بنفس المستوى. الفرق بينحسب عند الإرجاع."
    },
    {
     "q": "بتسلّموا بالمطار؟",
     "a": "نعم، تسليم واستلام بمطار رفيق الحريري. حدّد رقم الرحلة بالطلب."
    },
    {
     "q": "إذا تعطّلت السيارة؟",
     "a": "في مساعدة على الطريق وتبديل سيارة حسب التوفر. منعطيك رقم التواصل مع التسليم."
    }
   ]
  },
  "en": {
   "intro": "Self-drive car rental, from an economy car to a family SUV, with insurance and maintenance. The car arrives clean and checked, and you can return it where you took it or at the airport.",
   "includes": [
    "Economy, family and SUV classes",
    "Third-party insurance with an optional full cover",
    "Maintenance and roadside assistance",
    "A daily mileage allowance by class",
    "Airport or doorstep pickup and return",
    "A clean, checked car before every handover"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Give the dates, the number of days and the class if you have a preference."
    },
    {
     "t": "We confirm",
     "d": "You get the available class and the full price with insurance and mileage."
    },
    {
     "t": "Documents",
     "d": "A valid driving licence and an ID or residency; some classes ask for a card or a deposit."
    },
    {
     "t": "Handover",
     "d": "You take the car after a joint check of scratches and fuel."
    },
    {
     "t": "Return",
     "d": "Return it at the same fuel level and pay for any extra mileage."
    }
   ],
   "price": "The price covers one day of self-drive rental with basic insurance and the included mileage. The same car with a driver starts at $66/day. Fuel, delivery to your address, full cover and any card guarantee or deposit are stated before booking.",
   "areas_note": "Pickup and return in Beirut and at Rafic Hariri airport. For distant areas we confirm before booking.",
   "faq": [
    {
     "q": "What do I need to bring?",
     "a": "A valid driving licence, an ID or residency, and a card for the guarantee. Some classes ask for a refundable deposit."
    },
    {
     "q": "What is the minimum age?",
     "a": "Usually 23 with a licence held at least a year. Premium classes and SUVs ask for a higher age."
    },
    {
     "q": "Is insurance included?",
     "a": "Basic third-party insurance is included. Full cover is optional and priced with you before booking."
    },
    {
     "q": "Is fuel on me?",
     "a": "You get the car at a set fuel level and return it at the same. Any difference is settled on return."
    },
    {
     "q": "Do you deliver to the airport?",
     "a": "Yes, pickup and return at Rafic Hariri airport. Give your flight number in the request."
    },
    {
     "q": "What if the car breaks down?",
     "a": "Roadside assistance and a replacement subject to availability. You get a contact number at handover."
    }
   ]
  }
 },
 "hospital": {
  "ar": {
   "intro": "حجز موعد بمستشفى أو عيادة، أو ترتيب دخول للمستشفى، بدون ما تلفّ عالخطوط. منعرفك بالمستشفيات المتاحة والمواعيد، ومنأكدلك الموعد باسمك، والخدمة مجانية عليك.",
   "includes": [
    "حجز موعد عيادة عند اختصاصي",
    "ترتيب دخول مستشفى للعمليات أو العلاج",
    "تأكيد الموعد من المستشفى",
    "تذكير بالموعد والمستندات المطلوبة",
    "متابعة إذا بدك تأجيل أو تغيير",
    "تنسيق مع التأمين إذا عندك تغطية"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "اكتب الاختصاص أو اسم المستشفى، والعمر، وشو المشكلة بشكل عام."
    },
    {
     "t": "منأكد",
     "d": "منشوف المواعيد المتاحة ومنأكد أقربها مع المستشفى."
    },
    {
     "t": "منأكدلك",
     "d": "بتوصلك تفاصيل الموعد: المستشفى، الطبيب، الوقت، رقم الحجز."
    },
    {
     "t": "بتوصل",
     "d": "بتاخد معك الهوية والتأمين والتقارير القديمة."
    },
    {
     "t": "بتدفع",
     "d": "بتدفع للمستشفى أو العيادة حسب تعرفته. الحجز مجاني عليك."
    }
   ],
   "price": "الحجز مجاني: ما بتدفعي شي لبيرانا. أجر الطبيب بيندفع بالعيادة، وحساب المستشفى بيندفع للمستشفى مباشرة حسب تعرفته وتغطية التأمين، وعمولتنا بتتّرتب مع المستشفى. وإذا في دفعة أولية، منخبرك قبل ما نأكد.",
   "areas_note": "مستشفيات وعيادات ببيروت الكبرى. إذا بدك مستشفى معين، اكتب اسمه بالطلب.",
   "faq": [
    {
     "q": "بتحجزوا عند أي مستشفى؟",
     "a": "منشتغل مع مستشفيات وعيادات ببيروت الكبرى. إذا بدك مستشفى معين، اكتب اسمه ومنأكد إذا في موعد."
    },
    {
     "q": "بتساعدوا بدخول المستشفى؟",
     "a": "نعم، منرتّب الدخول ومنخبرك بالمستندات والدفعة الأولية المطلوبة قبل اليوم."
    },
    {
     "q": "في تغطية تأمين؟",
     "a": "إذا عندك تأمين، خبّرنا ورقم البطاقة ومنسّق مع المستشفى. الموافقة المسبقة بتوفر عليك وقت."
    },
    {
     "q": "الحالات الطارئة؟",
     "a": "الحالات الطارئة ما بتنطر. اتصل بالطوارئ أو روح عالمستشفى فوراً؛ الحجز للمواعيد والترتيب المسبق."
    },
    {
     "q": "بقدر أأجّل الموعد؟",
     "a": "نعم، بلّغنا ومنغيّر الموعد مع المستشفى حسب المتاح."
    },
    {
     "q": "السعر؟",
     "a": "الحجز مجاني عليك. أجر الطبيب وحساب المستشفى بيندفعوا للمستشفى أو العيادة على تعرفتهم، وعمولتنا بتتّرتب معهم. ومنخبرك قبل التأكيد إذا في دفعة أولية."
    }
   ]
  },
  "en": {
   "intro": "Book a hospital or clinic appointment, or arrange an admission, without working through phone lines. We check what is available and confirm the appointment under your name, and the service is free to you.",
   "includes": [
    "A specialist clinic appointment",
    "Arranging a hospital admission for surgery or treatment",
    "Confirmation from the hospital",
    "A reminder with the documents you need",
    "Help rescheduling",
    "Coordination with your insurer if you are covered"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Give the speciality or hospital, the age, and broadly what the problem is."
    },
    {
     "t": "We check",
     "d": "We look at available slots and secure the earliest with the hospital."
    },
    {
     "t": "We confirm",
     "d": "You get the hospital, doctor, time and booking reference."
    },
    {
     "t": "You go",
     "d": "Bring your ID, insurance card and previous reports."
    },
    {
     "t": "You pay",
     "d": "You pay the hospital or clinic at its own rates. The booking is free to you."
    }
   ],
   "price": "The booking is free: you pay us nothing. The doctor's fee is paid at the clinic, and the hospital bill is paid to the hospital directly at its rates and per your insurance cover; our commission is arranged with the hospital. If there is an admission deposit, we tell you before confirming.",
   "areas_note": "Hospitals and clinics across greater Beirut. If you want a specific hospital, name it in the request.",
   "faq": [
    {
     "q": "Which hospitals can you book?",
     "a": "We work with hospitals and clinics across greater Beirut. Name one and we check whether a slot exists."
    },
    {
     "q": "Can you help with an admission?",
     "a": "Yes, we arrange it and tell you the documents and deposit needed before the day."
    },
    {
     "q": "Does insurance work?",
     "a": "If you are insured, tell us and give the card number and we coordinate with the hospital. Prior approval saves you time."
    },
    {
     "q": "What about emergencies?",
     "a": "Emergencies do not wait. Call the emergency line or go straight to hospital; this service is for appointments and planned admissions."
    },
    {
     "q": "Can I move my appointment?",
     "a": "Yes, tell us and we reschedule with the hospital subject to availability."
    },
    {
     "q": "What does it cost?",
     "a": "The booking is free to you. The doctor's fee and the hospital bill are paid to the hospital or clinic at their rates, and our commission is arranged with them. We tell you before confirming if a deposit applies."
    }
   ]
  }
 },
 "tourism": {
  "ar": {
   "intro": "رحلات وزيارات داخل لبنان: جعيتا، بعلبك، جبيل، دير القمر، وزيارات دينية وثقافية. منرتّب النقل والمرشد والبرنامج، وبتعرف شو رح تشوف وقديش بتدفع قبل ما تحجز.",
   "includes": [
    "رحلات يوم واحد من بيروت",
    "زيارات ثقافية وأثرية ودينية",
    "نقل مريح مع سواق",
    "مرشد سياحي إذا طلبت",
    "برنامج واضح بالساعات والمحطات",
    "مجموعات صغيرة أو رحلة خاصة"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "اختار الوجهة أو خلّينا نقترح، وحدّد التاريخ وعدد الأشخاص."
    },
    {
     "t": "منرتّب",
     "d": "منعطيك البرنامج الكامل والسعر لكل شخص."
    },
    {
     "t": "منأكد",
     "d": "منحجز النقل والمرشد ومنبعتلك نقطة التجمع والوقت."
    },
    {
     "t": "الرحلة",
     "d": "بتمشي عالبرنامج مع وقت كافي بكل محطة."
    },
    {
     "t": "بتدفع",
     "d": "الدفع قبل الرحلة أو حسب الاتفاق، وما في مبالغ زيادة عالبرنامج."
    }
   ],
   "price": "السعر بيغطي النقل والبرنامج لكل شخص. الدخوليات على المواقع والمعالم بتنحسب منفصل، والأكل والمرشد إذا ما كانوا ضمن البرنامج بيتنذكروا بالسعر قبل التأكيد.",
   "areas_note": "الانطلاق من بيروت. للانطلاق من منطقة تانية، اكتبها بالطلب ومنعدّل السعر.",
   "faq": [
    {
     "q": "النقل مشمول؟",
     "a": "نعم، النقل مشمول بسعر الرحلة. الانطلاق من بيروت، وإذا من منطقة تانية منعدّل السعر."
    },
    {
     "q": "في حد أدنى للأشخاص؟",
     "a": "الرحلات الجماعية بتحتاج عدد أدنى، والرحلة الخاصة بتنفّذ بنفس السعر حتى لو كنت لحالك."
    },
    {
     "q": "الدخوليات على مين؟",
     "a": "الدخوليات مش مشمولة وبينذكر سعرها قبل التأكيد."
    },
    {
     "q": "في مرشد؟",
     "a": "المرشد اختياري. إذا بدك مرشد بلغة معينة، اطلبه ومنأكد التوفر."
    },
    {
     "q": "بتنفع مع الأطفال؟",
     "a": "نعم، والبرنامج بيتعدّل مع الأطفال. خبّرنا بأعمارهم."
    },
    {
     "q": "إذا الجو تعب؟",
     "a": "إذا الجو ما بيسمح، منقترح بديل أو منأجّل الرحلة بالاتفاق معك."
    }
   ]
  },
  "en": {
   "intro": "Trips and visits inside Lebanon: Jeita, Baalbek, Byblos, Deir el Qamar, plus cultural and religious visits. We arrange transport, guide and programme, and you know what you will see and what you pay before booking.",
   "includes": [
    "Day trips from Beirut",
    "Cultural, archaeological and religious visits",
    "Comfortable transport with a driver",
    "A guide if you ask for one",
    "A clear programme with times and stops",
    "Small groups or a private trip"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Pick a destination or let us suggest one, and give the date and party size."
    },
    {
     "t": "We plan",
     "d": "You get the full programme and the price per person."
    },
    {
     "t": "We confirm",
     "d": "Transport and guide are booked and you get the meeting point and time."
    },
    {
     "t": "The trip",
     "d": "You follow the programme with enough time at each stop."
    },
    {
     "t": "You pay",
     "d": "Payment before the trip or as agreed, with nothing added beyond the programme."
    }
   ],
   "price": "The price covers transport and the programme per person. Entry tickets to sites and landmarks are separate, and food or a guide, when not part of the programme, are stated in the price before confirming.",
   "areas_note": "Departure from Beirut. To start elsewhere, write it in the request and we adjust the price.",
   "faq": [
    {
     "q": "Is transport included?",
     "a": "Yes, transport is part of the trip price. Departure is from Beirut; starting elsewhere adjusts the price."
    },
    {
     "q": "Is there a minimum group size?",
     "a": "Group trips need a minimum; a private trip runs at its own price even for one person."
    },
    {
     "q": "Who pays entry tickets?",
     "a": "Tickets are not included and their price is stated before confirming."
    },
    {
     "q": "Is a guide included?",
     "a": "A guide is optional. If you want one in a specific language, ask and we confirm availability."
    },
    {
     "q": "Does it work with children?",
     "a": "Yes, and the programme is adjusted. Tell us their ages."
    },
    {
     "q": "What if the weather turns?",
     "a": "If the weather does not allow it, we suggest an alternative or postpone with your agreement."
    }
   ]
  }
 },
 "travel": {
  "ar": {
   "intro": "تذاكر سفر وحجوزات: منقارن الخيارات المتاحة، منحجز، ومنبعتلك التذكرة والمستندات. بتدفع خدمة ثابتة على التذكرة، وسعر التذكرة نفسه بيكون واضح قبل ما تدفع.",
   "includes": [
    "حجز تذاكر طيران",
    "مقارنة الخيارات والمواعيد",
    "حجوزات فندق إذا بدك",
    "متابعة تعديل أو إلغاء",
    "تذكير بموعد الرحلة والمستندات",
    "مساعدة بالوزن الإضافي والاختيار"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "اكتب من وين لوين، التواريخ، وعدد المسافرين."
    },
    {
     "t": "منقارن",
     "d": "منبعتلك الخيارات مع السعر الكامل لكل واحد."
    },
    {
     "t": "منحجز",
     "d": "بعد موافقتك منحجز ومنبعتلك التذكرة."
    },
    {
     "t": "قبل السفر",
     "d": "بيوصلك تذكير بالموعد والمستندات والوزن المسموح."
    },
    {
     "t": "بتدفع",
     "d": "سعر التذكرة مع خدمة ثابتة، والكل بيكون مذكور قبل الحجز."
    }
   ],
   "price": "رسم الخدمة $20 على كل تذكرة، بينذكر قبل الحجز. سعر التذكرة نفسها بيرجع للمشغّل وبيتغيّر حسب الموسم والتوفر، وما منحجز قبل موافقتك عالسعر الكامل. الوزن الزايد واختيار المقعد والخدمات الإضافية بتنحسب منفصل.",
   "areas_note": "الخدمة أونلاين، وما بتحتاج حضور. للمساعدة الشخصية، منقدر نرتب موعد.",
   "faq": [
    {
     "q": "في خدمة على كل تذكرة؟",
     "a": "نعم، خدمة ثابتة بتتحدد وتنذكر قبل الحجز، منفصلة عن سعر التذكرة."
    },
    {
     "q": "بتساعدوا بالفيزا؟",
     "a": "منعطيك المستندات المطلوبة والمعلومات، بس قرار الفيزا بيرجع للسفارة مش إلنا."
    },
    {
     "q": "بقدر أعدّل أو ألغي؟",
     "a": "حسب شروط شركة الطيران على تذكرتك. منتابع التعديل أو الإلغاء ومنخبرك بالرسوم قبل ما نعمل شي."
    },
    {
     "q": "بتوفروا فنادق؟",
     "a": "نعم، منقدر نحجز الفندق مع التذكرة. اطلبها بالطلب."
    },
    {
     "q": "كيف بستلم التذكرة؟",
     "a": "بتوصلك أونلاين مع رقم الحجز، وبتقدر تفتحها من التطبيق."
    },
    {
     "q": "الدفع كيف؟",
     "a": "منخبرك بطرق الدفع المتاحة قبل الحجز، وما بينحجز شي قبل موافقتك."
    }
   ]
  },
  "en": {
   "intro": "Flight tickets and bookings: we compare what is available, book it, and send you the ticket and documents. You pay a fixed service fee per ticket, and the ticket price itself is clear before you pay.",
   "includes": [
    "Flight ticket booking",
    "Comparing options and timings",
    "Hotel booking if you want it",
    "Help with changes and cancellations",
    "A reminder of the flight and the documents",
    "Help with baggage and seat selection"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Give the route, dates and number of travellers."
    },
    {
     "t": "We compare",
     "d": "You get the options with the full price of each."
    },
    {
     "t": "We book",
     "d": "After you agree we book and send the ticket."
    },
    {
     "t": "Before you fly",
     "d": "You get a reminder of the time, documents and baggage allowance."
    },
    {
     "t": "You pay",
     "d": "The ticket price plus a fixed service fee, all stated before booking."
    }
   ],
   "price": "The service fee is $20 per ticket and is stated before booking. The ticket price itself belongs to the airline and moves with season and availability, and we never book before you agree the full price. Extra baggage, seat choice and add-ons are separate.",
   "areas_note": "The service is online and needs no visit. For hands-on help we can arrange an appointment.",
   "faq": [
    {
     "q": "Is there a fee on every ticket?",
     "a": "Yes, a fixed fee, stated before booking and separate from the ticket price."
    },
    {
     "q": "Do you help with visas?",
     "a": "We give you the required documents and information, but the visa decision is the embassy's, not ours."
    },
    {
     "q": "Can I change or cancel?",
     "a": "Per the airline's rules on your ticket. We handle the change or cancellation and tell you the fees before doing anything."
    },
    {
     "q": "Can you book hotels?",
     "a": "Yes, we can book the hotel with the ticket. Ask in the request."
    },
    {
     "q": "How do I get the ticket?",
     "a": "Online, with the booking reference, and you can open it in the app."
    },
    {
     "q": "How do I pay?",
     "a": "We tell you the available payment methods before booking, and nothing is booked before you agree."
    }
   ]
  }
 },
 "cargo": {
  "ar": {
   "intro": "شحن بحري وجوي وبرّي، وتوكيل ملاحي وتخليص. منحسب الحجم والوزن، منعطيك سعر واضح، ومنتابع الشحنة من المصدر لعند التسليم.",
   "includes": [
    "شحن بحري LCL وFCL",
    "شحن جوي للطرود المستعجلة",
    "شحن برّي بين لبنان والدول المجاورة",
    "تخليص جمركي ومستندات",
    "تأمين على الشحنة إذا طلبت",
    "تتبع الشحنة بكل مرحلة"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "اكتب نوع البضاعة، الحجم والوزن، ومن وين لوين."
    },
    {
     "t": "منحسب",
     "d": "منعطيك السعر حسب المتر المكعب أو الوزن مع الجدول الزمني."
    },
    {
     "t": "منرتّب",
     "d": "منجهّز المستندات ومنستلم الشحنة من المصدر."
    },
    {
     "t": "بالطريق",
     "d": "منتابع الشحنة وبنبعتلك تحديث بكل مرحلة."
    },
    {
     "t": "التسليم",
     "d": "منخلّص جمركياً ومنسلّم، وبتدفع حسب الاتفاق."
    }
   ],
   "price": "السعر بيغطي الشحن البحري الجزئي (LCL) للمتر المكعب. التخليص الجمركي والرسوم والتأمين والتوصيل من المرفأ لآخر عنوان بينذكروا بشكل منفصل قبل التأكيد.",
   "areas_note": "من وإلى لبنان. التوصيل داخل لبنان مشمول أو بينحسب حسب المنطقة.",
   "faq": [
    {
     "q": "شو أقل كمية للشحن؟",
     "a": "في شحن جزئي بالمتر المكعب، وبيتناسب مع الشحنات الصغيرة. اكتب الحجم التقريبي ومنعطيك السعر."
    },
    {
     "q": "بتخلّصوا جمركياً؟",
     "a": "نعم، التخليص والرسوم بينذكروا بشكل منفصل بالسعر قبل التأكيد."
    },
    {
     "q": "قديش بتاخد الشحنة؟",
     "a": "بيختلف حسب الطريقة والمسافة. منعطيك جدول زمني تقديري وقت الحجز، وبيتحدّث إذا تأخّر الجمرك."
    },
    {
     "q": "الشحنة مأمّنة؟",
     "a": "التأمين اختياري وبيتنحسب حسب قيمة البضاعة. منخبرك بالشروط قبل الشحن."
    },
    {
     "q": "بقدر أتابع الشحنة؟",
     "a": "نعم، من التطبيق ومنبعتلك تحديث بكل مرحلة."
    },
    {
     "q": "شو المستندات المطلوبة؟",
     "a": "فاتورة، قائمة تعبئة، ومستندات حسب نوع البضاعة. منبعتلك اللائحة كاملة بعد الطلب."
    }
   ]
  },
  "en": {
   "intro": "Sea, air and land freight, plus shipping agency and customs clearance. We calculate volume and weight, give you a clear price, and follow the shipment from origin to delivery.",
   "includes": [
    "Sea freight LCL and FCL",
    "Air freight for urgent parcels",
    "Land freight between Lebanon and neighbouring countries",
    "Customs clearance and documents",
    "Cargo insurance if you ask",
    "Tracking at every stage"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Describe the goods, volume and weight, and the route."
    },
    {
     "t": "We quote",
     "d": "You get a price by cubic metre or by weight, with a timeline."
    },
    {
     "t": "We arrange",
     "d": "Documents are prepared and the cargo collected at origin."
    },
    {
     "t": "In transit",
     "d": "We follow it and send you an update at each stage."
    },
    {
     "t": "Delivery",
     "d": "We clear customs and deliver, and you pay as agreed."
    }
   ],
   "price": "The price covers sea LCL freight per cubic metre. Customs clearance, duties, insurance and delivery from the port to the final address are stated separately before confirming.",
   "areas_note": "To and from Lebanon. Delivery inside Lebanon is included or priced by area.",
   "faq": [
    {
     "q": "What is the minimum shipment?",
     "a": "There is LCL freight by cubic metre, which suits small shipments. Give an approximate volume and we quote."
    },
    {
     "q": "Do you clear customs?",
     "a": "Yes, clearance and duties are stated separately in the price before confirming."
    },
    {
     "q": "How long does it take?",
     "a": "It varies by mode and distance. You get an estimated timeline at booking, updated if customs delays it."
    },
    {
     "q": "Is the cargo insured?",
     "a": "Insurance is optional and priced on the value of the goods. We give you the terms before shipping."
    },
    {
     "q": "Can I track it?",
     "a": "Yes, in the app, and we send an update at each stage."
    },
    {
     "q": "What documents are needed?",
     "a": "An invoice, a packing list, and documents depending on the goods. You get the full list after you request."
    }
   ]
  }
 },
 "models": {
  "ar": {
   "intro": "عارضات أزياء لعروض الأزياء وجلسات التصوير وحفلات العلامات التجارية. منختار العارضة حسب الطلب: الطول، اللبس، نوع العمل، والموقع، ومننسّق كل التفاصيل قبل اليوم.",
   "includes": [
    "عارضات لعروض الأزياء والفاشون شو",
    "جلسات تصوير للعلامات والمتاجر",
    "حضور فعاليّات وإطلاق منتجات",
    "اختيار حسب الطول والمقاسات والخبرة",
    "تصوير القطعة الوحدة بسعر $3 للقطعة",
    "تنسيق مع المصوّر أو منظم الحفل",
    "اتفاق واضح على عدد القطع والاستخدام"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "اكتب نوع العمل، التاريخ، المكان، وعدد القطع أو اللوكات."
    },
    {
     "t": "منقترح",
     "d": "منبعتلك الملفات والصور وسعر القطعة ($3) والعدد."
    },
    {
     "t": "منأكد",
     "d": "بعد اختيارك منأكد الحضور والاتفاق على الاستخدام."
    },
    {
     "t": "اليوم",
     "d": "بتوصل العارضة قبل الموعد ومعه/ا اللبس المتفق عليه."
    },
    {
     "t": "بتدفع",
     "d": "الدفع حسب الاتفاق، وما في استخدام لصور خارج الاتفاق."
    }
   ],
   "price": "السعر $3 لكل قطعة: تصوير القطعة الوحدة مع العارضة. عدد القطع بينحدد قبل اليوم، والاستخدام التجاري للصور أو وقت أطول بيتفق عليه قبل اليوم وبينحسب منفصل. المصوّر والاستوديو مش مشمولين.",
   "areas_note": "بيروت الكبرى. لجلسات برّا بيروت منحسب التنقل قبل التأكيد.",
   "faq": [
    {
     "q": "كيف بتختاروا العارضة؟",
     "a": "حسب نوع العمل والمقاسات والخبرة اللي بتطلبها. منبعتلك الملفات والصور قبل التأكيد."
    },
    {
     "q": "في عارضات للبس معين؟",
     "a": "نعم، حسب المقاسات ونوع اللبس. حدّد المقاس المطلوب بالطلب."
    },
    {
     "q": "شو بالنسبة لاستخدام الصور؟",
     "a": "الاستخدام المتفق عليه بينذكر قبل اليوم. أي استخدام تاني بيحتاج اتفاق منفصل."
    },
    {
     "q": "بتوفروا مصوّر؟",
     "a": "المصور بينحسب منفصل. منقدر ننسّق مع مصوّر إذا طلبت."
    },
    {
     "q": "في عقد؟",
     "a": "نعم، الاتفاق بيحدد عدد القطع والمكان والاستخدام، وبتوقّعه قبل اليوم."
    },
    {
     "q": "إذا العارضة ما حضرت؟",
     "a": "منأكد البديل حسب التوفر ومنخبرك فوراً، وما بتدفع عن حضور ما صار."
    }
   ]
  },
  "en": {
   "intro": "Fashion models for runway shows, photo shoots and brand events. We cast to the brief: height, size, type of work and location, and we coordinate the details before the day.",
   "includes": [
    "Models for runway and fashion shows",
    "Photo shoots for brands and shops",
    "Event and product launch appearances",
    "Casting by height, size and experience",
    "Shooting a garment at $3 per piece",
    "Coordination with your photographer or organiser",
    "A clear agreement on the number of pieces and usage"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Describe the work, the date, the place and how many models."
    },
    {
     "t": "We propose",
     "d": "You get portfolios, photos and a price per model."
    },
    {
     "t": "We confirm",
     "d": "Once you choose, we confirm attendance and the usage terms."
    },
    {
     "t": "On the day",
     "d": "The model arrives ahead of time in the agreed outfit, and you confirm the number of pieces."
    },
    {
     "t": "You pay",
     "d": "$3 per piece, and no use of images outside the agreement."
    }
   ],
   "price": "The price is $3 per piece: shooting one garment with the model. The number of pieces is fixed before the day, and commercial use of the images or a longer session is agreed before the day and priced separately. Photographer and studio are not included.",
   "areas_note": "Greater Beirut. For shoots outside Beirut travel is priced before confirming.",
   "faq": [
    {
     "q": "How do you cast a model?",
     "a": "By the type of work, sizes and experience you need. You get portfolios and photos before confirming."
    },
    {
     "q": "Can you match a specific size?",
     "a": "Yes, subject to availability. Give the size you need in the request."
    },
    {
     "q": "What about image usage?",
     "a": "The agreed usage is written before the day. Any other use needs a separate agreement."
    },
    {
     "q": "Do you provide a photographer?",
     "a": "Photography is separate. We can coordinate one if you ask."
    },
    {
     "q": "Is there a contract?",
     "a": "Yes. It sets the number of pieces, the place and the usage, and is signed before the day."
    },
    {
     "q": "What if a model cannot attend?",
     "a": "We confirm a replacement subject to availability and tell you immediately; you do not pay for an appearance that did not happen."
    }
   ]
  }
 },
 "consult_realestate": {
  "ar": {
   "intro": "استشارة إسكان وعقارات: إيجار، شراء، عقود، ومسائل بين المالك والمستأجر. بتحكي مع مختص بجلسة محددة، وبتطلع بفكرة واضحة عن خطوتك الجاية.",
   "includes": [
    "قراءة عقد إيجار أو بيع قبل التوقيع",
    "تقييم سعر عقار مقارنة بالسوق",
    "حقوق وواجبات المستأجر والمالك",
    "خطوات الشراء والرسوم",
    "نزاعات الإيجار والضمان",
    "نصائح للبحث والتفاوض"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "اختار طريقة الجلسة (هاتف، فيديو، أو بمكان) والمدة."
    },
    {
     "t": "منأكد",
     "d": "منختار المختص ومنأكد الموعد والسعر."
    },
    {
     "t": "الجلسة",
     "d": "بتحكي حالتك وبتاخد رأي وتوجيه واضح."
    },
    {
     "t": "المستندات",
     "d": "إذا في عقد أو ورقة، ابعتا قبل الجلسة ليقرأها المختص."
    },
    {
     "t": "بتدفع",
     "d": "الدفع بعد الجلسة، والسعر بيكون مذكور قبلها."
    }
   ],
   "price": "الاستشارة مجانية: ما بتدفعي شي لبيرانا على الجلسة. شغل العقار نفسه — إيجار، شراء، أو متابعة عقد — بيتقاضى عليه عمولة من الصفقة، وبتنذكر نسبتك قبل أي التزام.",
   "areas_note": "الجلسات أونلاين أو ببيروت. اختار اللي بناسبك بالطلب.",
   "faq": [
    {
     "q": "الاستشارة بتغنيني عن المحامي؟",
     "a": "لا. الاستشارة رأي وتوجيه وبتساعدك تفهم وضعك، بس ما بتستبدل محامي بملف أو نزاع قدام القضاء."
    },
    {
     "q": "بتقرأوا العقد قبل ما أوقّع؟",
     "a": "نعم، ابعت نسخة قبل الجلسة والمختص بيراجع البنود المهمة معك."
    },
    {
     "q": "بتعرفوا أسعار السوق؟",
     "a": "المختص بيعطيك تقييم عام حسب المنطقة والمواصفات، وما بيعطي رقم ملزم."
    },
    {
     "q": "الجلسة قديش؟",
     "a": "المدة بتتحدد بالطلب. الجلسة الأطول أو المتابعة بتنحسب منفصل."
    },
    {
     "q": "بتساعدوا بنزاع إيجار؟",
     "a": "منشرحلك خياراتك وخطواتك، بس التمثيل القانوني مش ضمن الخدمة."
    },
    {
     "q": "الخصوصية؟",
     "a": "المستندات والمعلومات بتنحفظ بسرية وبتوصل بس للمختص اللي بيشتغل على حالتك."
    }
   ]
  },
  "en": {
   "intro": "Housing and real estate advice: renting, buying, contracts, and landlord-tenant questions. You talk to a specialist in a fixed session and leave with a clear next step.",
   "includes": [
    "Reading a lease or sale contract before you sign",
    "Judging an asking price against the market",
    "Tenant and landlord rights and duties",
    "Purchase steps and fees",
    "Deposit and rent disputes",
    "Advice on searching and negotiating"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Choose the format (phone, video, in person) and the length."
    },
    {
     "t": "We confirm",
     "d": "We match a specialist and confirm the time and price."
    },
    {
     "t": "The session",
     "d": "You explain your situation and get clear advice and direction."
    },
    {
     "t": "Documents",
     "d": "If there is a contract, send it ahead so the specialist reads it."
    },
    {
     "t": "You pay",
     "d": "Payment after the session, at the price stated before it."
    }
   ],
   "price": "The consultation is free: you pay us nothing for the session. The property work itself — a rent, a purchase, or following a contract through — carries a commission on the deal, and the rate is told to you before you commit.",
   "areas_note": "Sessions online or in Beirut. Choose what suits you in the request.",
   "faq": [
    {
     "q": "Does this replace a lawyer?",
     "a": "No. It is advice and direction that helps you understand your position; it does not replace a lawyer on a case or in court."
    },
    {
     "q": "Will you read a contract before I sign?",
     "a": "Yes. Send a copy before the session and the specialist goes through the key clauses with you."
    },
    {
     "q": "Do you know market prices?",
     "a": "The specialist gives an informed view by area and specification, not a binding valuation."
    },
    {
     "q": "How long is a session?",
     "a": "The length is set in the request. Longer sessions or follow-up are charged separately."
    },
    {
     "q": "Can you help with a rent dispute?",
     "a": "We explain your options and steps, but legal representation is not part of the service."
    },
    {
     "q": "Is it confidential?",
     "a": "Documents and details are kept confidential and reach only the specialist working on your case."
    }
   ]
  }
 },
 "consult_medical": {
  "ar": {
   "intro": "استشارة طبية مع طبيب مرخّص، عن طريق الهاتف أو الفيديو أو بموعد. بتشرح حالتك، وبتحصل على رأي طبي وتوجيه واضح عن الخطوة الجاية. الطبيب المرخّص بيراجع ترخيصه قبل ما ينشر عالمنصة.",
   "includes": [
    "استشارة مع طبيب مرخّص باختصاص مناسب",
    "مراجعة التقارير والصور الطبية اللي بتبعتا",
    "رأي طبي وتوجيه عن الخطوات الجاية",
    "وقت محدد للجلسة بدون استعجال",
    "توصية إذا لازم فحص أو زيارة عيادة",
    "ترخيص الطبيب متحقّق منه ومعروض على ملفه"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "اختار الاختصاص وطريقة الجلسة، واكتب الأعراض بشكل واضح."
    },
    {
     "t": "منأكد",
     "d": "منختار طبيب باختصاص مناسب ومنأكد الموعد."
    },
    {
     "t": "قبل الجلسة",
     "d": "ابعت التقارير والصور والتحاليل قبل الموعد."
    },
    {
     "t": "الجلسة",
     "d": "بتشرح حالتك والطبيب بيراجع معك وبيعطيك رأيه."
    },
    {
     "t": "بعدها",
     "d": "بتوصلك ملاحظات الجلسة، والدفع بعدها."
    }
   ],
   "price": "السعر بيغطي جلسة استشارة بالمدة المتفق عليها مع الطبيب. الفحوصات والأدوية والزيارات بالعيادة مش مشمولة وبتنحسب عند الطبيب أو المختبر.",
   "areas_note": "الجلسات أونلاين لكل لبنان، أو بموعد بالعيادة ببيروت.",
   "faq": [
    {
     "q": "بتغني عن زيارة الطبيب؟",
     "a": "لا. الاستشارة رأي وتوجيه، ومش بديل عن زيارة الطبيب أو الفحص السريري."
    },
    {
     "q": "الطبيب مرخّص؟",
     "a": "نعم، الطبيب لازم يرفع ترخيصه قبل ما ينشر عالمنصة، والترخيص بيتم التحقق منه وبيظهر على ملفه."
    },
    {
     "q": "بتعطوا وصفة طبية؟",
     "a": "الاستشارة ما بتتضمّن وصفات أو تشخيص نهائي. إذا حالتك بدها وصفة، الطبيب بيرشدك لزيارة العيادة."
    },
    {
     "q": "بالحالات الطارئة؟",
     "a": "الحالات الطارئة ما بتنطر. اتصل بالطوارئ أو روح أقرب مستشفى فوراً؛ الاستشارة للحالات غير الطارئة."
    },
    {
     "q": "بقدّر أبعت تحاليل؟",
     "a": "نعم، ابعت التقارير والصور قبل الجلسة ليقرأها الطبيب."
    },
    {
     "q": "الخصوصية؟",
     "a": "معلوماتك الطبية بتوصل بس للطبيب اللي بيشتغل على حالتك."
    }
   ]
  },
  "en": {
   "intro": "A medical consultation with a licensed doctor, by phone, video or appointment. You explain your case and get a medical opinion and a clear next step. A doctor's licence is checked before their profile goes live.",
   "includes": [
    "A consultation with a licensed doctor in a suitable speciality",
    "Review of the reports and images you send",
    "A medical opinion and direction on next steps",
    "A fixed session length with no rushing",
    "A recommendation for tests or a clinic visit if needed",
    "A verified licence shown on the doctor's profile"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Choose the speciality and format, and describe the symptoms clearly."
    },
    {
     "t": "We confirm",
     "d": "We match a doctor in the right speciality and confirm the time."
    },
    {
     "t": "Before the session",
     "d": "Send reports, images and test results ahead of the appointment."
    },
    {
     "t": "The session",
     "d": "You explain the case, the doctor reviews it with you and gives an opinion."
    },
    {
     "t": "After",
     "d": "You get the session notes, and you pay afterwards."
    }
   ],
   "price": "The price covers a consultation of the agreed length with the doctor. Tests, medication and clinic visits are not included and are paid to the doctor or lab.",
   "areas_note": "Sessions online across Lebanon, or by appointment at a clinic in Beirut.",
   "faq": [
    {
     "q": "Does this replace seeing a doctor?",
     "a": "No. It is advice and guidance, not a substitute for a doctor visit or a physical examination."
    },
    {
     "q": "Is the doctor licensed?",
     "a": "Yes. A doctor must upload a licence before going live, it is verified, and it shows on their profile."
    },
    {
     "q": "Do you prescribe medication?",
     "a": "The consultation does not include prescriptions or a final diagnosis. If you need a prescription the doctor directs you to a clinic visit."
    },
    {
     "q": "What about emergencies?",
     "a": "Emergencies do not wait. Call the emergency line or go to the nearest hospital; this service is for non-urgent cases."
    },
    {
     "q": "Can I send test results?",
     "a": "Yes, send reports and images before the session so the doctor can read them."
    },
    {
     "q": "Is it private?",
     "a": "Your medical information reaches only the doctor working on your case."
    }
   ]
  }
 },
 "consult_education": {
  "ar": {
   "intro": "استشارة تعليمية مع أستاذ أو مرشد: اختيار تخصص جامعي، تحضير امتحانات، صعوبات تعلّم، أو خطة دراسة. بتحكي مع مختص وبتطلع بخطة واضحة.",
   "includes": [
    "اختيار التخصص والجامعة",
    "خطة تحضير للامتحانات الرسمية أو الجامعية",
    "صعوبات التعلّم وطرق المتابعة",
    "تحضير ملف التقديم للجامعات",
    "خطة دراسة أسبوعية",
    "توجيه للأهل بمتابعة الطالب"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "اكتب المرحلة الدراسية والهدف وطريقة الجلسة."
    },
    {
     "t": "منأكد",
     "d": "منختار المختص المناسب ومنأكد الموعد."
    },
    {
     "t": "الجلسة",
     "d": "بتناقش الوضع الحالي والهدف، وبتطلع بخطة."
    },
    {
     "t": "المتابعة",
     "d": "إذا بدك متابعة أسبوعية، بتنحسب منفصل."
    },
    {
     "t": "بتدفع",
     "d": "الدفع بعد الجلسة، والسعر مذكور قبلها."
    }
   ],
   "price": "السعر بيغطي ساعة استشارة أو متابعة دراسية. الدروس الخاصة الإضافية والمتابعة الأسبوعية بينحسبوا منفصل، والمواد والكتب مش مشمولة.",
   "areas_note": "الجلسات أونلاين أو ببيروت. اختار اللي بناسبك.",
   "faq": [
    {
     "q": "بتساعدوا باختيار التخصص؟",
     "a": "نعم، حسب علاماتك وميولك وفرص السوق، وبنقترح خيارات مع أسبابها."
    },
    {
     "q": "في تحضير للامتحانات الرسمية؟",
     "a": "نعم، خطة تحضير مع متابعة. الدروس الخاصة بتنحسب منفصل."
    },
    {
     "q": "بتشتغلوا مع صعوبات التعلّم؟",
     "a": "منعطي توجيه وطرق متابعة، وإذا الحالة بدها تقييم مختص منرشدك للجهة المناسبة."
    },
    {
     "q": "بتساعدوا بملف الجامعة؟",
     "a": "نعم، منراجع الملف والمقال والوثائق قبل التقديم."
    },
    {
     "q": "الجلسة للطالب أو للأهل؟",
     "a": "الاثنين. بتنفع للطالب، وللأهل اللي بدهم يعرفوا كيف يتابعوا."
    },
    {
     "q": "المدة؟",
     "a": "بتتحدد بالطلب، والمتابعة بتنحسب منفصل."
    }
   ]
  },
  "en": {
   "intro": "Education advice with a teacher or counsellor: choosing a university major, exam preparation, learning difficulties, or a study plan. You talk to a specialist and leave with a clear plan.",
   "includes": [
    "Choosing a major and a university",
    "A plan for official or university exams",
    "Learning difficulties and how to follow up",
    "Preparing a university application file",
    "A weekly study plan",
    "Guidance for parents on supporting the student"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Give the study level, the goal and the format."
    },
    {
     "t": "We confirm",
     "d": "We match a suitable specialist and confirm the time."
    },
    {
     "t": "The session",
     "d": "You discuss where the student is and the goal, and leave with a plan."
    },
    {
     "t": "Follow-up",
     "d": "Weekly follow-up, if you want it, is charged separately."
    },
    {
     "t": "You pay",
     "d": "Payment after the session, at the price stated before it."
    }
   ],
   "price": "The price covers one hour of advice or study follow-up. Extra private lessons and weekly follow-up are charged separately, and books and materials are not included.",
   "areas_note": "Sessions online or in Beirut. Choose what suits you.",
   "faq": [
    {
     "q": "Can you help choose a major?",
     "a": "Yes, based on grades, interests and job prospects, with options and the reasons for each."
    },
    {
     "q": "Do you prepare for official exams?",
     "a": "Yes, a preparation plan with follow-up. Private lessons are separate."
    },
    {
     "q": "Do you work with learning difficulties?",
     "a": "We give guidance and follow-up methods, and refer you to the right specialist if an assessment is needed."
    },
    {
     "q": "Can you help with a university application?",
     "a": "Yes, we review the file, the essay and the documents before you submit."
    },
    {
     "q": "Is the session for the student or the parents?",
     "a": "Both. It works for the student, and for parents who want to know how to support them."
    },
    {
     "q": "How long?",
     "a": "Set in the request; follow-up is charged separately."
    }
   ]
  }
 },
 "consult_psych": {
  "ar": {
   "intro": "استشارة نفسية مع مختص مرخّص، بجلسة هادية وسرية، أونلاين أو بموعد. المختص بيراجع ترخيصه قبل ما ينشر عالمنصة، وبيتم التحقق منه وبيظهر على ملفه.",
   "includes": [
    "جلسة مع مختص نفسي مرخّص",
    "تقييم أولي للوضع وتوجيه",
    "دعم للقلق والتوتر وصعوبات النوم",
    "دعم بالعلاقات والضغط الدراسي أو المهني",
    "خطة متابعة إذا لزم",
    "سرية كاملة ووقت محدد للجلسة"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "اختار طريقة الجلسة، واكتب بشكل عام شو بدك تحكي عنه."
    },
    {
     "t": "منأكد",
     "d": "منختار مختص مناسب ومنأكد الموعد."
    },
    {
     "t": "الجلسة",
     "d": "بتحكي بوقتك، والمختص بيسمع ويوجّه بدون أحكام."
    },
    {
     "t": "بعد الجلسة",
     "d": "بتطلع بتوصية واضحة، ومتابعة إذا بتحتاج."
    },
    {
     "t": "بتدفع",
     "d": "الدفع بعد الجلسة، والسعر مذكور قبلها."
    }
   ],
   "price": "السعر بيغطي جلسة بالمدة المتفق عليها مع المختص. المتابعة بجلسات إضافية بتنحسب كل جلسة على حدة.",
   "areas_note": "أونلاين لكل لبنان، أو بموعد ببيروت.",
   "faq": [
    {
     "q": "الجلسة سرية؟",
     "a": "نعم، كل ما بينقال بالجلسة بيضل بينك وبين المختص."
    },
    {
     "q": "المختص مرخّص؟",
     "a": "نعم، لازم يرفع ترخيصه قبل ما ينشر، وبيتم التحقق منه وبيظهر على ملفه."
    },
    {
     "q": "بتغني عن العلاج النفسي؟",
     "a": "لا. الاستشارة رأي وتوجيه ودعم، ومش بديل عن علاج أو متابعة عند مختص بشكل منتظم."
    },
    {
     "q": "بالحالات الخطيرة؟",
     "a": "إذا في خطر على حياتك أو حياة حد تاني، اتصل بالطوارئ فوراً أو روح أقرب مستشفى. الاستشارة مش خدمة طوارئ."
    },
    {
     "q": "قديش الجلسة؟",
     "a": "المدة بتتحدد بالطلب، والمتابعة بتنحسب كل جلسة."
    },
    {
     "q": "بقدر أحكي بالعربي؟",
     "a": "نعم، الجلسة بالعربي أو الإنكليزي حسب ما بترتاح."
    }
   ]
  },
  "en": {
   "intro": "A psychological consultation with a licensed specialist, in a calm and private session, online or by appointment. The specialist's licence is checked before their profile goes live and shows on it.",
   "includes": [
    "A session with a licensed mental health specialist",
    "An initial assessment and direction",
    "Support with anxiety, stress and sleep difficulty",
    "Support with relationships, study or work pressure",
    "A follow-up plan if needed",
    "Full confidentiality and a fixed session length"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Choose the format and say broadly what you want to talk about."
    },
    {
     "t": "We confirm",
     "d": "We match a suitable specialist and confirm the time."
    },
    {
     "t": "The session",
     "d": "You speak at your pace; the specialist listens and guides without judgement."
    },
    {
     "t": "After",
     "d": "You leave with a clear recommendation, and follow-up if you need it."
    },
    {
     "t": "You pay",
     "d": "Payment after the session, at the price stated before it."
    }
   ],
   "price": "The price covers one session of the agreed length. Further sessions are charged one by one.",
   "areas_note": "Online across Lebanon, or by appointment in Beirut.",
   "faq": [
    {
     "q": "Is it confidential?",
     "a": "Yes. What is said in the session stays between you and the specialist."
    },
    {
     "q": "Is the specialist licensed?",
     "a": "Yes. A licence must be uploaded before going live, it is verified, and it shows on the profile."
    },
    {
     "q": "Does this replace therapy?",
     "a": "No. It is advice, direction and support, not a substitute for treatment or regular sessions with a specialist."
    },
    {
     "q": "What about serious cases?",
     "a": "If there is risk to your life or someone else's, call emergency services or go to the nearest hospital immediately. This is not an emergency service."
    },
    {
     "q": "How long is a session?",
     "a": "Set in the request; further sessions are charged each time."
    },
    {
     "q": "Can I speak Arabic?",
     "a": "Yes, in Arabic or English, whichever you are comfortable with."
    }
   ]
  }
 },
 "consult_other": {
  "ar": {
   "intro": "استشارة بمجال تاني غير اللي عاللائحة: أعمال، تسويق، تصوير، قانون، أو أي موضوع بدك رأي مختص فيه. بتكتب الموضوع ومنختار مختص مناسب.",
   "includes": [
    "جلسة مع مختص بالمجال اللي بتطلبه",
    "تحديد المشكلة والهدف بالجلسة",
    "رأي وتوجيه عملي",
    "خطوات واضحة بعد الجلسة",
    "مراجعة مستندات إذا في",
    "متابعة اختيارية"
   ],
   "steps": [
    {
     "t": "اطلب",
     "d": "اكتب الموضوع بالتفصيل وطريقة الجلسة."
    },
    {
     "t": "منأكد",
     "d": "منختار مختص بالمجال ومنأكد الموعد والسعر."
    },
    {
     "t": "الجلسة",
     "d": "بتشرح وضعك وبتاخد رأي وتوجيه."
    },
    {
     "t": "المستندات",
     "d": "إذا في ملفات بتساعد، ابعتا قبل الجلسة."
    },
    {
     "t": "بتدفع",
     "d": "الدفع بعد الجلسة، والسعر مذكور قبلها."
    }
   ],
   "price": "السعر بيغطي جلسة بالمدة المتفق عليها. الأعمال الإضافية بعد الجلسة بينحسبوا منفصل وبموافقتك.",
   "areas_note": "أونلاين أو ببيروت حسب ما بناسبك.",
   "faq": [
    {
     "q": "أي مجالات بتغطوا؟",
     "a": "أعمال، تسويق، تصوير، قانون، تدريب، وأكتر. اكتب موضوعك ومنأكدلك إذا في مختص مناسب."
    },
    {
     "q": "إذا ما في مختص للموضوع؟",
     "a": "منخبرك قبل ما تدفع، وما منأكد جلسة بلا مختص فعلي."
    },
    {
     "q": "الجلسة قديش؟",
     "a": "بتتحدد بالطلب حسب الموضوع."
    },
    {
     "q": "بقدر أبعت ملفات؟",
     "a": "نعم، ابعتا قبل الجلسة ليقرأها المختص."
    },
    {
     "q": "الخصوصية؟",
     "a": "المعلومات بتوصل بس للمختص اللي بيشتغل على حالتك."
    },
    {
     "q": "في متابعة؟",
     "a": "إذا بتحتاج، بتنحسب منفصل حسب الاتفاق."
    }
   ]
  },
  "en": {
   "intro": "A consultation in a field not on the list: business, marketing, photography, legal, or anything you want a specialist opinion on. You describe the subject and we match someone who works in it.",
   "includes": [
    "A session with a specialist in the field you name",
    "Defining the problem and the goal in the session",
    "Practical opinion and direction",
    "Clear steps to take afterwards",
    "A document review if you have one",
    "Optional follow-up"
   ],
   "steps": [
    {
     "t": "Request",
     "d": "Describe the subject and choose the format."
    },
    {
     "t": "We confirm",
     "d": "We match a specialist in the field and confirm the time and price."
    },
    {
     "t": "The session",
     "d": "You explain the situation and get an opinion and direction."
    },
    {
     "t": "Documents",
     "d": "Send any files that help before the session."
    },
    {
     "t": "You pay",
     "d": "Payment after the session, at the price stated before it."
    }
   ],
   "price": "The price covers one session of the agreed length. Extra work after the session is priced separately with your agreement.",
   "areas_note": "Online or in Beirut, whichever suits you.",
   "faq": [
    {
     "q": "Which fields do you cover?",
     "a": "Business, marketing, photography, legal, training and more. Describe your subject and we confirm whether a specialist exists."
    },
    {
     "q": "What if there is no specialist?",
     "a": "We tell you before you pay, and never confirm a session without a real specialist."
    },
    {
     "q": "How long is the session?",
     "a": "Set in the request, depending on the subject."
    },
    {
     "q": "Can I send files?",
     "a": "Yes, send them before the session so the specialist can read them."
    },
    {
     "q": "Is it private?",
     "a": "Details reach only the specialist working on your case."
    },
    {
     "q": "Is there follow-up?",
     "a": "If you need it, charged separately as agreed."
    }
   ]
  }
 }
};
