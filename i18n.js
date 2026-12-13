/* Grand Testing Digital Solution — Khmer / English switcher.
   Translates the key sections (header, hero, trust, services, process,
   packages, finder, training, contact, footer). Long-form newsroom
   articles stay in English.

   To edit a translation, change its value in the `dict` object below.
   The key is the exact English text shown on the page. */
(function () {
  "use strict";

  var STORAGE_KEY = "gtds-lang";

  var titles = {
    en: "Grand Testing Digital Solution — Security awareness training & penetration testing in Cambodia",
    km: "Grand Testing Digital Solution — ការបណ្តុះបណ្តាលសន្តិសុខ និងការធ្វើតេស្តជ្រៀតចូល នៅកម្ពុជា"
  };

  /* Whole-element HTML for elements with inline markup. */
  var htmlDict = {
    km: {
      "hero.title": 'រកឃើញចន្លោះប្រហោង <span class="marker">មុន</span> ពេលអ្នកដទៃរកឃើញវា។',

      "news.1":
        '<header class="briefing-head"><div class="briefing-kicker"><span class="briefing-stamp">ករណី 01</span><span class="briefing-cat">ការកាន់កាប់គណនី</span><time datetime="2026-11-12">១២ វិច្ឆិកា ២០២៦</time></div><h3>កុំព្យូទ័រមិនចាក់សោ ដែលបានបង្ហូរសេសសិន Telegram</h3><p class="briefing-lede">ការដើរចេញពីតុតែប្រាំនាទីគឺគ្រប់គ្រាន់ហើយ។ ម៉ាស៊ីនមិនចាក់សោ Telegram Desktop បានចូលរួចហើយ ហើយឯកសារសេសសិននៅលើដ្រាយបានធ្វើអ្វីដែលនៅសល់។</p><ul class="briefing-meta"><li>អាន ៤ នាទី</li><li>សេណារីយ៉ូប្រឌិត</li><li>សេចក្តីសង្ខេបការពារ</li></ul></header><div class="briefing-body"><p>បុគ្គលិកម្នាក់បានចេញទៅខាងក្រៅ “ប៉ុន្មាននាទី” ហើយទុកកុំព្យូទ័រមិនចាក់សោ។ Telegram Desktop បើក ហើយបានចូលរួចហើយ។ អ្នកវាយប្រហារនៅក្បែរនោះមិនត្រូវការពាក្យសម្ងាត់ទេ៖ ឯកសារសេសសិនដែលរក្សាទុកក្នុងម៉ាស៊ីនគឺគ្រប់គ្រាន់ ដើម្បីប្រើគណនីឡើងវិញពីកុំព្យូទ័រមួយផ្សេង ហើយបង្ហាញខ្លួនជាអ្នកប្រើដូចគ្នា។</p><p>ពីទីនោះ អ្នកវាយប្រហារបានអានការសន្ទនាឯកជន ហើយផ្ញើសារខ្លីមួយទៅមិត្តភក្តិថា៖ “អាចផ្ញើលុយមកខ្ញុំបន្តិចបានទេ? ខ្ញុំមានបញ្ហាបន្ទាន់។” ពេលបុគ្គលិកត្រឡប់មក គណនីបានបង្ហាញឧបករណ៍មួយដែលគាត់មិនស្គាល់។</p><p>មិត្តភក្តិស្ទើរតែបង់លុយ។ បុគ្គលិកនោះចំណាយពេលមួយម៉ោងបន្ទាប់ ដើម្បីពន្យល់ថាសារនោះមិនមែនមកពីគាត់។</p><div class="briefing-turn"><span class="mono">ចំណុចរបត់</span><p>“ខ្ញុំនឹងត្រឡប់មកវិញឆាប់ៗ។” អេក្រង់នៅតែមិនចាក់សោ ហើយសេសសិនលើដេសឃថបនៅតែសកម្ម។</p></div><h4>សញ្ញាគ្រោះថ្នាក់ដែលត្រូវស្គាល់</h4><ul class="point-list"><li>កុំព្យូទ័រមិនចាក់សោ ដែលមានកម្មវិធីលើដេសឃថបបានចូលរួចហើយ។</li><li>ឧបករណ៍ថ្មី ឬមិនស្គាល់ ក្នុងសេសសិនសកម្មរបស់គណនី។</li><li>អ្នកទំនាក់ទំនងទទួលសំណើលុយបន្ទាន់ ដែលមិនស្តាប់ទៅដូចអ្នក។</li><li>សារដែលជំរុញឱ្យប្រញាប់ និងសម្ងាត់។</li></ul><h4>អ្វីដែលត្រូវធ្វើ</h4><ol class="action-list"><li>ចាក់សោអេក្រង់រាល់ពេលចេញ៖ Windows, Win+L; macOS, Ctrl+Cmd+Q។</li><li>បើក Settings → Devices ក្នុង Telegram ហើយបញ្ចប់រាល់សេសសិនដែលអ្នកមិនស្គាល់។</li><li>បើកការផ្ទៀងផ្ទាត់ពីរជំហាន ដើម្បីកុំឱ្យសេសសិនដែលចម្លងទៅគ្រប់គ្រាន់តែឯង។</li><li>ប្រាប់ IT ហើយព្រមានអ្នកទំនាក់ទំនងពីឧបករណ៍ដែលអាចទុកចិត្ត។</li></ol><blockquote class="briefing-takeaway">សេសសិនដែលបើកចំហ គឺដូចជាសោបម្រុង។ ចាក់សោអេក្រង់ ហើយពិនិត្យឧបករណ៍របស់អ្នក។</blockquote></div><footer class="briefing-footer"><p>ករណីប្រឌិត · គ្មានព័ត៌មានអតិថិជន</p><a class="text-link" href="#contact" data-package="Awareness Starter">អនុវត្តករណីនេះជាមួយក្រុមរបស់អ្នក <svg class="icon" aria-hidden="true"><use href="#icon-arrow"></use></svg></a></footer>',

      "news.2":
        '<header class="briefing-head"><div class="briefing-kicker"><span class="briefing-stamp">ករណី 02</span><span class="briefing-cat">ការឆបោក</span><time datetime="2026-11-09">៩ វិច្ឆិកា ២០២៦</time></div><h3>សាររង្វាន់ដែលបញ្ចប់នៅទំព័រចូលប្រើក្លែងក្លាយ</h3><p class="briefing-lede">សារអបអរសាទរ ទម្រង់ចូលប្រើដែលដូចគ្នា និងលេខកូដផ្ទៀងផ្ទាត់មួយ។ គ្រាន់តែប៉ុណ្ណោះ ក៏បាត់គណនី។</p><ul class="briefing-meta"><li>អាន ៣ នាទី</li><li>សេណារីយ៉ូប្រឌិត</li><li>សេចក្តីសង្ខេបការពារ</li></ul></header><div class="briefing-body"><p>សារមួយបានមកដល់ Telegram៖ “អបអរសាទរ! អ្នកត្រូវបានជ្រើសរើសទទួលរង្វាន់ពិសេស។ ចុចទីនេះដើម្បីទាមទារ។” តំណបានបើកទំព័រដែលមើលទៅដូចអេក្រង់ចូលប្រើរបស់សេវាផ្ញើសារយ៉ាងជាក់លាក់។</p><p>វាសុំឈ្មោះអ្នកប្រើ ពាក្យសម្ងាត់ និងលេខកូដផ្ទៀងផ្ទាត់។ ជនរងគ្រោះបានបញ្ចូលទាំងបី។ បន្ទាប់មកទំព័របរាជ័យ ហើយបិទ ប៉ុន្តែព័ត៌មានចូលប្រើបានទៅដល់អ្នកវាយប្រហាររួចហើយ។</p><p>អ្នកវាយប្រហារបានចូល ប្តូរពាក្យសម្ងាត់ ហើយផ្ញើសំណើលុយបន្ទាន់ទៅអ្នកទំនាក់ទំនងរបស់ជនរងគ្រោះ។ ជនរងគ្រោះដឹងរឿងនេះ នៅពេលមិត្តភក្តិម្នាក់ទូរស័ព្ទមកសួរថាតើសារនោះពិតឬ។</p><div class="briefing-turn"><span class="mono">ចំណុចរបត់</span><p>ទំព័រនោះសុំពាក្យសម្ងាត់ និងលេខកូដម្តងតែមួយដងក្នុងពេលតែមួយ។ សេវាពិតមិនប្រមូលទាំងពីរពីតំណក្នុងការជជែកទេ។</p></div><h4>សញ្ញាគ្រោះថ្នាក់ដែលត្រូវស្គាល់</h4><ul class="point-list"><li>រង្វាន់ដែលអ្នកមិនដែលចូលរួម។</li><li>តំណដែលបើកទំព័រចូលប្រើ។</li><li>ការសុំពាក្យសម្ងាត់ និងលេខកូដផ្ទៀងផ្ទាត់ជាមួយគ្នា។</li><li>កាលកំណត់ដែលរចនាឡើងដើម្បីរារាំងអ្នកពីការពិនិត្យ។</li><li>ដែនដែលជិត ប៉ុន្តែមិនដូចដែនពិតប្រាកដ។</li></ul><h4>អ្វីដែលត្រូវធ្វើ</h4><ol class="action-list"><li>កុំចូលប្រើពីតំណក្នុងសារ។ បើកកម្មវិធី ឬវាយអាសយដ្ឋានដោយខ្លួនឯង។</li><li>ពិនិត្យដែនមុនពេលវាយអ្វីមួយ។ រកមើលពាក្យបន្ថែម សញ្ញាដំបង ឬចុងបញ្ចប់ចម្លែក។</li><li>បើកការផ្ទៀងផ្ទាត់ពីរជំហាន ហើយរក្សាព័ត៌មានសង្គ្រោះនៅក្រៅបណ្តាញ។</li><li>ប្រសិនបើអ្នកបានបញ្ចូលព័ត៌មាន៖ ប្តូរពាក្យសម្ងាត់ពីឧបករណ៍ដែលអាចទុកចិត្ត បញ្ចប់សេសសិនមិនស្គាល់ ព្រមានអ្នកទំនាក់ទំនង ហើយរាយការណ៍ទៅ IT។</li></ol><blockquote class="briefing-takeaway">ទំព័រចូលប្រើដែលចូលដល់តាមសារ មិនមែនជាទំព័រចូលប្រើដែលអ្នកអាចទុកចិត្តបានទេ។</blockquote></div><footer class="briefing-footer"><p>ករណីប្រឌិត · គ្មានព័ត៌មានអតិថិជន</p><a class="text-link" href="#contact" data-package="Phishing simulation">សាកល្បងក្រុមរបស់អ្នកដោយការក្លែងធ្វើសុវត្ថិភាព <svg class="icon" aria-hidden="true"><use href="#icon-arrow"></use></svg></a></footer>',

      "news.3":
        '<header class="briefing-head"><div class="briefing-kicker"><span class="briefing-stamp">ករណី 03</span><span class="briefing-cat">មេរោគ</span><time datetime="2026-11-06">៦ វិច្ឆិកា ២០២៦</time></div><h3>CV ដែលពិតជាកម្មវិធី</h3><p class="briefing-lede">ពាក្យសុំការងារមួយបានមកដល់ជា <code>CV.pdf.exe</code>។ Windows បង្ហាញតែ <code>CV.pdf</code>។ HR បានបើកវា។</p><ul class="briefing-meta"><li>អាន ៤ នាទី</li><li>សេណារីយ៉ូប្រឌិត</li><li>សេចក្តីសង្ខេបការពារ</li></ul></header><div class="briefing-body"><p>បុគ្គលិក HR ម្នាក់បានទទួលពាក្យសុំការងារ ជាមួយឯកសារភ្ជាប់ឈ្មោះ <code>CV.pdf.exe</code>។ Windows បានលាក់កន្ទុយឯកសារ ដូច្នេះឯកសារបង្ហាញជា <code>CV.pdf</code> ជាមួយរូបតំណាងឯកសារ។</p><p>បុគ្គលិកបានបើកវា។ ឯកសារនោះជាកម្មវិធី ហើយបានដំឡើងកម្មវិធីស៊ើបការណ៍។ កុំព្យូទ័រដំណើរការយឺត កម្មវិធីមិនស្គាល់មួយបានលេចឡើង ហើយអ្នកវាយប្រហារអាចចាប់ផ្តើមប្រមូលឯកសារ និងមើលសកម្មភាព។</p><p>ការភ្ជាប់គ្នាត្រូវបានដឹងនៅពេលក្រោយ៖ “CV” នោះមិនមែនជាឯកសារទាល់តែសោះ។</p><div class="briefing-turn"><span class="mono">ចំណុចរបត់</span><p>ឯកសារនោះជាកម្មវិធីដែលពាក់ឈ្មោះឯកសារ។ រូបតំណាងមើលទៅត្រឹមត្រូវ តែកន្ទុយឯកសារបានបង្ហាញការពិត។</p></div><h4>សញ្ញាគ្រោះថ្នាក់ដែលត្រូវស្គាល់</h4><ul class="point-list"><li>ឯកសារភ្ជាប់ដែលពិតជា <code>.exe</code>, <code>.scr</code>, <code>.js</code>, <code>.lnk</code> ឬប្រភេទកម្មវិធីផ្សេងទៀត។</li><li>កន្ទុយឯកសារត្រូវបានលាក់ដោយ Windows។</li><li>CV ឬវិក្កយបត្រដែលមិនបានស្នើ ជាមួយសម្ពាធឱ្យបើកឆាប់។</li><li>ភាពយឺតភ្លាមៗ កម្មវិធីមិនស្គាល់ ឬសកម្មភាពបណ្តាញចម្លែក។</li></ul><h4>អ្វីដែលត្រូវធ្វើ</h4><ol class="action-list"><li>បង្ហាញកន្ទុយឯកសារ៖ ក្នុង File Explorer, View → Show → File name extensions។</li><li>កុំដំណើរការឯកសារភ្ជាប់ពីអ្នកផ្ញើមិនស្គាល់។ សុំឱ្យអ្នកដាក់ពាក្យផ្ញើ PDF តាមឆានែលដែលស្គាល់។</li><li>ពិនិត្យឯកសារក្នុង sandbox ឬជាមួយ IT។ រាប់ការស្កេនដែលរកមិនឃើញជាចំណុចទិន្នន័យមួយ មិនមែនជាភស្តុតាងសុវត្ថិភាព។</li><li>ប្រសិនបើអ្នកបើកវា៖ ផ្តាច់ពីបណ្តាញ ឈប់ប្រើម៉ាស៊ីន ហើយរាយការណ៍ទៅ IT។</li></ol><blockquote class="briefing-takeaway">ឈ្មោះឯកសារមិនមែនជាភស្តុតាងពីអ្វីដែលឯកសារនោះធ្វើទេ។</blockquote></div><footer class="briefing-footer"><p>ករណីប្រឌិត · គ្មានព័ត៌មានអតិថិជន</p><a class="text-link" href="#contact" data-package="Awareness Starter">បណ្តុះបណ្តាលបុគ្គលិកឱ្យពិនិត្យឯកសារ <svg class="icon" aria-hidden="true"><use href="#icon-arrow"></use></svg></a></footer>',

      "news.4":
        '<header class="briefing-head"><div class="briefing-kicker"><span class="briefing-stamp">ករណី 04</span><span class="briefing-cat">ការបង្ហាញទិន្នន័យ</span><time datetime="2026-11-03">៣ វិច្ឆិកា ២០២៦</time></div><h3>រូបថតការិយាល័យដែលបានគូសផែនទីការិយាល័យ</h3><p class="briefing-lede">ការបង្ហោះសាធារណៈបានបង្ហាញការិយាល័យស្អាត។ ឯកសារនៅក្រោមវាក៏បង្ហាញរយៈទទឹង និងរយៈបណ្តោយផងដែរ។</p><ul class="briefing-meta"><li>អាន ៣ នាទី</li><li>សេណារីយ៉ូប្រឌិត</li><li>សេចក្តីសង្ខេបការពារ</li></ul></header><div class="briefing-body"><p>បុគ្គលិកម្នាក់បានថតរូបការិយាល័យ ហើយបង្ហោះជាសាធារណៈ។ មិត្តរួមការងារបានណែនាំឱ្យប្រុងប្រយ័ត្ន។ អ្នកវាយប្រហារបានទាញយករូបភាព ហើយអាន metadata EXIF របស់វា៖ កូអរដោនេ GPS ពេលវេលាថត និងម៉ូដែលឧបករណ៍។</p><p>កូអរដោនេបាននាំទៅអគារក្រុមហ៊ុន។ អ្នកវាយប្រហារបានប្រើព័ត៌មាននោះ ដើម្បីផ្ញើការជូនដំណឹងដឹកជញ្ជូនក្លែងក្លាយដែលគួរឱ្យជឿទៅបុគ្គលិកម្នាក់។ សារនោះដឹងអាសយដ្ឋានការិយាល័យ ដូច្នេះវាមានអារម្មណ៍ពិត។</p><p>បុគ្គលិកស្ទើរតែចុច។ ព័ត៌មានដែលធ្វើឱ្យសារនោះគួរឱ្យជឿ មកពីរូបថត មិនមែនមកពីក្រុមហ៊ុនទេ។</p><div class="briefing-turn"><span class="mono">ចំណុចរបត់</span><p>រូបថតមិនមែនគ្រាន់តែជារូបភាពទេ។ វាផ្ទុកទីតាំង និងពេលវេលា ដែលអ្នកបង្ហោះមិនបានចង់ចែករំលែក។</p></div><h4>សញ្ញាគ្រោះថ្នាក់ដែលត្រូវស្គាល់</h4><ul class="point-list"><li>ការដាក់ស្លាកទីតាំងនៅបើកសម្រាប់កាមេរ៉ា ឬកម្មវិធីសង្គម។</li><li>រូបថតសាធារណៈដែលបង្ហាញស្លាក ក្តារខៀន អេក្រង់ សោ ឬបញ្ជីភ្ញៀវ។</li><li>សារដឹកជញ្ជូនដែលអ្នកមិនបានរំពឹង ជាពិសេសដែលដឹងអាសយដ្ឋានការិយាល័យរបស់អ្នក។</li></ul><h4>អ្វីដែលត្រូវធ្វើ</h4><ol class="action-list"><li>បិទការចូលដំណើរការទីតាំងសម្រាប់កាមេរ៉ា និងកម្មវិធីសង្គម ឬដក metadata មុនពេលបង្ហោះ។</li><li>ពិនិត្យផ្ទៃខាងក្រោយមុនពេលបង្ហោះ៖ អេក្រង់ ឯកសារ ស្លាក និងមនុស្ស។</li><li>ពិនិត្យថានរណាអាចមើលការបង្ហោះរបស់អ្នក ហើយលុបរូបថតសាធារណៈចាស់ដែលបង្ហាញការិយាល័យ។</li><li>ផ្ទៀងផ្ទាត់សារដឹកជញ្ជូនដែលមិនបានរំពឹង តាមកម្មវិធីផ្លូវការរបស់ក្រុមហ៊ុនដឹកជញ្ជូន ឬលេខដែលអ្នកស្គាល់រួច។</li></ol><blockquote class="briefing-takeaway">រូបថតអាចផ្ទុកច្រើនជាងរូបភាព។ ពិនិត្យវាមុនពេលបង្ហោះ។</blockquote></div><footer class="briefing-footer"><p>ករណីប្រឌិត · គ្មានព័ត៌មានអតិថិជន</p><a class="text-link" href="#contact" data-package="Awareness Starter">ពិនិត្យអ្វីដែលក្រុមរបស់អ្នកចែករំលែក <svg class="icon" aria-hidden="true"><use href="#icon-arrow"></use></svg></a></footer>',

      "news.5":
        '<header class="briefing-head"><div class="briefing-kicker"><span class="briefing-stamp">ករណី 05</span><span class="briefing-cat">កម្មវិធីជំរិតទារប្រាក់</span><time datetime="2026-10-30">៣០ តុលា ២០២៦</time></div><h3>វិក្កយបត្រដែលបានអ៊ិនគ្រីបដ្រាយរួម</h3><p class="briefing-lede">វិក្កយបត្រអ្នកផ្គត់ផ្គង់មើលទៅធម្មតា។ វាបានអ៊ិនគ្រីបឯកសារក្នុងម៉ាស៊ីន និងថតរួម បន្ទាប់មកទុកសារជំរិតទារ។</p><ul class="briefing-meta"><li>អាន ៤ នាទី</li><li>សេណារីយ៉ូប្រឌិត</li><li>សេចក្តីសង្ខេបការពារ</li></ul></header><div class="briefing-body"><p>បុគ្គលិកម្នាក់បានទទួលអ៊ីមែលដែលមើលទៅដូចវិក្កយបត្រអ្នកផ្គត់ផ្គង់ ហើយបានបើកឯកសារភ្ជាប់។ ឯកសារឈប់បើក។ សារជំរិតទារបានលេចឡើង ហើយថតរួមរបស់ក្រុមហ៊ុនមិនអាចចូលបាន។</p><p>កម្មវិធីជំរិតទារអ៊ិនគ្រីបឯកសារយ៉ាងលឿន ហើយរីករាលដាលទៅដ្រាយដែលភ្ជាប់។ ដោយសារថតរួមត្រូវបានភ្ជាប់ទៅកុំព្យូទ័រ ការខូចខាតមិនកំណត់ត្រឹមតុមួយទេ។</p><p>អ្នកគ្រប់គ្រងមកដល់សួរថាហេតុអ្វីក្រុមមិនអាចបើកឯកសារ។ ចម្លើយមាននៅលើអេក្រង់រួចហើយ។</p><div class="briefing-turn"><span class="mono">ចំណុចរបត់</span><p>ឯកសារភ្ជាប់មួយ ដ្រាយភ្ជាប់មួយ។ វិក្កយបត្រនោះមិនមែនវិក្កយបត្រទេ៖ វាជាវិធីដឹកជញ្ជូនមេរោគ។</p></div><h4>សញ្ញាគ្រោះថ្នាក់ដែលត្រូវស្គាល់</h4><ul class="point-list"><li>វិក្កយបត្រដែលមិនបានរំពឹង ទោះបីមកពីអ្នកផ្គត់ផ្គង់ដែលអ្នកស្គាល់។</li><li>សម្ពាធឱ្យបើក ឬបង់លុយឆាប់ៗ។</li><li>ឯកសារដែលបើក macro ឬឯកសារភ្ជាប់ជាកម្មវិធី។</li><li>ឯកសារត្រូវបានប្តូរឈ្មោះជាមួយកន្ទុយមិនស្គាល់ ឬកំណត់ចំណាំដែលទាមទារការបង់ប្រាក់។</li><li>កំហុសពេលបើកដ្រាយរួម។</li></ul><h4>អ្វីដែលត្រូវធ្វើ</h4><ol class="action-list"><li>ផ្ទៀងផ្ទាត់រាល់វិក្កយបត្រ តាមលេខទូរស័ព្ទដែលអ្នកមានរួច មិនមែនតាមអាសយដ្ឋាន reply-to ក្នុងអ៊ីមែល។</li><li>កុំបើកឯកសារភ្ជាប់ដែលអ្នកមិនបានរំពឹង។ សុំឱ្យអ្នកផ្គត់ផ្គង់បញ្ជាក់តាមឆានែលដាច់ដោយឡែក។</li><li>រក្សា backup ក្រៅបណ្តាញ ឬមិនអាចកែប្រែ ហើយសាកល្បងការស្តារឡើងវិញ មុនពេលត្រូវការ។</li><li>ប្រសិនបើកើតឡើង៖ ផ្តាច់ម៉ាស៊ីនពីបណ្តាញ កុំបង់លុយ រាយការណ៍ទៅ IT ហើយអនុវត្តតាមផែនការឧបទ្ទវហេតុ។</li></ol><blockquote class="briefing-takeaway">backup កំណត់ពីរបៀបដែលរឿងជំរិតទារប្រាក់បញ្ចប់។ សាកល្បងវាជាមុន។</blockquote></div><footer class="briefing-footer"><p>ករណីប្រឌិត · គ្មានព័ត៌មានអតិថិជន</p><a class="text-link" href="#contact" data-package="Security policy or tabletop">អនុវត្តផែនការឧបទ្ទវហេតុរបស់អ្នក <svg class="icon" aria-hidden="true"><use href="#icon-arrow"></use></svg></a></footer>',

      "news.6":
        '<header class="briefing-head"><div class="briefing-kicker"><span class="briefing-stamp">ករណី 06</span><span class="briefing-cat">បច្ចេកទេសសង្គម</span><time datetime="2026-10-27">២៧ តុលា ២០២៦</time></div><h3>CV ដែលរង់ចាំនៅក្នុងថត Downloads</h3><p class="briefing-lede">បុគ្គលិកបានធ្វើអ្វីដែលត្រឹមត្រូវ បន្ទាប់មកបានបំភ្លេចវា។ ប៉ុន្មានថ្ងៃក្រោយមក ឯកសារនៅតែមាននៅទីនោះ។</p><ul class="briefing-meta"><li>អាន ៥ នាទី</li><li>សេណារីយ៉ូប្រឌិត</li><li>សេចក្តីសង្ខេបការពារ</li></ul></header><div class="briefing-body"><p>មនុស្សចម្លែកម្នាក់នៅ Telegram បានផ្ញើ CV មួយ ហើយសុំឱ្យពិនិត្យ។ ឯកសារនោះជា <code>CV.pdf.exe</code> ប៉ុន្តែ Windows បង្ហាញ <code>CV.pdf</code>។ បុគ្គលិកមិនបានបើកវា ហើយពិនិត្យជាមួយ VirusTotal ជាមុន។</p><p>លទ្ធផលគឺរកមិនឃើញអ្វីទាល់តែសោះ។ មិត្តរួមការងារបានព្រមានថា ការរកមិនឃើញមិនមែនជាការធានាទេ ជាពិសេសសម្រាប់មេរោគថ្មី ឬដែលបង្កើតឡើងដោយឡែក។ បុគ្គលិកបានទុកឯកសារនៅ Downloads ហើយបន្តទៅមុខ។</p><p>ប៉ុន្មានថ្ងៃក្រោយមក ពេលរៀបចំថត គាត់បានចុចពីរដងលើ “CV.pdf”។ ម៉ាស៊ីនចាប់ផ្តើមប្រព្រឹត្តចម្លែក។</p><div class="briefing-turn"><span class="mono">ចំណុចរបត់</span><p>ការព្រមានត្រូវបានធ្វើតាម បន្ទាប់មកត្រូវបានបំភ្លេច។ ឯកសារគ្រោះថ្នាក់មិនត្រូវបានលុបទេ។</p></div><h4>សញ្ញាគ្រោះថ្នាក់ដែលត្រូវស្គាល់</h4><ul class="point-list"><li>កន្ទុយពីរដង ដូចជា <code>.pdf.exe</code> ឬកន្ទុយឯកសារដែល Windows លាក់។</li><li>CV ដែលមិនបានស្នើ ពីអ្នកផ្ញើមិនស្គាល់។</li><li>ការស្កេនស្អាត ត្រូវបានចាត់ទុកជាការធានា។</li><li>ឯកសារសង្ស័យត្រូវបានទុកនៅ Downloads “សម្រាប់ពេលក្រោយ”។</li></ul><h4>អ្វីដែលត្រូវធ្វើ</h4><ol class="action-list"><li>បង្ហាញកន្ទុយឯកសារ ហើយពិនិត្យលក្ខណៈសម្បត្តិឯកសារ មុនពេលបើកវា។</li><li>ផ្ទៀងផ្ទាត់អ្នកផ្ញើតាមឆានែលដាច់ដោយឡែក។ អ្នកដាក់ពាក្យពិតអាចផ្ញើ PDF ធម្មតាបាន។</li><li>ប្រសិនបើចាំបាច់ត្រូវពិនិត្យ សូមប្រើ sandbox ឬសួរ IT។ កុំដំណើរការវាលើម៉ាស៊ីនការងាររបស់អ្នក។</li><li>លុបឯកសារដែលអ្នកមិនត្រូវការ។ ប្រសិនបើវាដំណើរការ ផ្តាច់ពីបណ្តាញ ហើយរាយការណ៍ភ្លាមៗ។</li></ol><blockquote class="briefing-takeaway">ការរកមិនឃើញសូន្យ គឺជាចំណុចទិន្នន័យមួយ មិនមែនជាការធានាទេ។ លុបអ្វីដែលអ្នកមិនត្រូវការ។</blockquote></div><footer class="briefing-footer"><p>ករណីប្រឌិត · គ្មានព័ត៌មានអតិថិជន</p><a class="text-link" href="#contact" data-package="Awareness Starter">បន្ថែមការត្រួតពិនិត្យឯកសារទៅការបណ្តុះបណ្តាល <svg class="icon" aria-hidden="true"><use href="#icon-arrow"></use></svg></a></footer>'
    }
  };

  /* Placeholders (attributes, not text). */
  var placeholderDict = {
    km: {
      "For example: we have one public website, 15 staff, and a client audit in June.":
        "ឧទាហរណ៍៖ យើងមានគេហទំព័រសាធារណៈមួយ បុគ្គលិក ១៥ នាក់ និងសវនកម្មអតិថិជននៅខែមិថុនា។"
    }
  };

  /* Exact English text -> Khmer. */
  var dict = {
    km: {
      /* ---------- Header ---------- */
      "Services": "សេវាកម្ម",
      "Packages": "កញ្ចប់សេវា",
      "How it works": "របៀបធ្វើការ",
      "Training": "ការបណ្តុះបណ្តាល",
      "Newsroom": "ព័ត៌មាន",
      "FAQ": "សំណួរញឹកញាប់",
      "Start a conversation": "ចាប់ផ្តើមការសន្ទនា",

      /* ---------- Hero ---------- */
      "Security awareness training & penetration testing · Cambodia":
        "ការបណ្តុះបណ្តាលសន្តិសុខ និងការធ្វើតេស្តជ្រៀតចូល · កម្ពុជា",
      "Practical awareness training your team will remember, backed by hands-on testing of your website and network. We teach people to spot the scams, then check the systems they rely on — and hand you a short list of fixes, not a pile of jargon.":
        "ការបណ្តុះបណ្តាលសន្តិសុខជាក់ស្តែង ដែលក្រុមការងាររបស់អ្នកនឹងចងចាំ រួមផ្សំនឹងការធ្វើតេស្តលើគេហទំព័រ និងបណ្តាញរបស់អ្នក។ យើងបង្រៀនមនុស្សឱ្យស្គាល់ការបោកប្រាស់ បន្ទាប់មកពិនិត្យប្រព័ន្ធដែលពួកគេពឹងផ្អែកលើ — ហើយផ្តល់ជូនអ្នកនូវបញ្ជីដំណោះស្រាយខ្លីៗ មិនមែនពាក្យបច្ចេកទេសច្រើននោះទេ។",
      "See packages": "មើលកញ្ចប់សេវា",
      "Try the phishing example": "សាកល្បងឧទាហរណ៍ឆបោក",
      "Written scope before testing": "កំណត់វិសាលភាពជាលាយលក្ខណ៍អក្សរ មុនពេលតេស្ត",
      "Plain-English debrief": "សេចក្តីសង្ខេបជាភាសាងាយស្រួល",
      "No hand-offs": "មិនមានការផ្ទេរការងារ",
      "Built for small businesses, hotels, schools, clinics, and NGOs.":
        "សម្រាប់អាជីវកម្មខ្នាតតូច សណ្ឋាគារ សាលារៀន គ្លីនិក និងអង្គការមិនមែនរដ្ឋាភិបាល។",
      "Scope agreed in one call": "ព្រមព្រៀងក្នុងការហៅមួយ",
      "Illustrative finding": "ឧទាហរណ៍ការរកឃើញ",
      "High": "ខ្ពស់",
      "WEBSITE / LOGIN": "គេហទំព័រ / ចូលប្រើ",
      "Old password reset links never expire.": "តំណកំណត់ពាក្យសម្ងាត់ចាស់មិនផុតកំណត់ឡើយ។",
      "A reset link still worked 14 days later. It also worked after the account password had been changed.":
        "តំណកំណត់ឡើងវិញនៅតែដំណើរការ ១៤ ថ្ងៃក្រោយមក។ វាក៏ដំណើរការផងដែរ បន្ទាប់ពីពាក្យសម្ងាត់គណនីត្រូវបានផ្លាស់ប្តូរ។",
      "Risk": "ហានិភ័យ",
      "Fix": "ដំណោះស្រាយ",
      "Expire each token after one use. Invalidate it when the password changes.":
        "ធ្វើឱ្យតូខេននីមួយៗផុតកំណត់បន្ទាប់ពីប្រើម្តង។ ធ្វើឱ្យវាចាក់សុពលភាពនៅពេលពាក្យសម្ងាត់ផ្លាស់ប្តូរ។",
      "Possible account takeover": "អាចគ្រប់គ្រងគណនីដោយអ្នកដទៃ",
      "CVSS-style rating": "ការវាយតម្លៃតាម CVSS",
      "Fix verified": "បានផ្ទៀងផ្ទាត់",
      "Sample only. No client details are shown.": "គំរូតែប៉ុណ្ណោះ។ មិនបង្ហាញព័ត៌មានអតិថិជនទេ។",

      /* ---------- Trust strip ---------- */
      "How we work": "របៀបដែលយើងធ្វើការ",
      "OWASP Top 10 coverage": "គ្របដណ្តប់ OWASP Top 10",
      "CVSS risk ratings": "ការវាយតម្លៃហានិភ័យ CVSS",
      "Signed rules of engagement": "ច្បាប់នៃការចូលរួមដែលបានចុះហត្ថលេខា",
      "Fix-first reports": "របាយការណ៍ផ្តោតលើដំណោះស្រាយមុនគេ",

      /* ---------- Services ---------- */
      "What we do": "អ្វីដែលយើងធ្វើ",
      "Train your people. Test your systems.": "បណ្តុះបណ្តាលមនុស្សរបស់អ្នក។ តេស្តប្រព័ន្ធរបស់អ្នក។",
      "Most teams start with awareness training. Add a penetration test when you want the systems checked too. Every job begins with a short scope, so you know what is tested and what is not.":
        "ក្រុមការងារភាគច្រើនចាប់ផ្តើមជាមួយការបណ្តុះបណ្តាលសន្តិសុខ។ បន្ថែមការធ្វើតេស្តជ្រៀតចូល នៅពេលអ្នកចង់ពិនិត្យប្រព័ន្ធផងដែរ។ រាល់ការងារចាប់ផ្តើមដោយវិសាលភាពខ្លីៗ ដើម្បីអ្នកដឹងថាអ្វីត្រូវតេស្ត និងអ្វីមិនត្រូវ។",
      "Awareness training": "ការបណ្តុះបណ្តាលសន្តិសុខ",
      "A practical session for non-technical staff: spotting scams, handling passwords, and reporting mistakes fast.":
        "វគ្គជាក់ស្តែងសម្រាប់បុគ្គលិកដែលមិនមែនជាអ្នកបច្ចេកទេស៖ ការស្គាល់ការបោកប្រាស់ ការគ្រប់គ្រងពាក្យសម្ងាត់ និងការរាយការណ៍កំហុសឱ្យបានឆាប់។",
      "Workshop": "សិក្ខាសាលា",
      "Quiz": "សំណួរតេស្ត",
      "Team plan": "ផែនការក្រុម",
      "Website testing": "ការតេស្តគេហទំព័រ",
      "We look for login flaws, broken access, unsafe uploads, and the bugs a scanner will miss.":
        "យើងរកមើលចន្លោះប្រហោងក្នុងការចូលប្រើ ការគ្រប់គ្រងសិទ្ធិខុស ការផ្ទុកឯកសារមិនមានសុវត្ថិភាព និងកំហុសដែលកម្មវិធីស្កេនរកមិនឃើញ។",
      "Websites": "គេហទំព័រ",
      "Web forms": "ទម្រង់បណ្តាញ",
      "APIs": "API",
      "Network & Wi-Fi testing": "ការតេស្តបណ្តាញ និង Wi-Fi",
      "We check what an attacker could reach from outside your office, inside it, or on your guest Wi-Fi.":
        "យើងពិនិត្យថាតើអ្នកវាយប្រហារអាចចូលដល់អ្វី ពីខាងក្រៅការិយាល័យ ខាងក្នុង ឬពី Wi-Fi ភ្ញៀវរបស់អ្នក។",
      "External": "ខាងក្រៅ",
      "Internal": "ខាងក្នុង",
      "Wi-Fi": "Wi-Fi",
      "Phishing simulation": "ការក្លែងធ្វើការឆបោក",
      "We send one safe, agreed test email. Your team gets a no-shame debrief, not a public leaderboard.":
        "យើងផ្ញើអ៊ីមែលតេស្តសុវត្ថិភាពមួយ ដែលបានយល់ព្រមជាមុន។ ក្រុមរបស់អ្នកទទួលបានការពន្យល់ដោយគ្មានការចំអក មិនមែនតារាងចំណាត់ថ្នាក់ជាសាធារណៈទេ។",
      "Agreed campaign": "យុទ្ធនាការយល់ព្រម",
      "Click report": "របាយការណ៍ចុច",
      "Policy & tabletop": "គោលនយោបាយ និងការសាកល្បង",
      "Short, usable security policies and a practice incident, so your team knows who does what when something goes wrong.":
        "គោលនយោបាយសន្តិសុខខ្លីៗ ដែលអាចប្រើបាន និងការសាកល្បងឧបទ្ទវហេតុ ដើម្បីឱ្យក្រុមរបស់អ្នកដឹងថានរណាធ្វើអ្វី នៅពេលមានបញ្ហា។",
      "Policies": "គោលនយោបាយ",
      "Incident practice": "ការអនុវត្តឧបទ្ទវហេតុ",
      "Retesting & scans": "ការតេស្តឡើងវិញ និងការស្កេន",
      "We check that fixes actually hold, and keep an eye on new exposure with a quarterly external scan.":
        "យើងពិនិត្យថាការកែតម្រូវពិតជាមានប្រសិទ្ធភាព ហើយតាមដានហានិភ័យថ្មី ជាមួយការស្កេនខាងក្រៅប្រចាំត្រីមាស។",
      "Fix checks": "ការត្រួតពិនិត្យការកែ",
      "Quarterly scan": "ការស្កេនប្រចាំត្រីមាស",

      /* ---------- Process ---------- */
      "Small team. Short chain. Clear answers.": "ក្រុមតូច។ ខ្សែសង្វាក់ខ្លី។ ចម្លើយច្បាស់លាស់។",
      "You talk to the same person from the first call to the final debrief. No hand-offs. No account manager reading from a script.":
        "អ្នកនិយាយជាមួយមនុស្សតែមួយ ចាប់ពីការហៅលើកដំបូង ដល់ការពន្យល់ចុងក្រោយ។ គ្មានការផ្ទេរការងារ។ គ្មានអ្នកគ្រប់គ្រងគណនីអានស្គ្រីប។",
      "Tell us what you need": "ប្រាប់យើងពីអ្វីដែលអ្នកត្រូវការ",
      "Scope": "វិសាលភាព",
      "A 30-minute call. We agree the targets, dates, stop conditions, and who can approve a test.":
        "ការហៅ ៣០ នាទី។ យើងព្រមព្រៀងលើគោលដៅ កាលបរិច្ឆេទ លក្ខខណ្ឌបញ្ឈប់ និងអ្នកដែលអាចអនុម័តការតេស្ត។",
      "Test": "តេស្ត",
      "We test by hand, with safe tooling. If we find something risky, we stop and call you.":
        "យើងតេស្តដោយដៃ ជាមួយឧបករណ៍សុវត្ថិភាព។ ប្រសិនបើរកឃើញអ្វីដែលមានហានិភ័យ យើងឈប់ ហើយទូរស័ព្ទទៅអ្នក។",
      "Report": "របាយការណ៍",
      "A one-page summary for leaders. Evidence for technical staff. A clear fix for every finding.":
        "សេចក្តីសង្ខេបមួយទំព័រសម្រាប់អ្នកដឹកនាំ។ ភស្តុតាងសម្រាប់បុគ្គលិកបច្ចេកទេស។ ដំណោះស្រាយច្បាស់លាស់សម្រាប់រាល់ការរកឃើញ។",
      "Retest": "តេស្តឡើងវិញ",
      "Fix the important things. We check them again and tell you what still needs work.":
        "កែអ្វីដែលសំខាន់។ យើងពិនិត្យឡើងវិញ ហើយប្រាប់អ្នកពីអ្វីដែលនៅតែត្រូវការកែ។",
      "Inside the report": "នៅក្នុងរបាយការណ៍",
      "No 100-page dump.": "គ្មានឯកសារ ១០០ ទំព័រគំនរនោះទេ។",
      "Bottom line": "ចំណុចសំខាន់",
      "What needs attention first.": "អ្វីដែលត្រូវយកចិត្តទុកដាក់មុនគេ។",
      "How serious it is, and why.": "វាធ្ងន់ធ្ងរប៉ុណ្ណា និងហេតុអ្វី។",
      "Evidence": "ភស្តុតាង",
      "What we saw, in plain view.": "អ្វីដែលយើងបានឃើញ យ៉ាងច្បាស់លាស់។",
      "What to change, step by step.": "អ្វីដែលត្រូវផ្លាស់ប្តូរ មួយជំហានម្តងៗ។",

      /* ---------- Packages ---------- */
      "Start with your people.": "ចាប់ផ្តើមជាមួយមនុស្សរបស់អ្នក។",
      "Awareness training is our core service, so most teams begin there. Add a penetration test when you want the systems checked too.":
        "ការបណ្តុះបណ្តាលសន្តិសុខគឺជាសេវាកម្មស្នូលរបស់យើង ដូច្នេះក្រុមភាគច្រើនចាប់ផ្តើមនៅទីនោះ។ បន្ថែមការធ្វើតេស្តជ្រៀតចូល នៅពេលអ្នកចង់ពិនិត្យប្រព័ន្ធផងដែរ។",
      "Indicative USD ranges. We confirm the scope and send a written quote before any work starts.":
        "ជួរតម្លៃប៉ាន់ស្មានជាដុល្លារ។ យើងបញ្ជាក់វិសាលភាព និងផ្ញើសម្រង់តម្លៃជាលាយលក្ខណ៍អក្សរ មុនពេលចាប់ផ្តើមការងារ។",
      "Travel and taxes are quoted separately. No lock-in contracts.":
        "ការធ្វើដំណើរ និងពន្ធត្រូវគិតដាច់ដោយឡែក។ គ្មានកិច្ចសន្យាចងភ្ជាប់ទេ។",
      "Not sure? Use the 3-question finder.": "មិនប្រាកដ? ប្រើឧបករណ៍រក ៣ សំណួរ។",
      "01 / your people": "០១ / មនុស្សរបស់អ្នក",
      "02 / one target": "០២ / គោលដៅមួយ",
      "03 / baseline": "០៣ / មូលដ្ឋាន",
      "04 / every quarter": "០៤ / រាល់ត្រីមាស",
      "05 / test + train": "០៥ / តេស្ត + បណ្តុះបណ្តាល",
      "06 / ongoing": "០៦ / បន្តបន្ទាប់",
      "Core service": "សេវាស្នូល",
      "For teams of 10–50 who handle email and money.": "សម្រាប់ក្រុម ១០–៥០ នាក់ ដែលប្រើអ៊ីមែល និងគ្រប់គ្រងហិរញ្ញវត្ថុ។",
      "For one website, API, or small network.": "សម្រាប់គេហទំព័រមួយ API មួយ ឬបណ្តាញតូចមួយ។",
      "For a team with no security programme yet.": "សម្រាប់ក្រុមដែលមិនទាន់មានកម្មវិធីសន្តិសុខ។",
      "For teams that want the habit to stick, not just one session.":
        "សម្រាប់ក្រុមដែលចង់ឱ្យទម្លាប់នេះស្ថិតស្ថេរ មិនមែនត្រឹមវគ្គមួយប៉ុណ្ណោះទេ។",
      "For a full annual check, or a client or audit deadline.":
        "សម្រាប់ការត្រួតពិនិត្យប្រចាំឆ្នាំ ឬកាលកំណត់អតិថិជន ឬសវនកម្ម។",
      "For steady cover without a full-time security hire.":
        "សម្រាប់ការគាំទ្រជាប់លាប់ ដោយគ្មានការជួលអ្នកសន្តិសុខពេញម៉ោង។",
      "Three-hour workshop": "សិក្ខាសាលា ៣ ម៉ោង",
      "One phishing simulation": "ការក្លែងធ្វើឆបោកមួយ",
      "10-question quiz": "សំណួរតេស្ត ១០",
      "Manager summary": "សេចក្តីសង្ខេបសម្រាប់អ្នកគ្រប់គ្រង",
      "Take-home team checklist": "បញ្ជីត្រួតពិនិត្យសម្រាប់ក្រុម យកទៅផ្ទះ",
      "Manual testing, not just a scan": "ការតេស្តដោយដៃ មិនមែនត្រឹមការស្កេនទេ",
      "Evidence and risk ratings": "ភស្តុតាង និងការវាយតម្លៃហានិភ័យ",
      "Practical fix guidance": "ការណែនាំដំណោះស្រាយជាក់ស្តែង",
      "Debrief with your tech team": "ការពន្យល់ជាមួយក្រុមបច្ចេកទេសរបស់អ្នក",
      "One retest of critical fixes": "ការតេស្តឡើងវិញមួយលើការកែសំខាន់ៗ",
      "External vulnerability scan": "ការស្កេនចន្លោះប្រហោងខាងក្រៅ",
      "Review of one public website": "ការត្រួតពិនិត្យគេហទំព័រសាធារណៈមួយ",
      "One-page risk summary": "សេចក្តីសង្ខេបហានិភ័យមួយទំព័រ",
      "30-day fix plan": "ផែនការកែ ៣០ ថ្ងៃ",
      "45-minute walkthrough": "ការពន្យល់ ៤៥ នាទី",
      "Quarterly phishing simulation and debrief": "ការក្លែងធ្វើឆបោក និងការពន្យល់ប្រចាំត្រីមាស",
      "Monthly 10-minute micro-lesson": "មេរៀនខ្លី ១០ នាទី ប្រចាំខែ",
      "Short quarterly manager report": "របាយការណ៍ខ្លីសម្រាប់អ្នកគ្រប់គ្រង ប្រចាំត្រីមាស",
      "Refreshed team checklist": "បញ្ជីត្រួតពិនិត្យក្រុម ដែលបានធ្វើបច្ចុប្បន្នភាព",
      "New-starter awareness pack": "កញ្ចប់ណែនាំសន្តិសុខសម្រាប់បុគ្គលិកថ្មី",
      "Priority slot for the annual workshop": "កន្លែងអាទិភាពសម្រាប់សិក្ខាសាលាប្រចាំឆ្នាំ",
      "Focused penetration test": "ការតេស្តជ្រៀតចូលផ្តោត",
      "Three-hour awareness workshop": "សិក្ខាសាលាសន្តិសុខ ៣ ម៉ោង",
      "Retest of critical findings": "ការតេស្តឡើងវិញលើការរកឃើញសំខាន់ៗ",
      "Executive summary and roadmap": "សេចក្តីសង្ខេបអ្នកដឹកនាំ និងផែនទីបង្ហាញផ្លូវ",
      "Tabletop exercise with your team": "ការសាកល្បងលើតុ ជាមួយក្រុមរបស់អ្នក",
      "Quarterly external vulnerability scan": "ការស្កេនចន្លោះប្រហោងខាងក្រៅ ប្រចាំត្រីមាស",
      "Policy writing or updates": "ការសរសេរ ឬធ្វើបច្ចុប្បន្នភាពគោលនយោបាយ",
      "Four hours of advice each month": "ការផ្តល់យោបល់ ៤ ម៉ោង ក្នុងមួយខែ",
      "Annual awareness refresher": "ការរំលឹកសន្តិសុខប្រចាំឆ្នាំ",
      "One-page monthly risk note": "កំណត់ចំណាំហានិភ័យមួយទំព័រ ប្រចាំខែ",
      "Priority scheduling for projects": "ការកំណត់កាលវិភាគអាទិភាពសម្រាប់គម្រោង",
      "Ask about Awareness Starter": "សួរអំពី Awareness Starter",
      "Ask about a penetration test": "សួរអំពីការតេស្តជ្រៀតចូល",
      "Ask about Baseline Check": "សួរអំពី Baseline Check",
      "Ask about the awareness programme": "សួរអំពីកម្មវិធីសន្តិសុខ",
      "Ask about Complete Check": "សួរអំពី Complete Check",
      "Ask about the monthly plan": "សួរអំពីគម្រោងប្រចាំខែ",
      "USD / month": "ដុល្លារ / ខែ",
      "Need a mix?": "ត្រូវការបញ្ចូលគ្នា?",
      "Tell us what you are protecting and we will build a small scope around it.":
        "ប្រាប់យើងពីអ្វីដែលអ្នកកំពុងការពារ ហើយយើងនឹងបង្កើតវិសាលភាពតូចមួយជុំវិញវា។",
      "Ask for a custom scope": "ស្នើសុំវិសាលភាពផ្ទាល់ខ្លួន",
      "01 / Awareness": "០១ / ការយល់ដឹងសន្តិសុខ",
      "02 / Security checks": "០២ / ការត្រួតពិនិត្យសន្តិសុខ",
      "Start here. This is the core service — a workshop or a plan that keeps the habit going.":
        "ចាប់ផ្តើមនៅទីនេះ។ នេះជាសេវាស្នូល — សិក្ខាសាលាមួយ ឬគម្រោងដែលធ្វើឱ្យទម្លាប់នេះបន្តទៅមុខ។",
      "When systems need testing.": "នៅពេលប្រព័ន្ធត្រូវការការតេស្ត។",
      "Add a penetration test, a baseline scan, or monthly cover.":
        "បន្ថែមការតេស្តជ្រៀតចូល ការស្កេនមូលដ្ឋាន ឬការគាំទ្រប្រចាំខែ។",
      "One-off workshop": "សិក្ខាសាលាមួយលើក",
      "For teams of 10–50. $120–$180 for 10–25 staff; $180–$250 for 26–50.":
        "សម្រាប់ក្រុម ១០–៥០ នាក់។ ១២០–១៨០ ដុល្លារ សម្រាប់ ១០–២៥ នាក់; ១៨០–២៥០ ដុល្លារ សម្រាប់ ២៦–៥០ នាក់។",
      "Monthly plan": "គម្រោងប្រចាំខែ",
      "Up to 10 users.": "រហូតដល់ ១០ អ្នកប្រើ។",
      "Up to 30 users.": "រហូតដល់ ៣០ អ្នកប្រើ។",
      "Up to 100 users.": "រហូតដល់ ១០០ អ្នកប្រើ។",
      "For teams with no security programme yet.": "សម្រាប់ក្រុមដែលមិនទាន់មានកម្មវិធីសន្តិសុខ។",
      "Video library": "បណ្ណាល័យវីដេអូ",
      "Monthly quiz": "សំណួរតេស្តប្រចាំខែ",
      "Monthly progress report": "របាយការណ៍វឌ្ឍនភាពប្រចាំខែ",
      "Everything in Lite": "អ្វីៗទាំងអស់ក្នុង Lite",
      "One online session every quarter": "វគ្គអនឡាញមួយ រាល់ត្រីមាស",
      "Everything in Team": "អ្វីៗទាំងអស់ក្នុង Team",
      "Phishing simulation every six months": "ការក្លែងធ្វើការឆបោក រាល់ប្រាំមួយខែ",
      "One on-site or online refresher each year": "វគ្គរំលឹកនៅនឹងកន្លែង ឬតាមអនឡាញ មួយដងក្នុងមួយឆ្នាំ",
      "Ask about Awareness Lite": "សួរអំពី Awareness Lite",
      "Ask about Awareness Team": "សួរអំពី Awareness Team",
      "Ask about Awareness Business": "សួរអំពី Awareness Business",
      "Entry check": "ការត្រួតពិនិត្យចាប់ផ្តើម",
      "One target": "គោលដៅមួយ",
      "For one app, API, mobile app, or small network.":
        "សម្រាប់កម្មវិធីមួយ API កម្មវិធីទូរស័ព្ទ ឬបណ្តាញតូចមួយ។",
      "One web app review": "ការត្រួតពិនិត្យកម្មវិធីគេហទំព័រមួយ",
      "Test + train": "តេស្ត + បណ្តុះបណ្តាល",
      "Penetration test": "ការតេស្តជ្រៀតចូល",
      "One-day workshop": "សិក្ខាសាលាមួយថ្ងៃ",
      "Tabletop exercise": "ការសាកល្បងលើតុ",
      "Ongoing": "បន្តបន្ទាប់",
      "Policy support": "ការគាំទ្រគោលនយោបាយ",

      /* ---------- Finder ---------- */
      "Not sure where to start?": "មិនប្រាកដថាចាប់ផ្តើមពីណា?",
      "Three questions. One sensible start.": "បីសំណួរ។ ការចាប់ផ្តើមសមហេតុផលមួយ។",
      "No email needed. We will point you to the smallest package that fits. You can change the scope later.":
        "មិនត្រូវការអ៊ីមែលទេ។ យើងនឹងណែនាំអ្នកទៅកញ្ចប់តូចបំផុតដែលសមស្រប។ អ្នកអាចផ្លាស់ប្តូរវិសាលភាពនៅពេលក្រោយ។",
      "What needs attention first?": "អ្វីដែលត្រូវយកចិត្តទុកដាក់មុនគេ?",
      "A website": "គេហទំព័រមួយ",
      "Our people and email": "មនុស្ស និងអ៊ីមែលរបស់យើង",
      "Our office network": "បណ្តាញការិយាល័យរបស់យើង",
      "Ongoing cover": "ការគាំទ្របន្តបន្ទាប់",
      "When do you need it?": "តើអ្នកត្រូវការវានៅពេលណា?",
      "This month": "ខែនេះ",
      "In 1–3 months": "ក្នុងរយៈពេល ១–៣ ខែ",
      "Just exploring": "គ្រាន់តែស្វែងយល់",
      "How many people are on your team?": "តើក្រុមរបស់អ្នកមានមនុស្សប៉ុន្មាននាក់?",
      "Show my starting point": "បង្ហាញចំណុចចាប់ផ្តើមរបស់ខ្ញុំ",
      "Your starting point": "ចំណុចចាប់ផ្តើមរបស់អ្នក",
      "A short scoping call will confirm the target, dates, and final quote.":
        "ការហៅកំណត់វិសាលភាពខ្លីនឹងបញ្ជាក់គោលដៅ កាលបរិច្ឆេទ និងតម្លៃចុងក្រោយ។",
      "We will size the session to your team and agree one safe phishing campaign. No blaming anyone who clicks.":
        "យើងនឹងកំណត់ទំហំវគ្គសម្រាប់ក្រុមរបស់អ្នក ហើយព្រមព្រៀងយុទ្ធនាការឆបោកសុវត្ថិភាពមួយ។ គ្មានការបន្ទោសនរណាម្នាក់ពីការចុច។",
      "A short check will show where you stand before you commit to a full test. It is the smallest sensible first step.":
        "ការត្រួតពិនិត្យខ្លីនឹងបង្ហាញថាអ្នកស្ថិតនៅណា មុនពេលអ្នកប្តេជ្ញាធ្វើតេស្តពេញលេញ។ វាជាជំហានដំបូងតូចបំផុតដែលសមហេតុផល។",
      "We will confirm the target and test window, then send a written quote. The report ends with fixes your team can act on.":
        "យើងនឹងបញ្ជាក់គោលដៅ និងពេលវេលាតេស្ត បន្ទាប់មកផ្ញើសម្រង់តម្លៃជាលាយលក្ខណ៍អក្សរ។ របាយការណ៍បញ្ចប់ដោយដំណោះស្រាយដែលក្រុមរបស់អ្នកអាចអនុវត្តបាន។",
      "We will agree a quarterly phishing plan and a short monthly lesson, then send a plain report after each round.":
        "យើងនឹងព្រមព្រៀងផែនការឆបោកប្រចាំត្រីមាស និងមេរៀនខ្លីប្រចាំខែ បន្ទាប់មកផ្ញើរបាយការណ៍សាមញ្ញបន្ទាប់ពីជុំនីមួយៗ។",
      "We will review your current setup and propose a small monthly scope: scans, policy help, and a few hours of advice.":
        "យើងនឹងពិនិត្យការរៀបចំបច្ចុប្បន្នរបស់អ្នក ហើយស្នើវិសាលភាពប្រចាំខែតូចមួយ៖ ការស្កេន ជំនួយគោលនយោបាយ និងការផ្តល់យោបល់ពីរបីម៉ោង។",
      "A monthly plan for up to 10 users: a short video library, a monthly quiz, and a plain progress report.":
        "គម្រោងប្រចាំខែសម្រាប់អ្នកប្រើរហូតដល់ ១០ នាក់៖ បណ្ណាល័យវីដេអូខ្លី សំណួរតេស្តប្រចាំខែ និងរបាយការណ៍វឌ្ឍនភាពសាមញ្ញ។",
      "Everything in Lite, plus one online session every quarter so the habit keeps going.":
        "អ្វីៗទាំងអស់ក្នុង Lite បូករួមវគ្គអនឡាញមួយ រាល់ត្រីមាស ដើម្បីឱ្យទម្លាប់នេះបន្តទៅមុខ។",
      "Everything in Team, plus a phishing simulation twice a year and an annual refresher.":
        "អ្វីៗទាំងអស់ក្នុង Team បូករួមការក្លែងធ្វើការឆបោកពីរដងក្នុងមួយឆ្នាំ និងវគ្គរំលឹកប្រចាំឆ្នាំ។",
      "Talk about this package": "និយាយអំពីកញ្ចប់នេះ",
      "Change answers": "ផ្លាស់ប្តូរចម្លើយ",

      /* ---------- Training ---------- */
      "Security awareness": "ការយល់ដឹងពីសន្តិសុខ",
      "Your team is the front door.": "ក្រុមរបស់អ្នកគឺជាទ្វារខាងមុខ។",
      "Most attacks start with a message that looks normal. We teach people to pause, check, and report — without blaming anyone for clicking.":
        "ការវាយប្រហារភាគច្រើនចាប់ផ្តើមដោយសារសារដែលមើលទៅធម្មតា។ យើងបង្រៀនមនុស្សឱ្យផ្អាក ពិនិត្យ និងរាយការណ៍ — ដោយមិនបន្ទោសនរណាម្នាក់ពីការចុច។",
      "Two sessions to choose from: 2 hours for the essentials, or 3 hours with hands-on practice.":
        "ជម្រើសពីរវគ្គ៖ ២ ម៉ោងសម្រាប់មូលដ្ឋាន ឬ ៣ ម៉ោងជាមួយការអនុវត្តផ្ទាល់។",
      "2-hour session": "វគ្គ ២ ម៉ោង",
      "Awareness essentials": "មូលដ្ឋានសន្តិសុខ",
      "Up to 30 people": "រហូតដល់ ៣០ នាក់",
      "The core habits, in one half-morning or half-afternoon. Good for busy teams who need the basics.":
        "ទម្លាប់ស្នូល ក្នុងកន្លះព្រឹក ឬកន្លះល្ងាច។ សមស្របសម្រាប់ក្រុមរវល់ ដែលត្រូវការមូលដ្ឋាន។",
      "Why small teams get targeted": "ហេតុអ្វីក្រុមតូចៗត្រូវបានកំណត់គោលដៅ",
      "The scams that actually reach Cambodian businesses.": "ការបោកប្រាស់ដែលពិតជាទៅដល់អាជីវកម្មកម្ពុជា។",
      "The five pressure tricks": "ល្បិចសម្ពាធ ៥ ប្រភេទ",
      "Urgency, authority, fear, curiosity, and rewards.": "ភាពបន្ទាន់ អាជ្ញាធរ ការភ័យខ្លាច ការចង់ដឹង និងរង្វាន់។",
      "Break": "សម្រាក",
      "Email, SMS, and messaging scams": "ការបោកប្រាស់អ៊ីមែល SMS និងការផ្ញើសារ",
      "Read the sender, check the link, and know when to stop.": "អានឈ្មោះអ្នកផ្ញើ ពិនិត្យតំណ និងដឹងពេលដែលត្រូវឈប់។",
      "Passwords and two-step login": "ពាក្យសម្ងាត់ និងការចូលពីរជំហាន",
      "Simple habits that protect the whole team.": "ទម្លាប់សាមញ្ញ ដែលការពារក្រុមទាំងមូល។",
      "What to do when you click": "អ្វីដែលត្រូវធ្វើ នៅពេលអ្នកចុច",
      "Report fast, and why no one gets blamed.": "រាយការណ៍ឱ្យលឿន និងហេតុអ្វីគ្មាននរណាត្រូវបន្ទោស។",
      "Quiz and close": "សំណួរតេស្ត និងបញ្ចប់",
      "Ten questions and one short action list.": "សំណួរ ១០ និងបញ្ជីសកម្មភាពខ្លីមួយ។",
      "Book the 2-hour session": "កក់វគ្គ ២ ម៉ោង",
      "3-hour session": "វគ្គ ៣ ម៉ោង",
      "Most chosen": "ពេញនិយមបំផុត",
      "Awareness working session": "វគ្គអនុវត្តសន្តិសុខ",
      "Up to 25 people": "រហូតដល់ ២៥ នាក់",
      "Everything in the essentials, plus a phishing debrief and a live social-engineering practice with your team.":
        "អ្វីៗទាំងអស់ក្នុងមូលដ្ឋាន បន្ថែមការពន្យល់ឆបោក និងការអនុវត្តបច្ចេកទេសសង្គមផ្ទាល់ជាមួយក្រុមរបស់អ្នក។",
      "Opening and live examples": "ការបើក និងឧទាហរណ៍ផ្ទាល់",
      "Real messages your staff may have already received.": "សារពិតដែលបុគ្គលិករបស់អ្នកប្រហែលជាបានទទួលរួចហើយ។",
      "Phishing simulation debrief": "ការពន្យល់ការក្លែងធ្វើឆបោក",
      "What the test email got right, and what to do next time.": "អ្វីដែលអ៊ីមែលតេស្តធ្វើបានត្រឹមត្រូវ និងអ្វីដែលត្រូវធ្វើលើកក្រោយ។",
      "Calls, front desks, and social engineering": "ការហៅទូរស័ព្ទ តុព័ត៌មាន និងបច្ចេកទេសសង្គម",
      "Practice a real conversation and a safe response.": "អនុវត្តការសន្ទនាពិត និងការឆ្លើយតបប្រកបដោយសុវត្ថិភាព។",
      "Quiz and team action plan": "សំណួរតេស្ត និងផែនការសកម្មភាពក្រុម",
      "Ten questions, one clear list of next steps.": "សំណួរ ១០ បញ្ជីជំហានបន្ទាប់ច្បាស់លាស់មួយ។",
      "Close": "បញ្ចប់",
      "Book the 3-hour session": "កក់វគ្គ ៣ ម៉ោង",
      "Included in either session": "រួមបញ្ចូលក្នុងវគ្គទាំងពីរ",
      "On-site or online session": "វគ្គនៅនឹងកន្លែង ឬតាមអ៊ីនធឺណិត",
      "Slide deck and trainer notes": "ស្លាយ និងកំណត់ចំណាំគ្រូបង្វឹក",
      "10-question quiz and answer guide": "សំណួរតេស្ត ១០ និងមគ្គុទ្ទេសក៍ចម្លើយ",
      "Phishing simulation and debrief (3-hour)": "ការក្លែងធ្វើឆបោក និងការពន្យល់ (៣ ម៉ោង)",
      "Manager summary with next steps": "សេចក្តីសង្ខេបសម្រាប់អ្នកគ្រប់គ្រង ជាមួយជំហានបន្ទាប់",
      "“Teach people to pause, check, and report. That is the habit that stops most attacks.”":
        "“បង្រៀនមនុស្សឱ្យផ្អាក ពិនិត្យ និងរាយការណ៍។ នោះគឺជាទម្លាប់ដែលរារាំងការវាយប្រហារភាគច្រើន។”",
      "The Grand Testing training principle": "គោលការណ៍បណ្តុះបណ្តាលរបស់ Grand Testing",

      /* ---------- Contact ---------- */
      "Start here": "ចាប់ផ្តើមនៅទីនេះ",
      "Tell us what needs checking.": "ប្រាប់យើងពីអ្វីដែលត្រូវពិនិត្យ។",
      "A useful first message is short: what you want tested, roughly how many staff or users you have, and when you need it.":
        "សារដំបូងដែលមានប្រយោជន៍គឺខ្លី៖ អ្វីដែលអ្នកចង់តេស្ត ចំនួនបុគ្គលិក ឬអ្នកប្រើប្រហែលប៉ុន្មាន និងពេលដែលអ្នកត្រូវការ។",
      "Email": "អ៊ីមែល",
      "Phone": "ទូរស័ព្ទ",
      "You send a short brief.": "អ្នកផ្ញើសេចក្តីសង្ខេបខ្លី។",
      "We reply with questions or a scoping call.": "យើងឆ្លើយតបជាមួយសំណួរ ឬការហៅកំណត់វិសាលភាព។",
      "You get a written quote before work starts.": "អ្នកទទួលបានសម្រង់តម្លៃជាលាយលក្ខណ៍អក្សរ មុនពេលចាប់ផ្តើមការងារ។",
      "Message builder": "កម្មវិធីបង្កើតសារ",
      "Build a short brief.": "បង្កើតសេចក្តីសង្ខេបខ្លី។",
      "We will prepare a message you can send from your email app or copy it into a chat app. You stay in control of when it is sent.":
        "យើងនឹងរៀបចំសារដែលអ្នកអាចផ្ញើពីកម្មវិធីអ៊ីមែល ឬចម្លងទៅកម្មវិធីជជែក។ អ្នកនៅតែគ្រប់គ្រងពេលវេលានៃការផ្ញើ។",
      "Your name": "ឈ្មោះរបស់អ្នក",
      "Email or phone": "អ៊ីមែល ឬទូរស័ព្ទ",
      "Organisation": "អង្គភាព",
      "What do you need?": "តើអ្នកត្រូវការអ្វី?",
      "What should we know?": "តើយើងគួរដឹងអ្វី?",
      "Please fill in the required fields before preparing your message.":
        "សូមបំពេញវាលដែលចាំបាច់ មុនពេលរៀបចំសាររបស់អ្នក។",
      "Prepare my message": "រៀបចំសាររបស់ខ្ញុំ",
      "Send it through your own email or phone. Nothing is sent automatically. Contacting us does not authorize any testing.":
        "ផ្ញើវាតាមអ៊ីមែល ឬទូរស័ព្ទផ្ទាល់ខ្លួន។ គ្មានអ្វីត្រូវផ្ញើដោយស្វ័យប្រវត្តិទេ។ ការទាក់ទងយើងមិនអនុញ្ញាតការតេស្តណាមួយទេ។",
      "Your brief is ready": "សេចក្តីសង្ខេបរបស់អ្នករួចរាល់",
      "Send it your way.": "ផ្ញើវាតាមវិធីរបស់អ្នក។",
      "Open it in your email app, or copy it into a chat app. Check the message before you send.":
        "បើកវាក្នុងកម្មវិធីអ៊ីមែល ឬចម្លងទៅកម្មវិធីជជែក។ ពិនិត្យសារមុនពេលផ្ញើ។",
      "Your prepared message": "សារដែលអ្នកបានរៀបចំ",
      "Open email app": "បើកកម្មវិធីអ៊ីមែល",
      "Copy message": "ចម្លងសារ",
      "Edit the form": "កែទម្រង់",

      /* ---------- Footer ---------- */
      "Clear security for growing teams.": "សន្តិសុខច្បាស់លាស់សម្រាប់ក្រុមដែលកំពុងរីកចម្រើន។",
      "Serving businesses in Cambodia.": "បម្រើអាជីវកម្មនៅកម្ពុជា។",
      "Awareness programme": "កម្មវិធីសន្តិសុខ",
      "Penetration testing": "ការធ្វើតេស្តជ្រៀតចូល",
      "Company": "ក្រុមហ៊ុន",
      "Contact": "ទំនាក់ទំនង",
      "Before you test": "មុនពេលអ្នកតេស្ត",
      "Only test systems you own or have written permission to test. Every engagement starts with a signed scope.":
        "តេស្តតែប្រព័ន្ធដែលអ្នកជាម្ចាស់ ឬមានការអនុញ្ញាតជាលាយលក្ខណ៍អក្សរឱ្យតេស្ត។ រាល់ការងារចាប់ផ្តើមដោយវិសាលភាពដែលបានចុះហត្ថលេខា។",
      ". All rights reserved.": ". រក្សាសិទ្ធិគ្រប់យ៉ាង។",
      "Back to top": "ត្រឡប់ទៅកំពូល",

      /* ---------- Newsroom (section chrome) ---------- */
      "Six cases. One habit: pause.": "ប្រាំមួយករណី។ ទម្លាប់មួយ៖ ផ្អាក។",
      "Short, plain-language case briefings built from the scams that reach small teams. Every story is fictional. Read the scenario, spot the turning point, and take one habit away.":
        "សេចក្តីសង្ខេបករណីខ្លីៗ ជាភាសាងាយស្រួល ដកស្រង់ចេញពីការបោកប្រាស់ដែលទៅដល់ក្រុមតូចៗ។ រាល់រឿងជាប្រឌិត។ អានសេណារីយ៉ូ រកឃើញចំណុចរបត់ ហើយទាញយកទម្លាប់មួយ។",
      "Updated November 2026 · 3–5 minute reads · No client details":
        "ធ្វើបច្ចុប្បន្នភាព វិច្ឆិកា ២០២៦ · អាន ៣–៥ នាទី · គ្មានព័ត៌មានអតិថិជន",
      "The docket": "បញ្ជីករណី",
      "06 briefings": "សេចក្តីសង្ខេប ០៦",
      "Account takeover": "ការកាន់កាប់គណនី",
      "The unlocked laptop": "កុំព្យូទ័រមិនចាក់សោ",
      "The reward message": "សាររង្វាន់",
      "Phishing": "ការឆបោក",
      "Malware": "មេរោគ",
      "The CV that was a program": "CV ដែលពិតជាកម្មវិធី",
      "Data exposure": "ការបង្ហាញទិន្នន័យ",
      "The office photo": "រូបថតការិយាល័យ",
      "Ransomware": "កម្មវិធីជំរិតទារប្រាក់",
      "The invoice that encrypted files": "វិក្កយបត្រដែលអ៊ិនគ្រីបឯកសារ",
      "Social engineering": "បច្ចេកទេសសង្គម",
      "The CV in Downloads": "CV នៅក្នុង Downloads",
      "4 min": "៤ នាទី",
      "3 min": "៣ នាទី",
      "5 min": "៥ នាទី",
      "Report, don’t forward.": "រាយការណ៍ មិនត្រូវបញ្ជូនបន្តទេ។",
      "If a message or file feels wrong, keep the original and tell IT — don’t open it to “check”.":
        "ប្រសិនបើសារ ឬឯកសារមួយមើលទៅខុសធម្មតា រក្សាឯកសារដើម ហើយប្រាប់ក្រុម IT — កុំបើកវាដើម្បី “ពិនិត្យ”។",

      /* ---------- FAQ ---------- */
      "Questions": "សំណួរ",
      "Straight answers.": "ចម្លើយត្រង់ៗ។",
      "If something is not here, ask. We will give you a plain answer, even if the answer is “you do not need that yet.”":
        "ប្រសិនបើអ្វីមួយមិននៅទីនេះ សូមសួរ។ យើងនឹងផ្តល់ចម្លើយសាមញ្ញ ទោះបីចម្លើយគឺ “អ្នកមិនទាន់ត្រូវការវានៅឡើយ” ក៏ដោយ។",
      "Ask a question": "សួរសំណួរ",
      "Is testing safe for our live website?":
        "តើការតេស្តមានសុវត្ថិភាពចំពោះគេហទំព័រផ្ទាល់របស់យើងឬ?",
      "We agree on a scope and test window first. We avoid destructive tests unless you approve them. For busy systems, we can test a staging copy. If we find something risky, we stop and call you.":
        "យើងព្រមព្រៀងលើវិសាលភាព និងពេលវេលាតេស្តជាមុន។ យើងជៀសវាងការតេស្តបំផ្លិចបំផ្លាញ លុះត្រាតែអ្នកអនុម័ត។ សម្រាប់ប្រព័ន្ធដែលកំពុងប្រើប្រាស់ច្រើន យើងអាចតេស្តលើច្បាប់ចម្លងសាកល្បង។ ប្រសិនបើរកឃើញអ្វីដែលមានហានិភ័យ យើងឈប់ ហើយទូរស័ព្ទទៅអ្នក។",
      "Do we need a big IT team?": "តើយើងត្រូវការក្រុម IT ធំឬ?",
      "No. We work with whoever manages your systems, even if that is an outside IT provider. We explain findings in plain language, with technical detail only where your team needs it.":
        "ទេ។ យើងធ្វើការជាមួយអ្នកដែលគ្រប់គ្រងប្រព័ន្ធរបស់អ្នក ទោះបីជានោះជាអ្នកផ្តល់សេវា IT ខាងក្រៅក៏ដោយ។ យើងពន្យល់ការរកឃើញជាភាសាសាមញ្ញ ដោយបង្ហាញព័ត៌មានបច្ចេកទេសតែនៅកន្លែងដែលក្រុមរបស់អ្នកត្រូវការ។",
      "How long does a test take?": "តើការតេស្តយូរប៉ុណ្ណា?",
      "A single website or small network usually takes 3–7 working days of testing, plus 3–5 days for the report. Training runs as a two-hour essentials session or a three-hour working session. We agree dates before starting.":
        "គេហទំព័រមួយ ឬបណ្តាញតូចមួយ ជាធម្មតាចំណាយពេល ៣–៧ ថ្ងៃធ្វើការសម្រាប់ការតេស្ត បូករួម ៣–៥ ថ្ងៃសម្រាប់របាយការណ៍។ ការបណ្តុះបណ្តាលមានជាវគ្គមូលដ្ឋាន ២ ម៉ោង ឬវគ្គអនុវត្ត ៣ ម៉ោង។ យើងព្រមព្រៀងកាលបរិច្ឆេទមុនពេលចាប់ផ្តើម។",
      "What do we get at the end?": "តើយើងទទួលបានអ្វីនៅចុងបញ្ចប់?",
      "A one-page summary for leaders, a risk rating for each finding, evidence, and a fix step. We also offer a debrief so your team can ask questions.":
        "សេចក្តីសង្ខេបមួយទំព័រសម្រាប់អ្នកដឹកនាំ ការវាយតម្លៃហានិភ័យសម្រាប់ការរកឃើញនីមួយៗ ភស្តុតាង និងជំហានកែតម្រូវ។ យើងក៏ផ្តល់ការពន្យល់ ដើម្បីឱ្យក្រុមរបស់អ្នកអាចសួរសំណួរ។",
      "Can you sign an NDA?": "តើអ្នកអាចចុះហត្ថលេខាលើ NDA ឬ?",
      "Yes. We can sign your NDA or use a simple mutual agreement. Testing only begins after written authorization.":
        "បាទ/ចាស។ យើងអាចចុះហត្ថលេខាលើ NDA របស់អ្នក ឬប្រើកិច្ចព្រមព្រៀងទៅវិញទៅមកសាមញ្ញ។ ការតេស្តចាប់ផ្តើមតែបន្ទាប់ពីមានការអនុញ្ញាតជាលាយលក្ខណ៍អក្សរ។",
      "Do you help after the report?": "តើអ្នកជួយក្រោយពេលផ្តល់របាយការណ៍ឬ?",
      "Yes. We can walk your team through fixes and retest the important findings. A retest of critical fixes is included in the Focused Penetration Test.":
        "បាទ/ចាស។ យើងអាចណែនាំក្រុមរបស់អ្នកពីការកែតម្រូវ ហើយតេស្តឡើងវិញនូវការរកឃើញសំខាន់ៗ។ ការតេស្តឡើងវិញលើការកែសំខាន់ៗ ត្រូវបានរួមបញ្ចូលក្នុងការតេស្តជ្រៀតចូលផ្តោត។",
      "Do you sell compliance certificates?": "តើអ្នកលក់វិញ្ញាបនបត្រអនុលោមភាពឬ?",
      "No. We help you find and fix real weaknesses. We can give you evidence to show a client or auditor, but we do not sell certificates. Ask for the team’s credentials and a sample report before you sign with any provider.":
        "ទេ។ យើងជួយអ្នករក និងកែចន្លោះប្រហោងពិតប្រាកដ។ យើងអាចផ្តល់ភស្តុតាងឱ្យអ្នកបង្ហាញដល់អតិថិជន ឬសវនករ ប៉ុន្តែយើងមិនលក់វិញ្ញាបនបត្រទេ។ សូមសុំព័ត៌មានសមត្ថភាពរបស់ក្រុម និងគំរូរបាយការណ៍ មុនពេលចុះកិច្ចសន្យាជាមួយអ្នកផ្តល់សេវាណាមួយ។",
      "How do we start?": "តើយើងចាប់ផ្តើមដោយរបៀបណា?",
      "Send a short brief using the form below. Tell us what you want tested, roughly how many people you have, and your deadline. We will reply with next steps and a short scoping call.":
        "ផ្ញើសេចក្តីសង្ខេបខ្លីៗ តាមទម្រង់ខាងក្រោម។ ប្រាប់យើងពីអ្វីដែលអ្នកចង់តេស្ត ចំនួនមនុស្សប្រហែលប៉ុន្មាន និងកាលកំណត់របស់អ្នក។ យើងនឹងឆ្លើយតបជាមួយជំហានបន្ទាប់ និងការហៅកំណត់វិសាលភាពខ្លី។",

      /* ---------- Page chrome / misc ---------- */
      "Skip to content": "រំលងទៅមាតិកា",
      "Cambodia · remote and on-site": "កម្ពុជា · ពីចម្ងាយ និងនៅនឹងកន្លែង",
      "Choose one": "ជ្រើសរើសមួយ",
      "Not sure yet": "មិនទាន់ប្រាកដ",
      "Retest or vulnerability scan": "ការតេស្តឡើងវិញ ឬការស្កេនចន្លោះប្រហោង",

      /* ---------- Phishing demo ---------- */
      "A 60-second test": "ការតេស្ត ៦០ វិនាទី",
      "Would this email fool you?": "តើអ៊ីមែលនេះអាចបោកអ្នកបានទេ?",
      "Read the sample. Then tap each red flag to see what gives it away. No real bank or brand is used.":
        "អានគំរូ។ បន្ទាប់មកចុចលើសញ្ញាគ្រោះថ្នាក់នីមួយៗ ដើម្បីមើលអ្វីដែលបញ្ចេញវា។ គ្មានធនាគារ ឬម៉ាកពិតត្រូវបានប្រើទេ។",
      "Inbox / 1 new message": "ប្រអប់សារចូល / សារថ្មី ១",
      "From": "ពី",
      "To": "ទៅ",
      "Subject": "ចំណងជើង",
      "Urgent: unusual sign-in on your account": "បន្ទាន់៖ ការចូលប្រើមិនធម្មតាលើគណនីរបស់អ្នក",
      "Dear customer,": "ជូនចំពោះអតិថិជន,",
      "We blocked a sign-in from a new device. To keep your account active,":
        "យើងបានទប់ស្កាត់ការចូលប្រើពីឧបករណ៍ថ្មី។ ដើម្បីរក្សាគណនីរបស់អ្នកឱ្យសកម្ម,",
      "confirm your identity within 2 hours": "សូមផ្ទៀងផ្ទាត់អត្តសញ្ញាណរបស់អ្នកក្នុងរយៈពេល ២ ម៉ោង",
      "Verify your account": "ផ្ទៀងផ្ទាត់គណនីរបស់អ្នក",
      "If you did not request this, ignore this email.": "ប្រសិនបើអ្នកមិនបានស្នើសុំនេះ សូមមិនអើពើនឹងអ៊ីមែលនេះ។",
      "MekongPay Customer Care": "ការថែទាំអតិថិជន MekongPay",
      "Link preview": "មើលតំណជាមុន",
      "Spot the tell": "ស្វែងរកសញ្ញាបញ្ចេញ",
      "of 5 found": "ក្នុងចំណោម 5",
      "The sender address is off": "អាសយដ្ឋានអ្នកផ្ញើមិនត្រឹមត្រូវ",
      "The domain adds extra words before the real name. A real bank writes from its official domain, not a lookalike.":
        "ដែនបន្ថែមពាក្យបន្ថែម មុនឈ្មោះពិត។ ធនាគារពិតផ្ញើពីដែនផ្លូវការរបស់ខ្លួន មិនមែនពីដែនក្លែងក្លាយទេ។",
      "It uses fear in the subject": "វាប្រើការភ័យខ្លាចក្នុងចំណងជើង",
      "“Urgent” and “unusual sign-in” are designed to make you act before you check. Real security alerts do not need to frighten you.":
        "“បន្ទាន់” និង “ការចូលប្រើមិនធម្មតា” ត្រូវបានរចនាឡើង ដើម្បីធ្វើឱ្យអ្នកធ្វើសកម្មភាពមុនពេលពិនិត្យ។ ការជូនដំណឹងសន្តិសុខពិត មិនចាំបាច់ធ្វើឱ្យអ្នកភ័យខ្លាចទេ។",
      "It greets no one": "វាមិនស្គាល់ឈ្មោះនរណាម្នាក់",
      "“Dear customer” means the same message was sent to thousands of people. A real bank can use your name.":
        "“ជូនចំពោះអតិថិជន” មានន័យថាសារដូចគ្នាត្រូវបានផ្ញើទៅមនុស្សរាប់ពាន់នាក់។ ធនាគារពិតអាចប្រើឈ្មោះរបស់អ្នក។",
      "It gives you a short deadline": "វាផ្តល់កាលកំណត់ខ្លី",
      "Two hours is meant to stop you from calling the bank or checking the app. Slow down. Verify through a channel you chose.":
        "រយៈពេលពីរម៉ោង មានបំណងរារាំងអ្នកពីការទូរស័ព្ទទៅធនាគារ ឬពិនិត្យកម្មវិធី។ សូមយឺតៗ។ ផ្ទៀងផ្ទាត់តាមឆានែលដែលអ្នកបានជ្រើសរើស។",
      "The button goes to a lookalike link": "ប៊ូតុងនាំទៅតំណក្លែងក្លាយ",
      "The link does not go to the bank’s app or official site. Do not tap it. Open the app yourself, or type the address you know.":
        "តំណនេះមិននាំទៅកម្មវិធី ឬគេហទំព័រផ្លូវការរបស់ធនាគារទេ។ កុំចុចវា។ បើកកម្មវិធីដោយខ្លួនឯង ឬវាយអាសយដ្ឋានដែលអ្នកស្គាល់។",
      "Reveal all 5": "បង្ហាញទាំងអស់ 5",
      "Hide all 5": "លាក់ទាំងអស់ 5",
      "Reset": "កំណត់ឡើងវិញ",
      "This sample is fictional. “MekongPay” is not a real service.":
        "គំរូនេះជាប្រឌិត។ “MekongPay” មិនមែនជាសេវាពិតប្រាកដទេ។",
      "Want this run on your team?": "ចង់សាកល្បងនេះលើក្រុមរបស់អ្នកទេ?",
      "A phishing simulation is part of Awareness Starter.":
        "ការក្លែងធ្វើការឆបោក គឺជាផ្នែកមួយនៃ Awareness Starter។",
      "See the training package": "មើលកញ្ចប់បណ្តុះបណ្តាល"
    }
  };

  var SKIP =
    "[data-i18n-skip], [data-i18n-key], [data-contact='email'], [data-contact='telegram'], " +
    "script, style, svg, textarea, input, select, option";

  var textOriginals = new WeakMap();
  var htmlOriginals = new WeakMap();
  var current = "en";

  function pick(str, lang) {
    if (!str) return null;
    var key = str.trim();
    if (!key) return null;
    var table = dict[lang];
    if (!table || !Object.prototype.hasOwnProperty.call(table, key)) return null;
    return str.replace(key, table[key]);
  }

  function walkText(scope, lang) {
    var walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var parent = node.parentNode;
        if (!parent || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (parent.closest && parent.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    var node;
    while ((node = walker.nextNode())) nodes.push(node);

    nodes.forEach(function (n) {
      if (!textOriginals.has(n)) textOriginals.set(n, n.nodeValue);
      var original = textOriginals.get(n);
      if (lang === "en") {
        n.nodeValue = original;
        return;
      }
      var next = pick(original, lang);
      n.nodeValue = next === null ? original : next;
    });
  }

  function applyHtml(lang) {
    document.querySelectorAll("[data-i18n-key]").forEach(function (el) {
      if (!htmlOriginals.has(el)) htmlOriginals.set(el, el.innerHTML);
      var original = htmlOriginals.get(el);
      var table = htmlDict[lang];
      var key = el.getAttribute("data-i18n-key");
      if (lang === "en") {
        el.innerHTML = original;
      } else if (table && table[key]) {
        el.innerHTML = table[key];
      } else {
        el.innerHTML = original;
      }
    });
  }

  function applyOptions(lang) {
    document.querySelectorAll("select option").forEach(function (opt) {
      if (opt.dataset.i18nOptionEn === undefined) {
        opt.dataset.i18nOptionEn = opt.textContent;
      }
      var en = opt.dataset.i18nOptionEn;
      var table = dict[lang];
      var key = en.trim();
      var next = lang === "en" ? en : ((table && table[key]) || en);
      if (opt.textContent !== next) opt.textContent = next;
    });
  }

  function applyPlaceholders(lang) {
    document.querySelectorAll("[data-i18n-scope] [placeholder]").forEach(function (el) {
      if (!el.dataset.i18nPlaceholderEn) {
        el.dataset.i18nPlaceholderEn = el.getAttribute("placeholder") || "";
      }
      var en = el.dataset.i18nPlaceholderEn;
      var table = placeholderDict[lang];
      el.setAttribute("placeholder", lang === "en" ? en : ((table && table[en]) || en));
    });
  }

  function translateValue(str) {
    var match = pick(str, current);
    return match === null ? str : match;
  }

  function syncButtons(lang) {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  var navText = {
    en: { menu: "Menu", close: "Close" },
    km: { menu: "ម៉ឺនុយ", close: "បិទ" }
  };

  /* Phrases built at runtime in script.js. Keys use {placeholders}. */
  var dynamic = {
    km: {
      "Reveal all {n}": "បង្ហាញទាំងអស់ {n}",
      "Hide all {n}": "លាក់ទាំងអស់ {n}",
      "Revealed red flag {n}: ": "បានបង្ហាញសញ្ញាគ្រោះថ្នាក់ {n}: ",
      "Hidden red flag {n}: ": "បានលាក់សញ្ញាគ្រោះថ្នាក់ {n}: ",
      "All {n} red flags revealed.": "បានបង្ហាញសញ្ញាគ្រោះថ្នាក់ទាំង {n}។",
      "All red flags hidden.": "បានលាក់សញ្ញាគ្រោះថ្នាក់ទាំងអស់។",
      "Reset. All red flags hidden.": "កំណត់ឡើងវិញ។ បានលាក់សញ្ញាគ្រោះថ្នាក់ទាំងអស់។",
      "Copied. Paste it into your email or chat app.": "បានចម្លង។ បិទភ្ជាប់ទៅក្នុងអ៊ីមែល ឬកម្មវិធីជជែករបស់អ្នក។",
      "Could not copy automatically. Select the text and copy it.": "មិនអាចចម្លងដោយស្វ័យប្រវត្តិបានទេ។ សូមជ្រើសអត្ថបទ ហើយចម្លងវា។",
      "I would like to know more about {pkg}. For example: one public website, 15 staff, and a client audit in June.":
        "ខ្ញុំចង់ដឹងបន្ថែមអំពី {pkg}។ ឧទាហរណ៍៖ គេហទំព័រសាធារណៈមួយ បុគ្គលិក ១៥ នាក់ និងសវនកម្មអតិថិជននៅខែមិថុនា។",
      "Hello {brand},": "សួស្តី {brand},",
      "I would like to ask about: {service}": "ខ្ញុំចង់សួរអំពី៖ {service}",
      "Name: {name}": "ឈ្មោះ៖ {name}",
      "Email or phone: {reach}": "អ៊ីមែល ឬទូរស័ព្ទ៖ {reach}",
      "Organisation: {org}": "អង្គភាព៖ {org}",
      "Security enquiry: {service}": "សំណួរសន្តិសុខ៖ {service}",
      "Sent from the website brief builder.": "ផ្ញើពីកម្មវិធីបង្កើតសេចក្តីសង្ខេបរបស់គេហទំព័រ។"
    },
    en: {}
  };

  function dyn(key, vars) {
    var table = dynamic[current] || {};
    var tpl = current === "en" || !table[key] ? key : table[key];
    return tpl.replace(/\{(\w+)\}/g, function (match, name) {
      return vars && vars[name] !== undefined ? String(vars[name]) : match;
    });
  }

  function syncNavToggle() {
    var btn = document.querySelector(".nav-toggle");
    if (!btn) return;
    var span = btn.querySelector(".nav-toggle-text");
    if (!span) return;
    var isOpen = btn.getAttribute("aria-expanded") === "true";
    span.textContent = navText[current][isOpen ? "close" : "menu"];
  }

  function apply(lang, persist) {
    current = lang === "km" ? "km" : "en";
    document.documentElement.lang = current;
    document.title = titles[current] || titles.en;

    document.querySelectorAll("[data-i18n-scope]").forEach(function (scope) {
      walkText(scope, current);
    });
    applyHtml(current);
    applyOptions(current);
    applyPlaceholders(current);
    syncButtons(current);
    syncNavToggle();

    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, current); } catch (error) { /* ignore */ }
    }
    document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: current } }));
  }

  function stored() {
    try { return localStorage.getItem(STORAGE_KEY) || "en"; } catch (error) { return "en"; }
  }

  document.addEventListener("click", function (event) {
    var btn = event.target.closest ? event.target.closest(".lang-btn") : null;
    if (!btn) return;
    var lang = btn.getAttribute("data-lang");
    if (lang && lang !== current) apply(lang, true);
  });

  window.gtI18n = {
    apply: function (lang) { apply(lang, true); },
    refresh: function () { apply(current, false); },
    getLanguage: function () { return current; },
    navToggle: function (open) { return navText[current][open ? "close" : "menu"]; },
    t: translateValue,
    dyn: dyn
  };

  apply(stored(), false);
})();
