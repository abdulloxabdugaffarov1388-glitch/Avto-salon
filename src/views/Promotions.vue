<template>
  <div class="bg-gray-950 min-h-screen text-white py-12 px-6 space-y-16">
    <div class="max-w-7xl mx-auto space-y-12">
      
      <!-- Asosiy Sarlavha qismi -->
      <div class="text-center space-y-3">
        <h2 class="text-3xl md:text-5xl font-black tracking-tight text-blue-500 uppercase">
          Maxsus Aksiyalar va Chegirmalar
        </h2>
        <p class="text-gray-400 text-sm md:text-base">
          Abdugaffarov Avto-salonidan barcha turdagi avtomobillarga super chegirmalar, 1 yillik kafolat, to'liq bak/zaryad va ustamasiz muddatli to'lovlar!
        </p>
      </div>

      <!-- YUQORI QISMGA QO'YILGAN YANGI BLOK -->
      <div class="bg-gradient-to-r from-blue-950/60 via-purple-950/40 to-gray-900 border border-blue-500/30 rounded-3xl p-8 md:p-10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div class="space-y-4 max-w-2xl">
          <div class="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 px-3.5 py-1.5 rounded-full text-blue-400 text-xs font-bold">
            <span class="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span> Abdugaffarov Avto Premium Xizmat
          </div>
          <h3 class="text-2xl md:text-4xl font-black tracking-tight text-white">
            Orzuingizdagi Avtomobilni Eng Qulay Shartlarda Xarid Qiling!
          </h3>
          <p class="text-gray-300 text-sm md:text-base leading-relaxed">
            Biz mijozlarimiz uchun eng shaffof va qulay sharoitlarni yaratdik. Boshlang'ich to'lovsiz, rasmiy kafolat va yoqilg'i/zaryad sovg'alari bilan mashinangizni bugunoq olib keting.
          </p>
        </div>
        <a 
          href="tel:+998770011388" 
          class="bg-gray-900/80 border border-gray-800 hover:border-blue-500 rounded-2xl p-6 text-center space-y-3 min-w-[240px] shadow-xl transition-all block cursor-pointer group"
        >
          <span class="text-3xl group-hover:scale-110 transition-transform inline-block">📞</span>
          <h4 class="font-bold text-white text-sm">Bog'lanish uchun</h4>
          <p class="text-blue-400 font-black text-base">+998 (77) 001-13-88</p>
          <span class="text-[11px] text-gray-400 block">15 daqiqada rasmiylashtirish</span>
        </a>
      </div>

      <!-- 1. CHEVROLET AKSIYASI -->
      <div class="space-y-6">
        <h2 class="text-2xl md:text-3xl font-black text-blue-400 uppercase tracking-wide border-b border-gray-800 pb-3 flex items-center gap-3">
          <span class="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></span>
          Chevrolet aksiyasi
        </h2>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div class="space-y-6">
            <div class="bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-xl space-y-4 hover:border-blue-500/50 transition-all duration-300">
              <div class="bg-blue-600/10 border border-blue-500/20 text-blue-400 text-xs font-bold px-3 py-1 rounded-full w-max">
                30% Chegirma + Pol Bak 95 Benzin
              </div>
              <h3 class="text-xl font-black text-white">Chevrolet Modellariga 30% Chegirma va Ustamasiz To'lov</h3>
              <p class="text-gray-400 text-sm">
                Tracker, Equinox va Cobalt modellariga <strong class="text-white">30% chegirma</strong>, 1 yillik kafolat va istalgan to'lov turida <strong class="text-emerald-400">pol bak 95-benzin sovg'a</strong> qilinadi!
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <!-- Tracker -->
            <div class="bg-gray-900 border border-gray-800 hover:border-blue-500 rounded-2xl p-4 flex flex-col justify-between shadow-xl space-y-3 transform hover:-translate-y-2 transition-all duration-300 group">
              <div class="h-28 w-full flex items-center justify-center overflow-hidden rounded-xl bg-gray-950 border border-gray-800 relative">
                <img :src="trackerImg" alt="Tracker" class="object-cover w-full h-full group-hover:scale-110 transition duration-500" />
                <span class="absolute top-2 right-2 bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-30%</span>
              </div>
              <div class="text-center space-y-1">
                <h4 class="font-bold text-white text-xs group-hover:text-blue-400 transition-colors">Chevrolet Tracker</h4>
                <p class="text-[11px] text-gray-400">Pol bak 95 benzin</p>
                <p class="text-xs font-black text-emerald-400">1 yil kafolatli</p>
              </div>
            </div>

            <!-- Equinox -->
            <div class="bg-gray-900 border border-gray-800 hover:border-blue-500 rounded-2xl p-4 flex flex-col justify-between shadow-xl space-y-3 transform hover:-translate-y-2 transition-all duration-300 group">
              <div class="h-28 w-full flex items-center justify-center overflow-hidden rounded-xl bg-gray-950 border border-gray-800 relative">
                <img :src="equinoxImg" alt="Equinox" class="object-cover w-full h-full group-hover:scale-110 transition duration-500" />
                <span class="absolute top-2 right-2 bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-30%</span>
              </div>
              <div class="text-center space-y-1">
                <h4 class="font-bold text-white text-xs group-hover:text-blue-400 transition-colors">Chevrolet Equinox</h4>
                <p class="text-[11px] text-gray-400">Pol bak 95 benzin</p>
                <p class="text-xs font-black text-emerald-400">1 yil kafolatli</p>
              </div>
            </div>

            <!-- Cobalt -->
            <div class="bg-gray-900 border border-gray-800 hover:border-blue-500 rounded-2xl p-4 flex flex-col justify-between shadow-xl space-y-3 transform hover:-translate-y-2 transition-all duration-300 group">
              <div class="h-28 w-full flex items-center justify-center overflow-hidden rounded-xl bg-gray-950 border border-gray-800 relative">
                <img :src="cobaltImg" alt="Cobalt" class="object-cover w-full h-full group-hover:scale-110 transition duration-500" />
                <span class="absolute top-2 right-2 bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-30%</span>
              </div>
              <div class="text-center space-y-1">
                <h4 class="font-bold text-white text-xs group-hover:text-blue-400 transition-colors">Chevrolet Cobalt</h4>
                <p class="text-[11px] text-gray-400">Pol bak 95 benzin</p>
                <p class="text-xs font-black text-emerald-400">1 yil kafolatli</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. BYD AVTOMOBILI AKSIYASI -->
      <div class="space-y-6 pt-6">
        <h2 class="text-2xl md:text-3xl font-black text-teal-400 uppercase tracking-wide border-b border-gray-800 pb-3 flex items-center gap-3">
          <span class="w-3 h-3 bg-teal-500 rounded-full animate-pulse"></span>
          BYD avtomobili aksiya
        </h2>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div class="space-y-6">
            <div class="bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-xl space-y-4 hover:border-teal-500/50 transition-all duration-300">
              <div class="bg-teal-600/10 border border-teal-500/20 text-teal-400 text-xs font-bold px-3 py-1 rounded-full w-max">
                25% Chegirma + 100% Zaryad
              </div>
              <h3 class="text-xl font-black text-white">BYD Elektromobillariga 1-5 yil Ustamasiz</h3>
              <p class="text-gray-400 text-sm">
                BYD Song Plus, Yuan Up va E2 modellariga <strong class="text-white">25% chegirma</strong>, 1 yillik kafolat va istalgan to'lov turida <strong class="text-teal-400">100% to'liq zaryadlangan holda</strong> topshirish kafolatlanadi!
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <!-- BYD Song Plus -->
            <div class="bg-gray-900 border border-gray-800 hover:border-teal-500 rounded-2xl p-4 flex flex-col justify-between shadow-xl space-y-3 transform hover:-translate-y-2 transition-all duration-300 group">
              <div class="h-28 w-full flex items-center justify-center overflow-hidden rounded-xl bg-gray-950 border border-gray-800 relative">
                <img :src="bydSongPlusImg" alt="BYD Song Plus" class="object-cover w-full h-full group-hover:scale-110 transition duration-500" />
                <span class="absolute top-2 right-2 bg-teal-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-25%</span>
              </div>
              <div class="text-center space-y-1">
                <h4 class="font-bold text-white text-xs group-hover:text-teal-400 transition-colors">BYD Song Plus</h4>
                <p class="text-[11px] text-gray-400">100% zaryad bilan</p>
                <p class="text-xs font-black text-teal-400">1 yil kafolatli</p>
              </div>
            </div>

            <!-- BYD Yuan Up -->
            <div class="bg-gray-900 border border-gray-800 hover:border-teal-500 rounded-2xl p-4 flex flex-col justify-between shadow-xl space-y-3 transform hover:-translate-y-2 transition-all duration-300 group">
              <div class="h-28 w-full flex items-center justify-center overflow-hidden rounded-xl bg-gray-950 border border-gray-800 relative">
                <img :src="bydYuanUpImg" alt="BYD Yuan Up" class="object-cover w-full h-full group-hover:scale-110 transition duration-500" />
                <span class="absolute top-2 right-2 bg-teal-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-25%</span>
              </div>
              <div class="text-center space-y-1">
                <h4 class="font-bold text-white text-xs group-hover:text-teal-400 transition-colors">BYD Yuan Up</h4>
                <p class="text-[11px] text-gray-400">100% zaryad bilan</p>
                <p class="text-xs font-black text-teal-400">1 yil kafolatli</p>
              </div>
            </div>

            <!-- BYD E2 -->
            <div class="bg-gray-900 border border-gray-800 hover:border-teal-500 rounded-2xl p-4 flex flex-col justify-between shadow-xl space-y-3 transform hover:-translate-y-2 transition-all duration-300 group">
              <div class="h-28 w-full flex items-center justify-center overflow-hidden rounded-xl bg-gray-950 border border-gray-800 relative">
                <img :src="bydE2Img" alt="BYD E2" class="object-cover w-full h-full group-hover:scale-110 transition duration-500" />
                <span class="absolute top-2 right-2 bg-teal-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-25%</span>
              </div>
              <div class="text-center space-y-1">
                <h4 class="font-bold text-white text-xs group-hover:text-teal-400 transition-colors">BYD E2</h4>
                <p class="text-[11px] text-gray-400">100% zaryad bilan</p>
                <p class="text-xs font-black text-teal-400">1 yil kafolatli</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. LI AKSIYASI -->
      <div class="space-y-6 pt-6">
        <h2 class="text-2xl md:text-3xl font-black text-purple-400 uppercase tracking-wide border-b border-gray-800 pb-3 flex items-center gap-3">
          <span class="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></span>
          Li aksiya
        </h2>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div class="space-y-6">
            <div class="bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-xl space-y-4 hover:border-purple-500/50 transition-all duration-300">
              <div class="bg-purple-600/10 border border-purple-500/20 text-purple-400 text-xs font-bold px-3 py-1 rounded-full w-max">
                15% Chegirma + 100% Zaryad
              </div>
              <h3 class="text-xl font-black text-white">Li Avtomobillariga 1-3 yil Ustamasiz</h3>
              <p class="text-gray-400 text-sm">
                Li-9, Li-C16 va Li-L6 modellariga <strong class="text-white">15% chegirma</strong>, 1 yillik kafolat va istalgan to'lov turi asosida <strong class="text-purple-400">100% zaryadlangan holatda</strong> topshiriladi!
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <!-- Li-9 -->
            <div class="bg-gray-900 border border-gray-800 hover:border-purple-500 rounded-2xl p-4 flex flex-col justify-between shadow-xl space-y-3 transform hover:-translate-y-2 transition-all duration-300 group">
              <div class="h-28 w-full flex items-center justify-center overflow-hidden rounded-xl bg-gray-950 border border-gray-800 relative">
                <img :src="li9Img" alt="Li-9" class="object-cover w-full h-full group-hover:scale-110 transition duration-500" />
                <span class="absolute top-2 right-2 bg-purple-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-15%</span>
              </div>
              <div class="text-center space-y-1">
                <h4 class="font-bold text-white text-xs group-hover:text-purple-400 transition-colors">Li Motors Li-9</h4>
                <p class="text-[11px] text-gray-400">100% zaryad bilan</p>
                <p class="text-xs font-black text-purple-400">1 yil kafolatli</p>
              </div>
            </div>

            <!-- Li-C16 -->
            <div class="bg-gray-900 border border-gray-800 hover:border-purple-500 rounded-2xl p-4 flex flex-col justify-between shadow-xl space-y-3 transform hover:-translate-y-2 transition-all duration-300 group">
              <div class="h-28 w-full flex items-center justify-center overflow-hidden rounded-xl bg-gray-950 border border-gray-800 relative">
                <img :src="liC16Img" alt="Li-C16" class="object-cover w-full h-full group-hover:scale-110 transition duration-500" />
                <span class="absolute top-2 right-2 bg-purple-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-15%</span>
              </div>
              <div class="text-center space-y-1">
                <h4 class="font-bold text-white text-xs group-hover:text-purple-400 transition-colors">Li Motors Li-C16</h4>
                <p class="text-[11px] text-gray-400">100% zaryad bilan</p>
                <p class="text-xs font-black text-purple-400">1 yil kafolatli</p>
              </div>
            </div>

            <!-- Li-L6 -->
            <div class="bg-gray-900 border border-gray-800 hover:border-purple-500 rounded-2xl p-4 flex flex-col justify-between shadow-xl space-y-3 transform hover:-translate-y-2 transition-all duration-300 group">
              <div class="h-28 w-full flex items-center justify-center overflow-hidden rounded-xl bg-gray-950 border border-gray-800 relative">
                <img :src="liL6Img" alt="Li-L6" class="object-cover w-full h-full group-hover:scale-110 transition duration-500" />
                <span class="absolute top-2 right-2 bg-purple-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">-15%</span>
              </div>
              <div class="text-center space-y-1">
                <h4 class="font-bold text-white text-xs group-hover:text-purple-400 transition-colors">Li Motors Li-L6</h4>
                <p class="text-[11px] text-gray-400">100% zaryad bilan</p>
                <p class="text-xs font-black text-purple-400">1 yil kafolatli</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- FOOTERDAN OLDINGA KO'CHIRILGAN 3 TA ASOSIY IMKONIYAT BLOKLARI -->
      <div class="space-y-6 pt-8 border-t border-gray-900">
        
        <!-- 1. BONUS VA SOVG'ALAR QISMI -->
        <div class="bg-gradient-to-r from-emerald-950/80 via-gray-900 to-gray-900 border border-emerald-500/40 rounded-3xl p-6 md:p-8 shadow-2xl space-y-4">
          <div class="flex items-center gap-3">
            <div class="w-4 h-4 bg-emerald-500 rounded-full animate-ping"></div>
            <h3 class="text-xl md:text-2xl font-black text-white">⛽ To'liq Bak Benzin yoki 100% Zaryad Sovg'a!</h3>
          </div>
          <p class="text-gray-300 text-sm md:text-base leading-relaxed">
            Abdugaffarov avto-salonidan <strong class="text-white">har qanday to'lov asosida</strong> (boshlang'ich to'lovsiz, qisman yoki 100% to'lov) mashina xarid qilsangiz:
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm">
            <div class="bg-gray-950/60 p-4 rounded-2xl border border-gray-800 space-y-1">
              <span class="text-blue-400 font-bold block">🚗 Benzinli va Gibrid mashinalar uchun:</span>
              <p class="text-gray-400">Pol bak <strong>95-markali benzin</strong> bilan to'ldirib beriladi!</p>
            </div>
            <div class="bg-gray-950/60 p-4 rounded-2xl border border-gray-800 space-y-1">
              <span class="text-emerald-400 font-bold block">⚡ BYD va Li elektromobillari uchun:</span>
              <p class="text-gray-400">Batareya <strong>100% quvvatlangan (zaryadlangan)</strong> holda topshiriladi!</p>
            </div>
          </div>
        </div>

        <!-- 2. 1 YIL KAFOLAT VA ZARARNI QOPLASH QISMI -->
        <div class="bg-gradient-to-r from-blue-950/80 via-gray-900 to-gray-900 border border-blue-500/40 rounded-3xl p-6 md:p-8 shadow-2xl space-y-4">
          <div class="flex items-center gap-3">
            <div class="w-4 h-4 bg-blue-500 rounded-full animate-ping"></div>
            <h3 class="text-xl md:text-2xl font-black text-white">🛡️ Abdugaffarov Avto-salonidan 1 Yillik Rasmiy Kafolat!</h3>
          </div>
          <p class="text-gray-300 text-sm md:text-base leading-relaxed">
            Bizdan xarid qilingan har qanday avtomobilga <strong class="text-white">1 yil kafolat</strong> taqdim etiladi! Mashinaning moyi, farasi, dvigateli (matori) yoki har qanday boshqa texnik kamchiliklari chiqsa — 
            <strong class="text-emerald-400">15 million so'mgacha bo'lgan zararni Abdugaffarov avto-saloni to'liq qoplab beradi!</strong>
          </p>
        </div>

        <!-- 3. UMUMIY IMKONIYATLAR HAQIDA QISQA MA'LUMOT -->
        <div class="bg-gradient-to-r from-gray-900 to-gray-900/80 border border-blue-500/30 rounded-3xl p-6 md:p-8 shadow-2xl space-y-4">
          <h3 class="text-xl font-black text-white text-center md:text-left flex items-center gap-2">
            <span>🚀</span> Barcha avtomobillar uchun qulay xarid imkoniyatlari:
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs md:text-sm text-gray-300">
            <div class="bg-gray-950/60 p-4 rounded-2xl border border-gray-800 space-y-1">
              <span class="text-blue-400 font-bold block">1. Boshlang'ich to'lovsiz</span>
              <p class="text-gray-400">Hech qanday bosh to'lovsiz mashinani darhol olib ketish imkoniyati.</p>
            </div>
            <div class="bg-gray-950/60 p-4 rounded-2xl border border-gray-800 space-y-1">
              <span class="text-emerald-400 font-bold block">2. 10% dan 50% gacha to'lov</span>
              <p class="text-gray-400">O'zingizga qulay bo'lgan foizda boshlang'ich badal kiritib xarid qiling.</p>
            </div>
            <div class="bg-gray-950/60 p-4 rounded-2xl border border-gray-800 space-y-1">
              <span class="text-purple-400 font-bold block">3. 100% to'liq to'lov</span>
              <p class="text-gray-400">To'liq to'lov asosida mashinaga darhol egalik qiling va qo'shimcha bonuslarga ega bo'ling.</p>
            </div>
          </div>
        </div>

      </div>

    </div>

    <!-- QO'SHIMCHA MA'LUMOTLAR VA AI CHATBOT QISMI (FOOTER) -->
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8 border-t border-gray-900">
      
      <!-- Chap tomon: Qo'shimcha qoidalar -->
      <div class="bg-gray-900 border border-gray-800 rounded-3xl p-8 space-y-4 shadow-xl">
        <h3 class="text-xl font-black text-blue-400">Muhim Ma'lumotlar va Bonuslar</h3>
        <p class="text-gray-300 text-sm leading-relaxed">
          Abdugaffarov Avto-saloni barcha mijozlarga eng yuqori darajada xizmat ko'rsatadi. Har qanday to'lov turi asosida xarid qilingan mashinalarga <strong class="text-white">pol bak 95-markali benzin</strong> yoki elektromobillar uchun <strong class="text-white">100% zaryad</strong> sovg'a qilinadi. Shuningdek, 1 yil kafolat (15 mln so'mgacha zarar qoplanishi) mavjud. Rasmiylashtirish uchun faqat pasport kifoya!
        </p>
        <ul class="space-y-2 text-sm text-gray-400">
          <li>✔ Har qanday to'lovda pol bak 95 benzin yoki 100% zaryad</li>
          <li>✔ 1 yil davomida 15 mln so'mgacha kafolat</li>
          <li>✔ 15 daqiqada rasmiylashtirish</li>
        </ul>
      </div>

      <!-- O'ng tomon: AI INTERAKTIV MASLAHATCHI (Til tanlash tugmalari bilan) -->
      <div class="bg-gray-900 border border-gray-800 rounded-3xl p-8 flex flex-col justify-between shadow-xl space-y-4">
        <div>
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
            <div class="flex items-center gap-3">
              <div class="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
              <h3 class="text-xl font-black text-white">Abdugaffarov AI Maslahatchi</h3>
            </div>
            
            <!-- Til tanlash tugmalari -->
            <div class="flex bg-gray-950 p-1 rounded-xl border border-gray-800 text-[11px] font-bold">
              <button 
                @click="changeLang('uz')" 
                :class="currentLang === 'uz' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'"
                class="px-2.5 py-1 rounded-lg transition"
              >
                O'Z
              </button>
              <button 
                @click="changeLang('ru')" 
                :class="currentLang === 'ru' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'"
                class="px-2.5 py-1 rounded-lg transition"
              >
                РУС
              </button>
              <button 
                @click="changeLang('en')" 
                :class="currentLang === 'en' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'"
                class="px-2.5 py-1 rounded-lg transition"
              >
                ENG
              </button>
            </div>
          </div>

          <p class="text-gray-400 text-xs">
            {{ 
              currentLang === 'uz' ? "Salondan mashina olish, rasmiylashtirish, ish vaqti, manzil yoki boshqa savollaringizni bering!" :
              currentLang === 'ru' ? "Задайте вопросы о покупке авто, оформлении, режиме работы или адресе!" :
              "Ask your questions about car purchasing, documents, working hours, or location!"
            }}
          </p>
        </div>

        <!-- Chat javoblar chiqadigan oyna -->
        <div class="bg-gray-950 p-4 rounded-2xl border border-gray-800 h-36 overflow-y-auto text-xs text-gray-300 space-y-2">
          <p class="text-blue-400">🤖 AI: {{ getWelcomeMessage() }}</p>
          <p v-if="aiResponse" class="text-emerald-300 font-medium animate-fade-in whitespace-pre-line">{{ aiResponse }}</p>
        </div>

        <!-- Savol yozish inputi va tugma -->
        <div class="flex gap-2">
          <input 
            v-model="userQuery" 
            @keyup.enter="askAi"
            type="text" 
            :placeholder="
              currentLang === 'uz' ? 'Istalgan savolni yozing...' :
              currentLang === 'ru' ? 'Напишите любой вопрос...' :
              'Type any question...'
            " 
            class="flex-1 bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
          />
          <button 
            @click="askAi" 
            class="bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-xl text-xs font-bold transition shadow-lg shadow-blue-600/30 cursor-pointer"
          >
            {{ currentLang === 'uz' ? 'Yuborish' : currentLang === 'ru' ? 'Отправить' : 'Send' }}
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
// Chevrolet rasmlari
import trackerImg from '@/assets/image/tracker.jpg'
import equinoxImg from '@/assets/image/equinox.jpg'
import cobaltImg from '@/assets/image/cobalt.jpg'

// BYD rasmlari
import bydSongPlusImg from '@/assets/image/byd-songplus.png'
import bydYuanUpImg from '@/assets/image/byd-yuanup.png'
import bydE2Img from '@/assets/image/byd-e2.png'

// Li rasmlari
import li9Img from '@/assets/image/li-9.png'
import liC16Img from '@/assets/image/li-c16.png'
import liL6Img from '@/assets/image/li-L6.png'

const userQuery = ref('')
const aiResponse = ref('')
const currentLang = ref('uz') // Standart til - O'zbekcha

const changeLang = (lang) => {
  currentLang.value = lang
  if (lang === 'uz') {
    aiResponse.value = "🤖 AI: Til O'zbek tiliga o'zgartirildi. Qanday savolingiz bor?"
  } else if (lang === 'ru') {
    aiResponse.value = "🤖 AI: Язык изменен на русский. Какой у вас вопрос?"
  } else if (lang === 'en') {
    aiResponse.value = "🤖 AI: Language changed to English. How can I help you?"
  }
}

const getWelcomeMessage = () => {
  if (currentLang.value === 'uz') {
    return "Assalomu alaykum! Men Abdugaffar0v avto-salonining AI adminiman. Menga istalgan savolni bering (mashinalar, chegirmalar, ish vaqti, manzil yoki boshqa mavzular)."
  } else if (currentLang.value === 'ru') {
    return "Здравствуйте! Я AI-администратор автосалона Abdugaffar0v. Задавайте любые вопросы (автомобили, скидки, режим работы, адрес или другие темы)."
  } else {
    return "Hello! I am the AI admin of Abdugaffar0v Auto Salon. Ask me any questions (cars, discounts, working hours, location, or other topics)."
  }
}

const askAi = () => {
  const text = userQuery.value.toLowerCase().trim()
  if (!text) return

  const lang = currentLang.value

  // Agar foydalanuvchi "kimdir" yoki "sen kimsan" desa
  if (text.includes('kim') || text.includes('кто') || text.includes('who are you') || text.includes('admin') || text.includes('san')) {
    if (lang === 'ru') {
      aiResponse.value = "🤖 AI: Я официальный AI-администратор автосалона Abdugaffar0v! Помогаю вам выбирать машины, оформлять документы за 15 минут, рассказываю про скидки, гарантии и адрес салона."
    } else if (lang === 'en') {
      aiResponse.value = "🤖 AI: I am the official AI admin of Abdugaffar0v Auto Salon! I help you choose cars, process documents in 15 minutes, and provide information about discounts, warranties, and our location."
    } else {
      aiResponse.value = "🤖 AI: Men Abdugaffar0v avto-salonining rasmiy AI adminiman! Sizga mashina tanlash, hujjatlarni 15 daqiqada rasmiylashtirish, chegirmalar, bonuslar va kafolatlar bo'yicha to'liq ma'lumot beraman."
    }
  }
  // Manzil / Lokatsiya
  else if (text.includes('manzil') || text.includes('lokatsiya') || text.includes('qayerda') || text.includes('адрес') || text.includes('где') || text.includes('location') || text.includes('address')) {
    if (lang === 'ru') {
      aiResponse.value = "📍 Адрес салона: г. Ташкент, Чиланзарский район, ул. Бунёдкор, 45. Ориентир: станция метро Новза. Телефон: +998 (77) 001-13-88"
    } else if (lang === 'en') {
      aiResponse.value = "📍 Address: Tashkent city, Chilanzar district, Bunyodkor street, 45. Landmark: Novza metro station. Phone: +998 (77) 001-13-88"
    } else {
      aiResponse.value = "📍 Salon manzili: Toshkent shahri, Chilonzor tumoni, Bunyodkor ko'chasi 45-uy. Mo'ljal: Novza metro bekati. Tel: +998 (77) 001-13-88"
    }
  }
  // Ish vaqti
  else if (text.includes('vaqt') || text.includes('soat') || text.includes('ish') || text.includes('режим') || text.includes('время') || text.includes('hours') || text.includes('time')) {
    if (lang === 'ru') {
      aiResponse.value = "⏰ Время работы: Каждый день с 09:00 до 20:00, без выходных!"
    } else if (lang === 'en') {
      aiResponse.value = "⏰ Working hours: Every day from 09:00 AM to 08:00 PM, without weekends!"
    } else {
      aiResponse.value = "⏰ Ish vaqti: Har kuni 09:00 dan 20:00 gacha, dam olish kunisiz ishlaymiz!"
    }
  }
  // Rahbar / Egas
  else if (text.includes('egasi') || text.includes('rahbar') || text.includes('direktor') || text.includes('владелец') || text.includes('boss') || text.includes('owner')) {
    if (lang === 'ru') {
      aiResponse.value = "👑 Основатель и руководитель салона: Абдугаффаров Абдуллох."
    } else if (lang === 'en') {
      aiResponse.value = "👑 Founder and director of the salon: Abdugaffarov Abdulloh."
    } else {
      aiResponse.value = "👑 Salonimiz asoschisi va rahbari: Abdugaffarov Abdulloh."
    }
  }
  // Bonuslar (Benzin / Zaryad)
  else if (text.includes('benzin') || text.includes('zaryad') || text.includes('bak') || text.includes('bonus')) {
    if (lang === 'ru') {
      aiResponse.value = "⛽ Бонусы: При покупке авто бензиновым/гибридным моделям дарим полный бак 95-го бензина, а электромобилям BYD и Li — 100% зарядку!"
    } else if (lang === 'en') {
      aiResponse.value = "⛽ Bonus: When purchasing any car, gasoline/hybrid models get a full tank of 95 gasoline, and BYD/Li electric cars come with a 100% charged battery!"
    } else {
      aiResponse.value = "⛽ Bonus: Har qanday to'lovda benzinli mashinalarga pol bak 95-benzin, elektromobillarga esa 100% zaryadlangan holda sovg'a qilinadi!"
    }
  }
  // Kafolat
  else if (text.includes('kafolat') || text.includes('garantiya') || text.includes('zarar') || text.includes('warranty')) {
    if (lang === 'ru') {
      aiResponse.value = "🛡️ Гарантия: На все авто действует 1 год гарантии! Если возникнут технические неполадки (мотор, фара и т.д.), салон покрывает ущерб до 15 млн сумов."
    } else if (lang === 'en') {
      aiResponse.value = "🛡️ Warranty: 1-year official warranty on all cars! If any technical issue occurs (engine, lights, etc.), the salon covers damages up to 15 million sums."
    } else {
      aiResponse.value = "🛡️ 1 yillik kafolat: Har bir mashinaga 1 yil kafolat beriladi. Texnik nosozlik chiqsa, 15 million so'mgacha zararni salonimiz qoplab beradi."
    }
  }
  // Chevrolet
  else if (text.includes('chevrolet') || text.includes('cobalt') || text.includes('tracker') || text.includes('equinox')) {
    if (lang === 'ru') {
      aiResponse.value = "🚗 Акция Chevrolet: скидка 30%, 1 год гарантии (ущерб до 15 млн сум покрывается) и пол бака бензина в подарок!"
    } else if (lang === 'en') {
      aiResponse.value = "🚗 Chevrolet promotion: 30% discount, 1 year warranty, and a full tank of 95 gasoline as a gift!"
    } else {
      aiResponse.value = "🚗 Chevrolet aksiyasi: 30% chegirma, 1 yil kafolat (15 mln so'mgacha zarar qoplanadi) va pol bak 95-benzin sovg'a!"
    }
  }
  // BYD
  else if (text.includes('byd')) {
    if (lang === 'ru') {
      aiResponse.value = "⚡ Акция BYD: скидка 25%, 100% заряд в подарок и рассрочка от 1 до 5 лет без переплат."
    } else if (lang === 'en') {
      aiResponse.value = "⚡ BYD promotion: 25% discount, 100% charged battery, and 1-5 years installment without overpayment."
    } else {
      aiResponse.value = "⚡ BYD aksiyasi: 25% chegirma, 100% zaryad sovg'asi va 1-5 yil ustamasiz muddatli to'lov!"
    }
  }
  // Li
  else if (text.includes('li') || text.includes('leap')) {
    if (lang === 'ru') {
      aiResponse.value = "🚙 Акция Li: скидка 15%, 100% заряд и беспроцентная рассрочка на 1-3 года."
    } else if (lang === 'en') {
      aiResponse.value = "🚙 Li promotion: 15% discount, 100% charge, and 1-3 years installment without extra fees."
    } else {
      aiResponse.value = "🚙 Li aksiyasi: 15% chegirma, 100% zaryad va 1-3 yil ustamasiz taqdim etiladi."
    }
  }
  // Boshqa har qanday savollar uchun umumiy javob
  else {
    if (lang === 'ru') {
      aiResponse.value = `🤖 AI: По вашему вопросу ("${userQuery.value}"): В автосалоне Abdugaffar0v предоставляются скидки до 30%, 1 год гарантии и подарки (бензин/зарядка). Оформление за 15 минут по паспорту! Тел: +998 (77) 001-13-88`
    } else if (lang === 'en') {
      aiResponse.value = `🤖 AI: Regarding your query ("${userQuery.value}"): Abdugaffarov Auto Salon offers up to 30% discounts, 1 year warranty, and bonuses. Documents processed in 15 minutes! Phone: +998 (77) 001-13-88`
    } else {
      aiResponse.value = `🤖 AI: Savolingiz bo'yicha ("${userQuery.value}"): Abdugaffarov Avto-salonida barcha mashinalarga 30% gacha chegirma, 1 yil kafolat, pol bak benzin / 100% zaryad bonuslari mavjud. Pasportning o'zi bilan 15 daqiqada rasmiylashtiriladi! Tel: +998 (77) 001-13-88`
    }
  }

  userQuery.value = ''
}
</script>