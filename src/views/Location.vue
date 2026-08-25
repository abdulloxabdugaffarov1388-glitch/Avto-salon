<template>
  <div class="bg-gray-950 min-h-screen text-white py-12 px-6 relative">
    <div class="max-w-7xl mx-auto space-y-16">
      
      <!-- Заголовок страницы -->
      <div class="text-center space-y-3">
        <h1 class="text-3xl md:text-5xl font-black tracking-tight text-blue-500 uppercase">
          Geolokatsiya
        </h1>
        <p class="text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
          Tashrif buyuring va o'zingizga yoqqan avtomobilni tanlang.
        </p>
      </div>

      <!-- Основной блок: Карта + Фото салона -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start bg-gray-900 border border-gray-800 rounded-3xl p-6 md:p-10 shadow-xl">
        
        <!-- Левая сторона: Карта и Адрес -->
        <div class="space-y-6">
          
          <div class="bg-blue-600/10 border border-blue-500/20 text-blue-400 text-xs font-bold px-3 py-1 rounded-full w-max">
            Xaritada ko'rish
          </div>
          
          <h3 class="text-2xl md:text-3xl font-black text-white">
            Bizning yagona avto-salonimiz lokatsiyasi
          </h3>

          <!-- Карта (To'g'rilangan Iframe) -->
          <div class="w-full h-64 md:h-80 rounded-2xl overflow-hidden border border-gray-800 shadow-lg relative z-0">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2998.073069253112!2d69.2043005!3d41.2855141!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8ba578f4f58d%3A0xd7a2ecf23413b7a0!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style="border:0;" 
              allowfullscreen="" 
              loading="lazy" 
              referrerpolicy="no-referrer-when-downgrade"
              class="block w-full h-full">
            </iframe>
          </div>

          <!-- Адрес под картой -->
          <div class="bg-gray-950 p-6 rounded-2xl border border-gray-800 space-y-3 shadow-inner">
            <h4 class="text-lg font-bold text-blue-400 border-b border-gray-800 pb-2">
              Qayerda joylashganmiz?
            </h4>
            <div class="space-y-2 text-sm text-gray-300">
              <p><strong class="text-white">Manzil:</strong> Toshkent shahri, Chilonzor tumoni, Bunyodkor ko'chasi, 45-uy.</p>
              <p><strong class="text-white">Mo'ljal:</strong> Novza metro bekati ro'parasida.</p>
              <p><strong class="text-white">Ish vaqti:</strong> Har kuni 09:00 dan 20:00 gacha (Dam olish kunlarisiz).</p>
            </div>
            
            <button 
              @click="isChatOpen = true" 
              class="inline-flex items-center gap-2 mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl transition shadow-lg text-sm active:scale-95"
            >
              📞 +998 (77) 001-13-88 (AI Admin)
            </button>
          </div>

        </div>

        <!-- Правая сторона: Картинка салона -->
        <div class="h-full flex flex-col items-center justify-center space-y-4">
          <div class="w-full h-full min-h-[300px] lg:min-h-[500px] rounded-2xl overflow-hidden border border-gray-800 bg-gray-950 shadow-lg">
            <img :src="salonImg" alt="Avto-salon ko'rinishi" class="object-cover w-full h-full hover:scale-105 transition duration-700" />
          </div>
          <p class="text-gray-500 text-xs text-center">
            Abdugaffarov avto-salonining tashqi ko'rinishi
          </p>
        </div>

      </div>

      <!-- BIZNING QULAYLIKLARIMIZ BLOKI -->
      <div class="space-y-8">
        <div class="text-center space-y-2">
          <h2 class="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">Bizning qulayliklarimiz</h2>
          <p class="text-gray-400 text-sm">Mijozlarimiz uchun eng yaxshi shart-sharoitlar va kafolatlar</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-gray-900 border border-gray-800 p-8 rounded-3xl space-y-4 shadow-xl">
            <div class="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-black text-lg">01</div>
            <h3 class="text-lg font-bold text-white">Nol qo'shimcha xarajatlar</h3>
            <p class="text-gray-400 text-sm leading-relaxed">
              Bizdan avtomobil xarid qilsangiz hech qanday qo'shimcha xarajat qilmaysiz — benzin to'ldirib beriladi, elektroavtomobillar uchun 100% zaryad va sovg'alar mavjud.
            </p>
          </div>

          <div class="bg-gray-900 border border-gray-800 p-8 rounded-3xl space-y-4 shadow-xl">
            <div class="w-12 h-12 rounded-2xl bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-black text-lg">02</div>
            <h3 class="text-lg font-bold text-white">Uslugasiz avto-nasiya</h3>
            <p class="text-gray-400 text-sm leading-relaxed">
              Hech qanday ortiqcha xizmat haqi (usluga) va foizlarsiz, 1 yildan 5 yilgacha bo'lgan muddatga qulay avto-nasiya shartlarida rasmiylashtirib beramiz.
            </p>
          </div>

          <div class="bg-gray-900 border border-gray-800 p-8 rounded-3xl space-y-4 shadow-xl">
            <div class="w-12 h-12 rounded-2xl bg-amber-600/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-black text-lg">03</div>
            <h3 class="text-lg font-bold text-white">1 yillik to'liq kafolat</h3>
            <p class="text-gray-400 text-sm leading-relaxed">
              Bizdan xarid qilingan avtomobilga 1 yil davomida yuzaga kelishi mumkin bo'lgan texnik kamchiliklar kafolat asosida to'ldirib beriladi.
            </p>
          </div>
        </div>
      </div>

      <!-- BIZNING AVTO HAMKORLARIMIZ (BYD, Chevrolet, Leapmotor) -->
      <div class="space-y-6">
        <div class="text-center space-y-2">
          <h2 class="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Bizning avto hamkorlarimiz</h2>
          <p class="text-gray-400 text-sm">Dunyoning yetakchi brendlari rasmiy dileri va hamkori</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- BYD -->
          <div class="bg-gray-900 border border-gray-800 hover:border-blue-500/50 transition p-6 rounded-3xl flex items-center justify-between shadow-xl">
            <div class="space-y-1">
              <span class="text-xs text-blue-400 font-bold uppercase tracking-wider">Rasmiy Hamkor</span>
              <h3 class="text-xl font-black text-white">BYD Auto</h3>
              <p class="text-xs text-gray-400">Elektromobillar va gibridlar</p>
            </div>
            <div class="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-black text-xl shadow-inner">
              BYD
            </div>
          </div>

          <!-- Chevrolet -->
          <div class="bg-gray-900 border border-gray-800 hover:border-blue-500/50 transition p-6 rounded-3xl flex items-center justify-between shadow-xl">
            <div class="space-y-1">
              <span class="text-xs text-amber-400 font-bold uppercase tracking-wider">Rasmiy Hamkor</span>
              <h3 class="text-xl font-black text-white">Chevrolet</h3>
              <p class="text-xs text-gray-400">Qulay va zamonaviy mashinalar</p>
            </div>
            <div class="w-14 h-14 rounded-2xl bg-amber-600/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-black text-xl shadow-inner">
              CHV
            </div>
          </div>

          <!-- Leapmotor -->
          <div class="bg-gray-900 border border-gray-800 hover:border-blue-500/50 transition p-6 rounded-3xl flex items-center justify-between shadow-xl">
            <div class="space-y-1">
              <span class="text-xs text-emerald-400 font-bold uppercase tracking-wider">Rasmiy Hamkor</span>
              <h3 class="text-xl font-black text-white">Leapmotor</h3>
              <p class="text-xs text-gray-400">Innovatsion elektrokarer</p>
            </div>
            <div class="w-14 h-14 rounded-2xl bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-black text-xl shadow-inner">
              LEAP
            </div>
          </div>
        </div>
      </div>

      <!-- ABDUGAFFAROV AVTO LITSENZIYASI (Oq qog'oz uslubida va muhrlangan) -->
      <div class="bg-gray-900 border border-blue-500/30 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          
          <!-- Litsenziya Matni va Ma'lumotlari -->
          <div class="lg:col-span-2 space-y-6">
            <div class="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-500/30 px-3.5 py-1.5 rounded-full text-blue-400 text-xs font-bold uppercase">
              <span>🛡️ Rasmiy Litsenziya va Sertifikat</span>
            </div>
            
            <div class="space-y-2">
              <h3 class="text-xl md:text-2xl font-black text-white uppercase">
                "ABDUGAFFAROV AVTO" MCHJ Litsenziyasi
              </h3>
              <p class="text-gray-400 text-sm leading-relaxed">
                O'zbekiston Respublikasi qonunchiligiga muvofiq avtomobillar savdosi, avto-import va vositachilik faoliyatini amalga oshirish uchun barcha davlat litsenziyalari va sertifikatlariga ega.
              </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-800 text-sm">
              <div class="bg-gray-950 p-4 rounded-2xl border border-gray-800">
                <span class="block text-gray-500 text-xs">Litsenziya raqami:</span>
                <strong class="text-white">№ 849201-AF</strong>
              </div>
              <div class="bg-gray-950 p-4 rounded-2xl border border-gray-800">
                <span class="block text-gray-500 text-xs">Berilgan sana:</span>
                <strong class="text-white">14.05.2017 y.</strong>
              </div>
              <div class="bg-gray-950 p-4 rounded-2xl border border-gray-800">
                <span class="block text-gray-500 text-xs">Status:</span>
                <strong class="text-emerald-400">Rasmiy va Amalda</strong>
              </div>
            </div>
          </div>

          <!-- Oq Qog'oz / Sertifikat / Litsenziya Vizual Maketi (CSS orqali yasalgan oq qog'oz ko'rinishi) -->
          <div class="lg:col-span-1 flex justify-center">
            <div class="w-full max-w-xs bg-white text-gray-900 p-6 rounded-2xl shadow-2xl border-4 border-gray-200 relative transform rotate-1 hover:rotate-0 transition duration-300 space-y-4">
              <!-- Guvohnoma sarlavhasi -->
              <div class="text-center border-b-2 border-dashed border-gray-300 pb-3">
                <p class="text-[10px] uppercase tracking-widest font-bold text-gray-500">O'zbekiston Respublikasi</p>
                <h4 class="text-sm font-black text-blue-900 uppercase">Litsenziya Guvohnomasi</h4>
                <p class="text-[9px] text-gray-400">№ 849201-AF</p>
              </div>

              <!-- Qisqa matn -->
              <div class="space-y-2 text-[11px] text-gray-700 leading-tight">
                <p>Ushbu guvohnoma <strong>"ABDUGAFFAROV AVTO" MCHJ</strong>ga avtomobillar savdosi va importi huquqini berish uchun taqdim etildi.</p>
                <div class="flex justify-between text-[10px] text-gray-500 pt-1">
                  <span>Berilgan sana: 14.05.2017</span>
                  <span>Toshkent sh.</span>
                </div>
              </div>

              <!-- Imzo va Muhr qismi -->
              <div class="pt-2 flex justify-between items-end border-t border-gray-200">
                <div class="space-y-1">
                  <div class="w-16 h-4 border-b border-gray-400"></div>
                  <span class="text-[9px] text-gray-500 font-semibold">Rahbar imzosi</span>
                </div>
                <!-- Dumaloq Qizil Muhr imitatsiyasi -->
                <div class="w-12 h-12 rounded-full border-2 border-red-600/70 flex items-center justify-center p-1 transform -rotate-12 bg-red-50/50 shadow-inner">
                  <div class="text-[7px] font-bold text-red-600 text-center leading-none tracking-tighter uppercase">
                    ABDUGAFFAROV<br/>AVTO<br/>MCHJ<br/>★ LITSENZIYA ★
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>

    <!-- AI ADMIN CHAT MODALI -->
    <div v-if="isChatOpen" class="fixed bottom-6 right-6 z-50">
      <div class="bg-gray-900 border border-blue-500 rounded-3xl p-5 w-80 shadow-2xl space-y-4">
        <div class="flex justify-between items-center border-b border-gray-800 pb-3">
          <div class="flex items-center gap-2">
            <span class="w-3 h-3 bg-emerald-500 rounded-full"></span>
            <h3 class="font-black text-white text-sm">AI Admin</h3>
          </div>
          <button @click="isChatOpen = false" class="text-gray-400 hover:text-white font-bold">✕</button>
        </div>
        <div class="h-44 overflow-y-auto bg-gray-950 p-3 rounded-xl text-xs text-gray-300 border border-gray-800">
          <div class="bg-blue-600/20 border border-blue-500/30 p-2.5 rounded-xl text-blue-300">
            Assalomu alaykum, Abdugaffarov avto-saloni AI admini eshitadi, nima yordam bera olaman?
          </div>
        </div>
      </div>
    </div>

    <button 
      @click="isChatOpen = true" 
      class="fixed bottom-6 left-6 z-40 bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-full shadow-lg transition-all"
    >
      🤖
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import salonImg from '@/assets/image/salon.jpg'

const isChatOpen = ref(false)
</script>