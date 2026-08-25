<template>
  <div class="bg-gradient-to-br from-gray-900 via-gray-950 to-black min-h-screen py-12 text-white relative flex flex-col justify-between">
    <div class="max-w-7xl mx-auto px-6 space-y-16 w-full">
      
      <!-- Hero Section -->
      <section class="grid md:grid-cols-2 gap-12 items-center">
        
        <!-- Chap tomon: Reklama matni va imkoniyatlar -->
        <div class="space-y-6">
          <div class="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold tracking-wider uppercase">
            Abdugaffarov Avto-Salon
          </div>
          
          <h1 class="text-5xl font-extrabold tracking-tight leading-tight">
            Sizning orzuyingizdagi avtomobil <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">bizda!</span>
          </h1>
          
          <p class="text-lg text-gray-400 leading-relaxed">
            Biz sizga barcha turdagi avtomobillarni 30% boshlang'ich to'lov bilan 1 yildan 3 yilgacha muddatli to'lovga taqdim etamiz. 1 yil rasmiy kafolat va qulay shartlar!
          </p>
          
          <!-- Imkoniyatlar ro'yxati -->
          <ul class="space-y-3 text-gray-300">
            <li class="flex items-center gap-3">
              <span class="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold">✓</span> 
              30% boshlang'ich to'lov asosida
            </li>
            <li class="flex items-center gap-3">
              <span class="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold">✓</span> 
              1 yildan 3 yilgacha muddatli to'lov (Kredit/Lizing)
            </li>
            <li class="flex items-center gap-3">
              <span class="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold">✓</span> 
              1 yil rasmiy kafolat va 24/7 servis
            </li>
          </ul>
          
          <!-- Tugmalar guruhi -->
          <div class="flex flex-wrap gap-4">
            <button 
              @click="openChat"
              class="relative group overflow-hidden rounded-xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-500/30 transition-all duration-300 hover:bg-blue-500 hover:shadow-blue-500/50 hover:scale-105 cursor-pointer"
            >
              <span class="relative z-10 flex items-center gap-2">
                🤖 AI Admin bilan hisob-kitob
              </span>
              <div class="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </button>

            <button 
              @click="openBuyOptions"
              class="rounded-xl bg-emerald-600 px-6 py-4 font-bold text-white shadow-lg shadow-emerald-500/30 transition-all duration-300 hover:bg-emerald-500 hover:shadow-emerald-500/50 hover:scale-105 cursor-pointer flex items-center gap-2"
            >
              🛒 Sotib olish (Naqd / Karta)
            </button>
          </div>
        </div>

        <!-- O'ng tomon: Interaktiv avtomobillar kartalari -->
        <div class="grid grid-cols-1 gap-3 max-h-[580px] overflow-y-auto pr-2">
          <div 
            v-for="car in cars" 
            :key="car.name" 
            @click="selectCar(car)"
            class="group relative bg-gray-900/80 backdrop-blur-xl p-3.5 rounded-2xl border border-gray-800 shadow-xl cursor-pointer transition-all duration-500 hover:-translate-y-1.5 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/20 flex items-center gap-4"
          >
            <div class="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-30 transition duration-500 blur-sm"></div>

            <div class="relative z-10 w-28 h-16 rounded-xl overflow-hidden bg-gray-950 border border-gray-800 flex items-center justify-center shrink-0">
              <img :src="car.image" :alt="car.name" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>

            <div class="relative z-10 flex flex-col">
              <h3 class="text-lg font-black text-white group-hover:text-blue-400 transition-colors duration-300">
                {{ car.name }}
              </h3>
              <p class="text-xs font-medium text-gray-400 mt-0.5">
                Narxi: <span class="text-blue-400 font-bold">{{ car.cost }}</span>
              </p>
              <p class="text-[11px] text-gray-500 mt-0.5">30% to'lov | 1-3 yilgacha</p>
              <span class="text-[10px] text-blue-400 font-semibold mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Hisob-kitob qilish &rarr;
              </span>
            </div>
          </div>
        </div>

      </section>

      <!-- MIJOZLARNING FIKRLARI -->
      <section class="border-t border-gray-800/80 pt-16 space-y-12">
        <div class="text-center max-w-2xl mx-auto space-y-3">
          <div class="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            Mijozlarimiz fikri
          </div>
          <h2 class="text-3xl font-black tracking-tight text-white">Xaridorlarimiz nima deydi?</h2>
          <p class="text-sm text-gray-400">Salonimizdan turli xil avtomobillarni xarid qilgan mijozlarning real taassurotlari.</p>
        </div>

        <!-- CHEVROLET O'TZIYLARI -->
        <div class="space-y-6">
          <h2 class="text-2xl font-bold text-blue-400 border-l-4 border-blue-500 pl-3">Chevrolet Otziv</h2>
          
          <div class="grid md:grid-cols-3 gap-6">
            <!-- 1-Mijoz Fikri (Cobalt) -->
            <div class="bg-gray-900/70 border border-gray-800 p-6 rounded-2xl flex flex-col justify-between hover:border-blue-500/50 transition-all duration-300 shadow-xl group">
              <div class="space-y-4">
                <div class="w-full h-40 rounded-xl overflow-hidden bg-gray-950 border border-gray-800">
                  <img :src="cobaltImg" alt="Cobalt" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div class="flex items-center justify-between">
                  <h3 class="font-bold text-white text-lg">Javohir Toshmatov</h3>
                  <span class="text-xs text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">Cobalt egasi</span>
                </div>
                <p class="text-sm text-gray-300 leading-relaxed italic">
                  "Cobaltni 1 yilga nasiyaga olgandim. 30% boshlang'ich to'lovni qildim, qolganini oylarga bo'lib berishdi. Hech qanday ortiqcha ovvoragarchilik bo'lmadi, pasportning o'zi yetarli ekan. Rahmat!"
                </p>
              </div>
              <div class="flex items-center gap-1 text-yellow-400 mt-6 pt-4 border-t border-gray-800/80">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                <span class="text-xs text-gray-400 ml-2 font-medium">(5.0)</span>
              </div>
            </div>

            <!-- 2-Mijoz Fikri (Malibu 2) -->
            <div class="bg-gray-900/70 border border-gray-800 p-6 rounded-2xl flex flex-col justify-between hover:border-blue-500/50 transition-all duration-300 shadow-xl group">
              <div class="space-y-4">
                <div class="w-full h-40 rounded-xl overflow-hidden bg-gray-950 border border-gray-800">
                  <img :src="malibuImg" alt="Malibu 2" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div class="flex items-center justify-between">
                  <h3 class="font-bold text-white text-lg">Sardor Rahimov</h3>
                  <span class="text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">Malibu 2 egasi</span>
                </div>
                <p class="text-sm text-gray-300 leading-relaxed italic">
                  "Malibu 2 xarid qildim. Salon xodimlari juda madaniyatli va tezkor ishlasharkan. Naqd va karta orqali to'lov imkoniyati borligi juda qo'l keldi. 1 yillik kafolat ham berishdi, juda mamnunman!"
                </p>
              </div>
              <div class="flex items-center gap-1 text-yellow-400 mt-6 pt-4 border-t border-gray-800/80">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                <span class="text-xs text-gray-400 ml-2 font-medium">(5.0)</span>
              </div>
            </div>

            <!-- 3-Mijoz Fikri (Damas) -->
            <div class="bg-gray-900/70 border border-gray-800 p-6 rounded-2xl flex flex-col justify-between hover:border-blue-500/50 transition-all duration-300 shadow-xl group">
              <div class="space-y-4">
                <div class="w-full h-40 rounded-xl overflow-hidden bg-gray-950 border border-gray-800">
                  <img :src="damasImg" alt="Damas" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div class="flex items-center justify-between">
                  <h3 class="font-bold text-white text-lg">Umidjon Karimov</h3>
                  <span class="text-xs text-yellow-400 bg-yellow-500/10 px-2.5 py-1 rounded-full border border-yellow-500/20">Damas egasi</span>
                </div>
                <p class="text-sm text-gray-300 leading-relaxed italic">
                  "Ishlarimni rivojlantirish uchun Damas oldim. Boshlang'ich to'lovi ham hamyonbop chiqdi. AI admin orqali barcha hisob-kitobni oldindan bilib olganim juda qulay bo'ldi. Hammaga tavsiya qilaman!"
                </p>
              </div>
              <div class="flex items-center gap-1 text-yellow-400 mt-6 pt-4 border-t border-gray-800/80">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                <span class="text-xs text-gray-400 ml-2 font-medium">(5.0)</span>
              </div>
            </div>
          </div>
        </div>

        <!-- BYD O'TZIYLARI -->
        <div class="space-y-6 pt-6">
          <h2 class="text-2xl font-bold text-emerald-400 border-l-4 border-emerald-500 pl-3">BYD Otziv</h2>

          <div class="grid md:grid-cols-3 gap-6">
            <!-- 4-Mijoz Fikri (BYD Yuan Up) -->
            <div class="bg-gray-900/70 border border-gray-800 p-6 rounded-2xl flex flex-col justify-between hover:border-emerald-500/50 transition-all duration-300 shadow-xl group">
              <div class="space-y-4">
                <div class="w-full h-40 rounded-xl overflow-hidden bg-gray-950 border border-gray-800">
                  <img :src="bydYuanUpImg" alt="BYD Yuan Up" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div class="flex items-center justify-between">
                  <h3 class="font-bold text-white text-lg">Azizbek Mirzayev</h3>
                  <span class="text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">Yuan Up egasi</span>
                </div>
                <p class="text-sm text-gray-300 leading-relaxed italic">
                  "BYD Yuan Up elektromobilini tanladim. Dizayni ham, yurishi ham a'lo darajada. Ayniqsa, salon xodimlarining elektr transporti haqidagi bilimdonligi menga ko'p yordam berdi!"
                </p>
              </div>
              <div class="flex items-center gap-1 text-yellow-400 mt-6 pt-4 border-t border-gray-800/80">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                <span class="text-xs text-gray-400 ml-2 font-medium">(5.0)</span>
              </div>
            </div>

            <!-- 5-Mijoz Fikri (BYD E2) -->
            <div class="bg-gray-900/70 border border-gray-800 p-6 rounded-2xl flex flex-col justify-between hover:border-emerald-500/50 transition-all duration-300 shadow-xl group">
              <div class="space-y-4">
                <div class="w-full h-40 rounded-xl overflow-hidden bg-gray-950 border border-gray-800">
                  <img :src="bydE2Img" alt="BYD E2" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div class="flex items-center justify-between">
                  <h3 class="font-bold text-white text-lg">Dilnoza Karimova</h3>
                  <span class="text-xs text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">BYD E2 egasi</span>
                </div>
                <p class="text-sm text-gray-300 leading-relaxed italic">
                  "Shahar ichida qatnash uchun BYD E2 eng qulay variant ekan. Tejamkorligi va boshqaruvning yengilligi meni hayratda qoldirdi. Hujjat ishlarini tez bitirib berishgani uchun rahmat."
                </p>
              </div>
              <div class="flex items-center gap-1 text-yellow-400 mt-6 pt-4 border-t border-gray-800/80">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                <span class="text-xs text-gray-400 ml-2 font-medium">(5.0)</span>
              </div>
            </div>

            <!-- 6-Mijoz Fikri (BYD Song Plus) -->
            <div class="bg-gray-900/70 border border-gray-800 p-6 rounded-2xl flex flex-col justify-between hover:border-emerald-500/50 transition-all duration-300 shadow-xl group">
              <div class="space-y-4">
                <div class="w-full h-40 rounded-xl overflow-hidden bg-gray-950 border border-gray-800">
                  <img :src="bydSongPlusImg" alt="BYD Song Plus" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div class="flex items-center justify-between">
                  <h3 class="font-bold text-white text-lg">Rustam Umarov</h3>
                  <span class="text-xs text-yellow-400 bg-yellow-500/10 px-2.5 py-1 rounded-full border border-yellow-500/20">Song Plus egasi</span>
                </div>
                <p class="text-sm text-gray-300 leading-relaxed italic">
                  "Oila uchun BYD Song Plus oldim. Salon kengligi, komforti va smart funksiyalari yuqori darajada. Nasiya shartlari juda shaffof, hech qanday qiyinchilik bo'lmadi."
                </p>
              </div>
              <div class="flex items-center gap-1 text-yellow-400 mt-6 pt-4 border-t border-gray-800/80">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                <span class="text-xs text-gray-400 ml-2 font-medium">(5.0)</span>
              </div>
            </div>
          </div>
        </div>

      </section>

      <!-- KELAJAK TEXNOLOGIYALARI -->
      <section class="border-t border-gray-800/80 pt-16">
        <div class="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <div class="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            Kelajak Texnologiyalari
          </div>
          <h2 class="text-3xl font-black tracking-tight text-white">Ertangi kun avtosaloni bugun</h2>
          <p class="text-sm text-gray-400">Biz faqat mashina sotib qo'ymaymiz, balki mijozlarimiz uchun kelajakda yanada qulay raqamli ekotizimni yaratamiz.</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6">
          <div class="bg-gray-900/60 border border-gray-800/80 p-6 rounded-2xl hover:border-blue-500/50 transition-all duration-300 group">
            <div class="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 text-xl font-bold mb-4 group-hover:scale-110 transition-transform">⚡</div>
            <h3 class="text-lg font-bold text-white mb-2">Elektromobillar Kelajagi</h3>
            <p class="text-sm text-gray-400 leading-relaxed">Kelgusi yillarda salonimizda dunyo standartidagi zamonaviy elektromobillar va ularning quvvatlash stansiyalari taqdim etiladi.</p>
          </div>

          <div class="bg-gray-900/60 border border-gray-800/80 p-6 rounded-2xl hover:border-blue-500/50 transition-all duration-300 group">
            <div class="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 text-xl font-bold mb-4 group-hover:scale-110 transition-transform">📱</div>
            <h3 class="text-lg font-bold text-white mb-2">Raqamli Shartnoma & Lizing</h3>
            <p class="text-sm text-gray-400 leading-relaxed">Barcha hujjatlar va 30% lik boshlang'ich to'lov jarayonlarini onlayn tarzda, uydan chiqmagan holda rasmiylashtirish imkoniyati.</p>
          </div>

          <div class="bg-gray-900/60 border border-gray-800/80 p-6 rounded-2xl hover:border-blue-500/50 transition-all duration-300 group">
            <div class="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 text-xl font-bold mb-4 group-hover:scale-110 transition-transform">🛡️</div>
            <h3 class="text-lg font-bold text-white mb-2">Kengaytirilgan Servis Tarmoqlari</h3>
            <p class="text-sm text-gray-400 leading-relaxed">1 yillik kafolat doirasida avtomobilingizga 24/7 tezkor texnik yordam ko'rsatuvchi sun'iy intellektga ulangan diagnostika markazlari.</p>
          </div>
        </div>
      </section>

    </div>

    <!-- AI ADMIN CHAT MODAL -->
    <div v-if="isChatOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div class="bg-gray-900 border border-gray-800 w-full max-w-lg rounded-2xl shadow-2xl flex flex-col h-[560px] overflow-hidden">
        
        <!-- Chat Sarlavhasi -->
        <div class="bg-gray-950 px-6 py-4 border-b border-gray-800 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
            <div>
              <h3 class="font-bold text-white">Abdugaffarov AI Admin</h3>
              <p class="text-xs text-gray-400">30% to'lov / 1 yil muddatli nasiya / 1 yil kafolat</p>
            </div>
          </div>
          <button @click="closeChat" class="text-gray-400 hover:text-white text-xl font-bold cursor-pointer">&times;</button>
        </div>

        <!-- Xabarlar tarixi -->
        <div class="flex-1 p-4 overflow-y-auto space-y-4">
          <div v-for="(msg, index) in messages" :key="index" :class="['flex', msg.sender === 'user' ? 'justify-end' : 'justify-start']">
            <div :class="['max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line', msg.sender === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-800 text-gray-200 rounded-bl-none border border-gray-700']">
              {{ msg.text }}
            </div>
          </div>
        </div>

        <!-- Tezyurar savol tugmalari -->
        <div class="px-4 py-2.5 bg-gray-950/50 border-t border-gray-800 flex flex-col gap-2">
          <div class="flex gap-2 overflow-x-auto pb-1">
            <button @click="sendQuickPrompt('Cobalt 1 yilga nasiya')" class="text-xs bg-gray-800 hover:bg-gray-700 text-blue-400 border border-blue-500/30 px-3 py-1 rounded-full whitespace-nowrap cursor-pointer">🚗 Cobalt</button>
            <button @click="sendQuickPrompt('Malibu 2 Premier')" class="text-xs bg-gray-800 hover:bg-gray-700 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full whitespace-nowrap cursor-pointer">🚙 Malibu</button>
            <button @click="sendQuickPrompt('Tahoe')" class="text-xs bg-gray-800 hover:bg-gray-700 text-indigo-400 border border-indigo-500/30 px-3 py-1 rounded-full whitespace-nowrap cursor-pointer">🚙 Tahoe</button>
            <button @click="sendQuickPrompt('Onix Premier')" class="text-xs bg-gray-800 hover:bg-gray-700 text-blue-400 border border-blue-500/30 px-3 py-1 rounded-full whitespace-nowrap cursor-pointer">🚘 Onix</button>
            <button @click="sendQuickPrompt('Damas')" class="text-xs bg-gray-800 hover:bg-gray-700 text-yellow-400 border border-yellow-500/30 px-3 py-1 rounded-full whitespace-nowrap cursor-pointer">🚐 Damas</button>
          </div>
          <div class="flex gap-2 border-t border-gray-800/60 pt-2">
            <span class="text-[11px] text-gray-400 self-center font-medium mr-1">To'lov turi:</span>
            <button @click="sendQuickPrompt('Naqd pul orqali sotib olish')" class="text-xs bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/40 px-3 py-1 rounded-lg font-semibold cursor-pointer flex items-center gap-1">💵 Naqd</button>
            <button @click="sendQuickPrompt('Karta orqali to\'lab sotib olish')" class="text-xs bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 border border-indigo-500/40 px-3 py-1 rounded-lg font-semibold cursor-pointer flex items-center gap-1">💳 Karta</button>
          </div>
        </div>

        <!-- Xabar yozish inputi -->
        <div class="p-4 bg-gray-950 border-t border-gray-800 flex gap-3">
          <input 
            v-model="userInput" 
            @keyup.enter="sendMessage"
            type="text" 
            placeholder="Savolingizni yozing..." 
            class="flex-1 bg-gray-900 border border-gray-800 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
          />
          <button @click="sendMessage" class="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-xl text-sm font-bold transition cursor-pointer">
            Yuborish
          </button>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import cobaltImg from '@/assets/image/cobalt.jpg'
import malibuImg from '@/assets/image/malibu.jpg'
import onixImg from '@/assets/image/onix.jpg'
import damasImg from '@/assets/image/damas.jpg'
import tahoeImg from '@/assets/image/tahoe.jpg'

// BYD otziv rasmlari import qilindi
import bydYuanUpImg from '@/assets/image/byd-yuanup.png'
import bydE2Img from '@/assets/image/byd-e2.png'
import bydSongPlusImg from '@/assets/image/byd-songplus.png'

const cars = [
  { name: 'Damas', price: 'Hamyonbop mikroavtobus', cost: '100 млн сўм', image: damasImg },
  { name: 'Cobalt', price: 'Xalq tanlovi', cost: '140 млн сўм', image: cobaltImg },
  { name: 'Onix', price: 'Zamonaviy', cost: '190 млн сўм', image: onixImg },
  { name: 'Malibu 2', price: 'Biznes sinf', cost: '380 млн сўм', image: malibuImg },
  { name: 'Tahoe', price: 'Premium yo\'ltanlamas', cost: '950 млн сўм', image: tahoeImg },
];

const isChatOpen = ref(false)
const userInput = ref('')
const messages = ref([
  { sender: 'ai', text: 'Assalomu alaykum! Abdugaffarov avto-salonining AI yordamchisiman.\n\nCobalt, Tahoe, BYD yoki boshqa mashinalarni 1 yilga nasiyaga olish shartlari va to\'lov turlari bo\'yicha ma\'lumot berishga tayyorman. Pastdagi tugmalardan foydalaning!' }
])

const openChat = () => {
  isChatOpen.value = true
}

const openBuyOptions = () => {
  isChatOpen.value = true
  messages.value.push({ sender: 'user', text: 'Sotib olish uchun to\'lov turlarini ko\'rsating.' })
  setTimeout(() => {
    messages.value.push({ 
      sender: 'ai', 
      text: '🛒 To\'lov turini tanlang:\n• 💵 **Naqd pul** orqali\n• 💳 **Karta** orqali (Uzcard / Humo / Terminal)\n\nQaysi avtomobilni xarid qilmoqchisiz va qaysi to\'lov turini tanlaysiz?' 
    })
  }, 500)
}

const closeChat = () => {
  isChatOpen.value = false
}

const selectCar = (car) => {
  isChatOpen.value = true
  messages.value.push({ sender: 'user', text: `${car.name} ni 1 yilga nasiyaga olish shartlari` })
  
  setTimeout(() => {
    let reply = getCarCalculation(car.name)
    messages.value.push({ sender: 'ai', text: reply })
  }, 500)
}

const sendQuickPrompt = (text) => {
  userInput.value = text
  sendMessage()
}

const getCarCalculation = (query) => {
  const q = query.toLowerCase()

  if (q.includes('cobalt')) {
    return `🚗 Cobalt 1 yilga (12 oy) nasiya shartlari:\n• Umumiy narxi: 140,000,000 so'm\n• 30% Boshlang'ich to'lov: 42,000,000 so'm\n• Qolgan summa (12 oyga): 98,000,000 so'm\n• Oylik to'lov (12 oy davomida): ~8,166,000 so'm\n• Kafolat: 1 yil rasmiy servis\n\nTo'lov turini tanlang: Naqd yoki Karta?`
  } else if (q.includes('naqd')) {
    return `💵 Naqd pul orqali to'lov:\nMashinani to'liq naqd pulda yoki 30% boshlang'ich to'lovni naqd qilib sotib olsangiz, salonimiz tomonidan qo'shimcha chegirmalar va sovg'alar taqdim etiladi! Rasmiylashtirish uchun pasportning o'zi kifoya.`
  } else if (q.includes('karta') || q.includes('terminal')) {
    return `💳 Karta orqali to'lov:\nBarcha turdagi Uzcard, Humo va xalqaro bank kartalari (Terminal orqali yoki onlayn o'tkazma) qabul qilinadi. 30% boshlang'ich to'lovni va oylik nasiya to'lovlarini kartadan to'lashingiz mumkin!`
  } else if (q.includes('malibu')) {
    return `🚙 Malibu 2 1 yilga (12 oy) nasiya:\n• Umumiy narxi: 380,000,000 so'm\n• 30% Boshlang'ich to'lov: 114,000,000 so'm\n• Qolgan summa (12 oyga): 266,000,000 so'm\n• Oylik to'lov (12 oy): ~22,166,000 so'm\n• Kafolat: 1 yil rasmiy!`
  } else if (q.includes('tahoe')) {
    return `🚙 Tahoe 1 yilga (12 oy) nasiya:\n• Umumiy narxi: 950,000,000 so'm\n• 30% Boshlang'ich to'lov: 285,000,000 so'm\n• Qolgan summa (12 oy): 665,000,000 so'm\n• Oylik to'lov (12 oy): ~55,416,000 so'm\n• Kafolat: 1 yil rasmiy premium servis!`
  } else if (q.includes('onix')) {
    return `🚘 Onix 1 yilga (12 oy) nasiya:\n• Umumiy narxi: 190,000,000 so'm\n• 30% Boshlang'ich to'lov: 57,000,000 so'm\n• Qolgan summa (12 oy): 133,000,000 so'm\n• Oylik to'lov (12 oy): ~11,083,000 so'm\n• Kafolat: 1 yil rasmiy!`
  } else if (q.includes('damas')) {
    return `🚐 Damas 1 yilga (12 oy) nasiya:\n• Umumiy narxi: 100,000,000 so'm\n• 30% Boshlang'ich to'lov: 30,000,000 so'm\n• Qolgan summa (12 oy): 70,000,000 so'm\n• Oylik to'lov (12 oy): ~5,833,000 so'm\n• Kafolat: 1 yil rasmiy!`
  }
  
  return `📋 Hurmatli mijoz, 1 yillik nasiya savdosida 30% boshlang'ich to'lov qilinadi, qolgan qismi 12 oyga taqsimlanadi. To'lovni Naqd yoki Karta orqali amalga oshirishingiz mumkin!`
}

const sendMessage = () => {
  if (!userInput.value.trim()) return

  const text = userInput.value
  messages.value.push({ sender: 'user', text })
  userInput.value = ''

  setTimeout(() => {
    let aiReply = getCarCalculation(text)
    messages.value.push({ sender: 'ai', text: aiReply })
  }, 600)
}
</script>