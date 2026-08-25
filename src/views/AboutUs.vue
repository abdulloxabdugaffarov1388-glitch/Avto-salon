<template>
  <div class="bg-gray-950 min-h-screen text-white py-12 px-6">
    <div class="max-w-7xl mx-auto space-y-16">
      
      <!-- Sarlavha qismi -->
      <div class="text-center space-y-3">
        <h1 class="text-3xl md:text-5xl font-black tracking-tight text-blue-500 uppercase">
          Abdugaffarov avto-saloni
        </h1>
        <p class="text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
          Bizning muvaffaqiyatlarimiz, erishgan natijalarimiz va xizmatlarimiz bilan tanishing.
        </p>
      </div>

      <!-- Asosiy qism -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        <!-- CHAP TOMASIDA: Sotuvlar va Ma'lumotlar -->
        <div class="lg:col-span-8 flex flex-col gap-8">
          
          <!-- CHEVROLET SOTUVLARI -->
          <div class="bg-gray-900 border border-gray-800 rounded-3xl p-8 space-y-6 shadow-xl">
            <div class="flex items-center justify-between border-b border-gray-800 pb-4">
              <h3 class="text-lg font-black text-amber-400 uppercase tracking-wide">🚗 Chevrolet Sotuvlari</h3>
              <span class="text-xs bg-amber-500/10 text-amber-400 font-bold px-3 py-1 rounded-full border border-amber-500/20">Rasmiy Diler</span>
            </div>
            <ul class="space-y-3 text-sm text-gray-300 font-medium">
              <li class="flex justify-between border-b border-gray-800 pb-2"><span>Chevrolet Cobalt:</span> <span class="font-bold text-emerald-400">5,345 dona</span></li>
              <li class="flex justify-between border-b border-gray-800 pb-2"><span>Chevrolet Tracker:</span> <span class="font-bold text-emerald-400">2,145 dona</span></li>
              <li class="flex justify-between border-b border-gray-800 pb-2"><span>Chevrolet Onix:</span> <span class="font-bold text-emerald-400">3,467 dona</span></li>
              <li class="flex justify-between border-b border-gray-800 pb-2"><span>Chevrolet Malibu 2:</span> <span class="font-bold text-emerald-400">4,202 dona</span></li>
            </ul>
          </div>

          <!-- BYD & LI AUTO -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="bg-gray-900 border border-gray-800 rounded-3xl p-8 space-y-6 shadow-xl">
              <h3 class="text-lg font-black text-cyan-400 uppercase tracking-wide">⚡ BYD Elektromobillar</h3>
              <ul class="space-y-3 text-sm text-gray-300 font-medium">
                <li class="flex justify-between border-b border-gray-800 pb-2"><span>BYD Song Plus:</span> <span class="font-bold text-emerald-400">1,579 dona</span></li>
                <li class="flex justify-between border-b border-gray-800 pb-2"><span>BYD Yuan UP:</span> <span class="font-bold text-emerald-400">560 dona</span></li>
              </ul>
            </div>
            <div class="bg-gray-900 border border-gray-800 rounded-3xl p-8 space-y-6 shadow-xl">
              <h3 class="text-lg font-black text-purple-400 uppercase tracking-wide">🌟 Li Auto (Lixiang)</h3>
              <ul class="space-y-3 text-sm text-gray-300 font-medium">
                <li class="flex justify-between border-b border-gray-800 pb-2"><span>Li 9:</span> <span class="font-bold text-emerald-400">2,155 dona</span></li>
                <li class="flex justify-between border-b border-gray-800 pb-2"><span>Li L6:</span> <span class="font-bold text-emerald-400">216 dona</span></li>
              </ul>
            </div>
          </div>

          <!-- BIZ HAQIMIZDA -->
          <div class="bg-gray-900 border border-gray-800 rounded-3xl p-8 space-y-6 shadow-xl">
            <h3 class="text-xl font-bold text-white tracking-wide">Ishonch va sifat uyg'unligi — Abdugaffarov Avto</h3>
            <p class="text-gray-300 text-base leading-relaxed">
              Abdugaffarov avto-saloni o'z faoliyatini 2017 yilda boshlagan bo'lib, bugungi kunda O'zbekiston avtomobil bozorida o'zining mustahkam o'rniga ega ishonchli kompaniyalardan biriga aylandi.
            </p>
          </div>
        </div>
        
        <!-- O'NG TOMON: Sidebar -->
        <div class="lg:col-span-4">
          <div class="lg:sticky lg:top-6 space-y-6">
            
            <!-- Asosiy rasm -->
            <div class="w-full h-64 rounded-3xl overflow-hidden border border-gray-800">
              <img :src="malibuImg" alt="Avto-salon" class="object-cover w-full h-full hover:scale-105 transition duration-500" />
            </div>

            <!-- Stats -->
            <div class="grid grid-cols-2 gap-4">
              <div class="bg-gray-900 border border-gray-800 p-4 rounded-2xl text-center">
                <span class="block text-xl font-black text-blue-500">9+ yil</span>
                <span class="text-[10px] text-gray-400 uppercase">Tajriba</span>
              </div>
              <div class="bg-gray-900 border border-gray-800 p-4 rounded-2xl text-center">
                <span class="block text-xl font-black text-emerald-400">23,000+</span>
                <span class="text-[10px] text-gray-400 uppercase">Mijozlar</span>
              </div>
            </div>

            <!-- Ish vaqti + LOGO -->
            <div class="bg-gray-900 border border-gray-800 rounded-3xl p-6 space-y-6 shadow-xl text-center">
              <div>
                <h4 class="text-emerald-400 font-bold text-sm uppercase mb-2">⏰ Ish vaqti</h4>
                <p class="text-gray-400 text-sm">Dushanba - Shanba: 09:00 - 20:00<br>Yakshanba: 10:00 - 18:00</p>
              </div>
              
              <div class="border-t border-gray-800 pt-6 flex flex-col items-center gap-2">
                <img :src="logoImg" alt="Logo" class="w-16 h-16 rounded-2xl object-cover border border-gray-700 shadow-lg" />
                <h3 class="font-black text-white text-sm tracking-widest uppercase">Abdugaffarov Avto</h3>
              </div>
            </div>

          </div>
        </div>
      </div>

      <!-- KELAJAKDAGI REJALAR VA IMPORT XIZMATI -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="bg-gray-900 border border-blue-500/30 rounded-3xl p-8 space-y-4 shadow-xl">
          <div class="flex items-center gap-3">
            <span class="text-2xl">🤝</span>
            <h3 class="text-lg font-black text-blue-400 uppercase tracking-wide">Kelajakdagi hamkorliklar</h3>
          </div>
          <p class="text-gray-300 text-sm leading-relaxed">
            Biz faoliyatimizni yanada kengaytirib, kelajakda dunyoning mashhur va taniqli <span class="text-white font-semibold">BMW</span> hamda <span class="text-white font-semibold">Mercedes-Benz</span> kompaniyalari bilan hamkorlik shartnomalarini imzolashni va ularning eng so'nggi rusumdagi avtomobillarini siz azizlarga taqdim etishni rejalashtirganmiz.
          </p>
        </div>

        <div class="bg-gray-900 border border-emerald-500/30 rounded-3xl p-8 space-y-4 shadow-xl">
          <div class="flex items-center gap-3">
            <span class="text-2xl">🌍</span>
            <h3 class="text-lg font-black text-emerald-400 uppercase tracking-wide">Chet eldan avto import qilish</h3>
          </div>
          <p class="text-gray-300 text-sm leading-relaxed">
            Shuningdek, biz chet eldan istalgan turdagi boshqa avtomobillarni ham buyurtma asosida import qilib olib kelib beramiz. Xizmat haqi eng kami <span class="text-white font-semibold">1,500$</span> dan boshlanadi va avtomobilning umumiy narxiga qarab o'zgarib boradi.
          </p>
        </div>
      </div>

      <!-- BIZ HAQIMIZDA QO'SHIMCHA QISM VA OTZIVLAR -->
      <div class="space-y-12">
        <div class="bg-gray-900 border border-gray-800 rounded-3xl p-8 md:p-12 space-y-6 shadow-xl text-center max-w-4xl mx-auto">
          <h3 class="text-2xl md:text-3xl font-black text-white uppercase tracking-wide">Abdugaffarov Avto — Halollik va Ishonch</h3>
          <p class="text-gray-300 text-base md:text-lg leading-relaxed">
            Abdugaffarov avto-saloni 2017 yilda ochilib hozrgacha halol tarzda ishlab kelmoqda. Mijozlarimiz bizdan minnatdor va biz avto salonimizga har yili yangiliklar qo'shib boramiz va shu yangiliklar bilan shu kungacha mijozlarimizni xursand qilib kelmoqdamiz.
          </p>
        </div>

        <div class="text-center space-y-2">
          <h3 class="text-xl md:text-2xl font-black text-amber-400 uppercase">⭐ Mijozlarimizdan eng comfort va chiroyli otzivlar</h3>
          <p class="text-gray-400 text-sm">Bizning avtosalondan mashina xarid qilgan qadrli mijozlarimizning samimiy fikrlari</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between">
            <div class="h-48 overflow-hidden">
              <img :src="malibuImg" alt="Malibu" class="w-full h-full object-cover hover:scale-105 transition duration-500" />
            </div>
            <div class="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <p class="text-gray-300 text-sm italic leading-relaxed">
                "Malibu 2 mashinasini shu salondan oldim. Hujjat ishlari juda tez va halol bitdi. Katta rahmat, xizmat ko'rsatish darajasi eng yuqori darajada!"
              </p>
              <div class="border-t border-gray-800 pt-4 flex items-center justify-between">
                <span class="font-bold text-white text-sm">Jasurbek T.</span>
                <span class="text-amber-400 text-xs font-semibold">⭐⭐⭐⭐⭐</span>
              </div>
            </div>
          </div>

          <div class="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between">
            <div class="h-48 overflow-hidden">
              <img :src="bydSongImg" alt="BYD Song Plus" class="w-full h-full object-cover hover:scale-105 transition duration-500" />
            </div>
            <div class="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <p class="text-gray-300 text-sm italic leading-relaxed">
                "BYD Song Plus elektromobilini buyurtma qildim, vaqtida yetkazib berishdi. Salondagi yangiliklar va qulayliklar doim xursand qiladi. Omad tilayman!"
              </p>
              <div class="border-t border-gray-800 pt-4 flex items-center justify-between">
                <span class="font-bold text-white text-sm">Dilshod M.</span>
                <span class="text-amber-400 text-xs font-semibold">⭐⭐⭐⭐⭐</span>
              </div>
            </div>
          </div>

          <div class="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between">
            <div class="h-48 overflow-hidden">
              <img :src="li9Img" alt="Li 9" class="w-full h-full object-cover hover:scale-105 transition duration-500" />
            </div>
            <div class="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <p class="text-gray-300 text-sm italic leading-relaxed">
                "Li 9 mashinasi o'ta komfortli ekan. Abdugaffarov Avto jamoasiga professional yondashuvi uchun alohida minnatdorchilik bildiraman. Ishlaringizga omad!"
              </p>
              <div class="border-t border-gray-800 pt-4 flex items-center justify-between">
                <span class="font-bold text-white text-sm">Sardor K.</span>
                <span class="text-amber-400 text-xs font-semibold">⭐⭐⭐⭐⭐</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- KELAJAKDA OLIB KELINADIGAN AVTOMOBILLAR (BMW & MERCEDES ALOHIDA) -->
      <div class="space-y-16 pt-8 border-t border-gray-800">
        
        <!-- 1. BMW RUSUMLARI -->
        <div class="space-y-6">
          <div class="border-l-4 border-blue-500 pl-4">
            <h3 class="text-2xl font-black text-white uppercase">BMW ning kelajakda olib kelinadigan rusumlari</h3>
            <p class="text-gray-400 text-sm">Nemis muhandisligining so'nggi avlod sport va premium modellari</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <!-- BMW X5 -->
            <div class="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-xl hover:border-blue-500/50 transition flex flex-col justify-between">
              <div class="h-56 overflow-hidden">
                <img :src="bmwX5Img" alt="BMW X5" class="w-full h-full object-cover hover:scale-105 transition duration-500" />
              </div>
              <div class="p-6 space-y-4">
                <h4 class="text-xl font-black text-white uppercase">BMW X5</h4>
                <ul class="text-sm text-gray-300 space-y-2">
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Ot kuchi:</span> <span class="font-bold text-emerald-400">340 ot kuchi</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>0-100 km/soat:</span> <span class="font-bold text-emerald-400">5.5 soniya</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Dvigatel turi:</span> <span class="font-bold text-amber-400">Benzin (Mild Hybrid)</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Salon foydasi:</span> <span class="font-bold text-blue-400">2,500$</span></li>
                  <li class="flex justify-between pt-1 text-base font-black"><span>O'zbekistonda narxi:</span> <span class="text-emerald-400">85,000$</span></li>
                </ul>
              </div>
            </div>

            <!-- BMW M3 -->
            <div class="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-xl hover:border-blue-500/50 transition flex flex-col justify-between">
              <div class="h-56 overflow-hidden">
                <img :src="bmwM3Img" alt="BMW M3" class="w-full h-full object-cover hover:scale-105 transition duration-500" />
              </div>
              <div class="p-6 space-y-4">
                <h4 class="text-xl font-black text-white uppercase">BMW M3</h4>
                <ul class="text-sm text-gray-300 space-y-2">
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Ot kuchi:</span> <span class="font-bold text-emerald-400">510 ot kuchi</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>0-100 km/soat:</span> <span class="font-bold text-emerald-400">3.9 soniya</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Dvigatel turi:</span> <span class="font-bold text-amber-400">Benzin (Twin Turbo)</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Salon foydasi:</span> <span class="font-bold text-blue-400">3,000$</span></li>
                  <li class="flex justify-between pt-1 text-base font-black"><span>O'zbekistonda narxi:</span> <span class="text-emerald-400">105,000$</span></li>
                </ul>
              </div>
            </div>

            <!-- BMW I7 -->
            <div class="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-xl hover:border-blue-500/50 transition flex flex-col justify-between">
              <div class="h-56 overflow-hidden">
                <img :src="bmwI7Img" alt="BMW I7" class="w-full h-full object-cover hover:scale-105 transition duration-500" />
              </div>
              <div class="p-6 space-y-4">
                <h4 class="text-xl font-black text-white uppercase">BMW I7</h4>
                <ul class="text-sm text-gray-300 space-y-2">
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Ot kuchi:</span> <span class="font-bold text-emerald-400">544 ot kuchi</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>0-100 km/soat:</span> <span class="font-bold text-emerald-400">4.7 soniya</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Dvigatel turi:</span> <span class="font-bold text-cyan-400">To'liq Elektr (Zaryad)</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Salon foydasi:</span> <span class="font-bold text-blue-400">3,500$</span></li>
                  <li class="flex justify-between pt-1 text-base font-black"><span>O'zbekistonda narxi:</span> <span class="text-emerald-400">130,000$</span></li>
                </ul>
              </div>
            </div>

          </div>
        </div>

        <!-- 2. MERCEDES RUSUMLARI -->
        <div class="space-y-6">
          <div class="border-l-4 border-amber-500 pl-4">
            <h3 class="text-2xl font-black text-white uppercase">Mercedes-Benz ning kelajakda olib kelinadigan rusumlari</h3>
            <p class="text-gray-400 text-sm">Dahshatli quvvat va hashamatni o'zida jamlagan oxirgi rusumlar</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <!-- Mercedes S-Class -->
            <div class="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-xl hover:border-amber-500/50 transition flex flex-col justify-between">
              <div class="h-56 overflow-hidden">
                <img :src="mersSImg" alt="Mercedes S-Class" class="w-full h-full object-cover hover:scale-105 transition duration-500" />
              </div>
              <div class="p-6 space-y-4">
                <h4 class="text-xl font-black text-white uppercase">Mercedes S-Class</h4>
                <ul class="text-sm text-gray-300 space-y-2">
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Ot kuchi:</span> <span class="font-bold text-emerald-400">435 ot kuchi</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>0-100 km/soat:</span> <span class="font-bold text-emerald-400">4.9 soniya</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Dvigatel turi:</span> <span class="font-bold text-amber-400">Benzin (Mild Hybrid)</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Salon foydasi:</span> <span class="font-bold text-blue-400">4,000$</span></li>
                  <li class="flex justify-between pt-1 text-base font-black"><span>O'zbekistonda narxi:</span> <span class="text-emerald-400">145,000$</span></li>
                </ul>
              </div>
            </div>

            <!-- Mercedes G-Class (Gelendvagen) -->
            <div class="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-xl hover:border-amber-500/50 transition flex flex-col justify-between">
              <div class="h-56 overflow-hidden">
                <img :src="gelikImg" alt="Mercedes Gelendvagen" class="w-full h-full object-cover hover:scale-105 transition duration-500" />
              </div>
              <div class="p-6 space-y-4">
                <h4 class="text-xl font-black text-white uppercase">Mercedes G-Class (Gelik)</h4>
                <ul class="text-sm text-gray-300 space-y-2">
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Ot kuchi:</span> <span class="font-bold text-emerald-400">585 ot kuchi</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>0-100 km/soat:</span> <span class="font-bold text-emerald-400">4.5 soniya</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Dvigatel turi:</span> <span class="font-bold text-amber-400">Benzin (V8 Biturbo)</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Salon foydasi:</span> <span class="font-bold text-blue-400">5,000$</span></li>
                  <li class="flex justify-between pt-1 text-base font-black"><span>O'zbekistonda narxi:</span> <span class="text-emerald-400">220,000$</span></li>
                </ul>
              </div>
            </div>

            <!-- Mercedes EQS -->
            <div class="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-xl hover:border-amber-500/50 transition flex flex-col justify-between">
              <div class="h-56 overflow-hidden">
                <img :src="mersDImg" alt="Mercedes EQS" class="w-full h-full object-cover hover:scale-105 transition duration-500" />
              </div>
              <div class="p-6 space-y-4">
                <h4 class="text-xl font-black text-white uppercase">Mercedes EQS</h4>
                <ul class="text-sm text-gray-300 space-y-2">
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Ot kuchi:</span> <span class="font-bold text-emerald-400">516 ot kuchi</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>0-100 km/soat:</span> <span class="font-bold text-emerald-400">4.3 soniya</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Dvigatel turi:</span> <span class="font-bold text-cyan-400">To'liq Elektr (Zaryad)</span></li>
                  <li class="flex justify-between border-b border-gray-800 pb-1"><span>Salon foydasi:</span> <span class="font-bold text-blue-400">3,500$</span></li>
                  <li class="flex justify-between pt-1 text-base font-black"><span>O'zbekistonda narxi:</span> <span class="text-emerald-400">125,000$</span></li>
                </ul>
              </div>
            </div>

          </div>
        </div>

      </div>

      <!-- AI YORDAMCHISI (IXCHAM QISM) -->
      <div class="bg-gray-900 border border-indigo-500/40 rounded-3xl p-6 md:p-8 shadow-xl space-y-5 max-w-3xl mx-auto">
        <div class="flex items-center gap-3 border-b border-gray-800 pb-3">
          <div class="bg-indigo-600 p-2.5 rounded-xl text-xl shadow-lg">🤖</div>
          <div>
            <h3 class="text-base font-black text-indigo-400 uppercase tracking-wide">Abdugaffarov AI — Maslahatchi</h3>
            <p class="text-gray-400 text-[11px]">Qaysi mashinani tanlagan ma'qulroq?</p>
          </div>
        </div>

        <!-- Tezkor tugmalar -->
        <div class="flex flex-wrap gap-2">
          <button 
            @click="quickAsk('Qaysi birini tanlagan maqulroq?')"
            class="bg-indigo-600/20 hover:bg-indigo-600/40 border border-indigo-500/30 text-indigo-300 text-xs font-semibold px-4 py-2 rounded-xl transition"
          >
            💡 Qaysi birini tanlagan maqulroq?
          </button>
          <button 
            @click="quickAsk('Eng arzon va eng qimmat mashina qaysi?')"
            class="bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-semibold px-4 py-2 rounded-xl transition"
          >
            💰 Narxlari bo'yicha solishtirish
          </button>
        </div>

        <!-- Chat natijasi -->
        <div v-if="userQuestion" class="bg-gray-950 border border-gray-800 p-4 rounded-2xl text-xs space-y-2">
          <p><span class="text-indigo-400 font-bold">Savol:</span> {{ userQuestion }}</p>
          <p class="text-gray-300 border-t border-gray-900 pt-2"><span class="text-emerald-400 font-bold">Tavsiya:</span> {{ aiAnswer }}</p>
        </div>

        <!-- Qo'lda yozish qismi -->
        <div class="flex gap-2">
          <input 
            v-model="inputQuery" 
            @keyup.enter="askAi"
            type="text" 
            placeholder="O'zingizni qiziqtirgan savolni yozing..." 
            class="flex-1 bg-gray-950 border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 transition"
          />
          <button 
            @click="askAi" 
            class="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition"
          >
            Yuborish
          </button>
        </div>
      </div>

      <!-- BOG'LANISH CTA -->
      <div class="bg-gradient-to-r from-blue-900/40 via-gray-900 to-gray-900 border border-blue-500/30 rounded-3xl p-8 text-center space-y-6 shadow-xl">
        <h2 class="text-2xl font-black uppercase text-white">O'z avtomobilingizni tanlang!</h2>
        <a href="https://t.me/abdugaffar0vv" target="_blank" class="inline-block bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-2xl transition shadow-lg">
          💬 Telegram orqali bog'lanish
        </a>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

import logoImg from '@/assets/image/logo.png'
import malibuImg from '@/assets/image/salon.jpg'
import bydSongImg from '@/assets/image/byd-songplus.png'
import li9Img from '@/assets/image/li-9.png'

// BMW rasmlari
import bmwX5Img from '@/assets/image/BMW-X5.png'
import bmwM3Img from '@/assets/image/BMW-M3.png'
import bmwI7Img from '@/assets/image/BMW-I7.png'

// Mercedes rasmlari
import mersSImg from '@/assets/image/mers-s.jpg'
import gelikImg from '@/assets/image/gelik.jpg'
import mersDImg from '@/assets/image/mers-d.jpg'

// AI Chat mantiqi
const inputQuery = ref('')
const userQuestion = ref('')
const aiAnswer = ref('')

const processQuery = (q) => {
  const query = q.toLowerCase()
  if (query.includes('qaysi') || query.includes('tanla') || query.includes('maqul') || query.includes('ma\'qul')) {
    return "Agar oilaviy va qulay krossover istasangiz BMW X5 yoki hashamatli Mercedes S-Class ni tanlang. Shiddatli tezlik va sport stil yoqsa BMW M3 yoki Gelendvagen eng zo'r tanlov. Ekologiya va tejamkorlik uchun esa BMW i7 yoki Mercedes EQS elektromobillari tavsiya qilinadi!"
  } else if (query.includes('narx') || query.includes('arzon') || query.includes('qimmat')) {
    return "Eng arzon model BMW X5 (85,000$), eng qimmati esa Mercedes Gelendvagen (220,000$). Narxlarga barcha xarajatlar va salon foydasi qo'shilgan."
  } else {
    return `"${q}" bo'yicha ma'lumot tahlil qilindi. Abdugaffarov avto-saloni barcha mashinalarni kafolat bilan olib keladi. Batafsil Telegram orqali bilib olishingiz mumkin!`
  }
}

const askAi = () => {
  if (!inputQuery.value.trim()) return
  userQuestion.value = inputQuery.value
  aiAnswer.value = processQuery(inputQuery.value)
  inputQuery.value = ''
}

const quickAsk = (text) => {
  userQuestion.value = text
  aiAnswer.value = processQuery(text)
}
</script>