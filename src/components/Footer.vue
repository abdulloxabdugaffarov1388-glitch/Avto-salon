

   <template>
  <footer class="bg-gray-950 border-t border-gray-800/80 text-gray-400 py-16 px-6 relative overflow-hidden">
    
    <!-- Orqa fondagi nur effekti -->
    <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-blue-600/10 blur-[120px] pointer-events-none rounded-full"></div>

    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 relative z-10">
      
      <!-- 1. Brand va Ma'lumot -->
      <div class="space-y-4 md:col-span-1">
        <router-link to="/" class="flex items-center space-x-3 group cursor-pointer inline-flex">
          <div class="relative overflow-hidden rounded-2xl border border-blue-500/30 bg-gray-900 shadow-lg shadow-blue-600/20 group-hover:border-blue-400 group-hover:shadow-blue-500/50 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
            <img 
              :src="logoImg" 
              alt="Abdugaffarov Avto Logo" 
              class="w-10 h-10 object-cover transform transition-transform duration-700 ease-out group-hover:scale-110" 
            />
          </div>
          <div class="flex flex-col">
            <span class="text-white font-black tracking-widest text-sm transition-colors group-hover:text-blue-400">ABDUGAFFAROV</span>
            <span class="text-[9px] text-blue-400 font-bold tracking-[0.2em] uppercase">Avto Salon</span>
          </div>
        </router-link>
        <p class="text-xs text-gray-500 leading-relaxed">
          O'zbekistondagi eng zamonaviy va qulay Chevrolet avtomobillari rasmiy savdo uyi. 3D formatda tanlang va buyurtma bering.
        </p>
      </div>

      <!-- 2. Tezkor havolalar -->
      <div class="space-y-3">
        <h4 class="text-white font-black text-sm tracking-wider uppercase">Menu</h4>
        <ul class="space-y-2 text-xs font-semibold">
          <li>
            <router-link to="/" class="hover:text-blue-400 transition-all duration-300 hover:translate-x-1 inline-block">Bosh sahifa</router-link>
          </li>
          <li>
            <router-link to="/sales" class="hover:text-blue-400 transition-all duration-300 hover:translate-x-1 inline-block">Savdo va Modellar</router-link>
          </li>
          <li>
            <router-link to="/promotions" class="hover:text-blue-400 transition-all duration-300 hover:translate-x-1 inline-block">Aksiyalar</router-link>
          </li>
          <li>
            <router-link to="/about" class="hover:text-blue-400 transition-all duration-300 hover:translate-x-1 inline-block">Biz haqimizda</router-link>
          </li>
        </ul>
      </div>

      <!-- 3. Aloqa ma'lumotlari -->
      <div class="space-y-3">
        <h4 class="text-white font-black text-sm tracking-wider uppercase">Bog'lanish</h4>
        <div class="space-y-2 text-xs">
          <p class="flex items-center gap-2">
            <span class="text-blue-400">📞</span> 
            <a href="tel:+998770000000" class="hover:text-white transition-colors">+998 77 000 00 00</a>
          </p>
          <p class="flex items-center gap-2">
            <span class="text-blue-400">📍</span> 
            <span>Toshkent shahri, Avtosalon ko'chasi</span>
          </p>
          <p class="flex items-center gap-2">
            <span class="text-blue-400">⏰</span> 
            <span>Har kuni: 09:00 - 20:00</span>
          </p>
        </div>
      </div>

      <!-- 4. Ijtimoiy tarmoqlar va AI Chat -->
      <div class="space-y-3">
        <h4 class="text-white font-black text-sm tracking-wider uppercase">Ijtimoiy Tarmoqlar</h4>
        <p class="text-xs text-gray-500">Bizni kuzatib boring va yangi chegirmalardan xabardor bo'ling.</p>
        
        <div class="flex items-center gap-3 pt-2">
          
          <!-- Instagram (AI Chatni ochadi) -->
          <button 
            @click="openAiChat('instagram')" 
            class="w-12 h-12 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center relative group hover:border-blue-500 transition-all duration-300 shadow-lg hover:shadow-blue-600/40 hover:-translate-y-1 active:scale-95 cursor-pointer overflow-hidden p-2"
            title="Instagram Direct (AI Chat)"
          >
            <!-- Instagram rasmi -->
            <img :src="instaImg" alt="Instagram" class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" />
            <!-- Ustiga qo'yilgan salon logosi -->
            <img :src="logoImg" alt="Logo" class="absolute bottom-1 right-1 w-4 h-4 rounded-full border border-blue-400 object-cover shadow-md bg-gray-950" />
          </button>

          <!-- Telegram (To'g'ridan-to'g'ri @abdugaffar0vv ga o'tadi) -->
          <a 
            href="https://t.me/abdugaffar0vv" 
            target="_blank" 
            rel="noopener noreferrer"
            class="w-12 h-12 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center relative group hover:border-blue-500 transition-all duration-300 shadow-lg hover:shadow-blue-600/40 hover:-translate-y-1 active:scale-95 overflow-hidden p-2"
            title="Telegram (@abdugaffar0vv)"
          >
            <!-- Telegram rasmi -->
            <img :src="tgImg" alt="Telegram" class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" />
            <!-- Ustiga qo'yilgan salon logosi -->
            <img :src="logoImg" alt="Logo" class="absolute bottom-1 right-1 w-4 h-4 rounded-full border border-blue-400 object-cover shadow-md bg-gray-950" />
          </a>

          <!-- Facebook (AI Chatni ochadi) -->
          <button 
            @click="openAiChat('facebook')" 
            class="w-12 h-12 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center relative group hover:border-blue-500 transition-all duration-300 shadow-lg hover:shadow-blue-600/40 hover:-translate-y-1 active:scale-95 cursor-pointer overflow-hidden p-2"
            title="Facebook Messenger (AI Chat)"
          >
            <!-- Facebook rasmi -->
            <img :src="fbImg" alt="Facebook" class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" />
            <!-- Ustiga qo'yilgan salon logosi -->
            <img :src="logoImg" alt="Logo" class="absolute bottom-1 right-1 w-4 h-4 rounded-full border border-blue-400 object-cover shadow-md bg-gray-950" />
          </button>

        </div>
      </div>

    </div>

    <!-- Pastki Copyright qismi -->
    <div class="max-w-7xl mx-auto mt-12 pt-6 border-t border-gray-900 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-600">
      <p>&copy; 2026 Abdugaffarov Avto-Salon. Barcha huquqlar himoyalangan.</p>
      <p class="mt-2 sm:mt-0 text-blue-500/80 font-semibold">Certificate Project 🚀</p>
    </div>

    <!-- AI Chat Modal oynasi -->
    <div v-if="isChatOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div class="bg-gray-900 border border-gray-800 w-full max-w-lg rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        
        <!-- Modal Header -->
        <div class="px-5 py-4 border-b border-gray-800 flex items-center justify-between bg-gray-950">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs overflow-hidden border border-blue-400">
              <img :src="logoImg" alt="logo" class="w-full h-full object-cover" />
            </div>
            <div>
              <h3 class="text-white text-sm font-bold">Abdugaffarov Avto AI Assist</h3>
              <p class="text-[10px] text-emerald-400 flex items-center gap-1">
                <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Online ({{ currentPlatform }})
              </p>
            </div>
          </div>
          <button @click="isChatOpen = false" class="text-gray-400 hover:text-white text-lg font-bold px-2 py-1 cursor-pointer">
            ✕
          </button>
        </div>

        <!-- Chat Messages Body -->
        <div class="p-4 h-80 overflow-y-auto space-y-3 text-xs flex flex-col" ref="chatContainer">
          <div v-for="(msg, index) in messages" :key="index" :class="['flex', msg.sender === 'user' ? 'justify-end' : 'justify-start']">
            <div :class="['max-w-[80%] p-3 rounded-xl leading-relaxed', msg.sender === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-800 text-gray-200 rounded-bl-none']">
              <p v-html="msg.text"></p>
            </div>
          </div>
        </div>

        <!-- Chat Input Footer -->
        <div class="p-3 border-t border-gray-800 bg-gray-950 flex gap-2">
          <input 
            v-model="userInput" 
            @keyup.enter="sendMessage"
            type="text" 
            placeholder="Avtosalon bo'yicha savol bering..." 
            class="flex-1 bg-gray-900 border border-gray-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
          />
          <button 
            @click="sendMessage" 
            class="bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2 rounded-xl transition-colors text-xs cursor-pointer"
          >
            Yuborish
          </button>
        </div>

      </div>
    </div>

  </footer>
</template>

<script setup>
import { ref, nextTick } from 'vue'

// Rasmlarni import qilish (fayl yo'llarini o'zingiznikiga moslab to'g'rilang)
import instaImg from '@/assets/image/insta.png'
import tgImg from '@/assets/image/tg.png'
import fbImg from '@/assets/image/fb.png'
import logoImg from '@/assets/image/logo.png'


const isChatOpen = ref(false)
const currentPlatform = ref('')
const userInput = ref('')
const chatContainer = ref(null)
const messages = ref([])

const openAiChat = (platform) => {
  currentPlatform.value = platform === 'instagram' ? 'Instagram Direct' : 'Facebook Messenger'
  isChatOpen.value = true
  
  if (messages.value.length === 0) {
    messages.value.push({
      sender: 'ai',
      text: `Salom! Siz Abdugaffarov Avto-saloning ${currentPlatform.value} sahifasidasiz. Sizga qanday yordam kerak? Chevrolet modellarimiz, narxlar, shartlar yoki 3D tanlov haqida istalgan savolingizni berishingiz mumkin! 🚗✨`
    })
  }
}

const sendMessage = async () => {
  const text = userInput.value.trim()
  if (!text) return

  messages.value.push({ sender: 'user', text })
  userInput.value = ''
  
  await nextTick()
  scrollToBottom()

  setTimeout(async () => {
    const reply = getBotResponse(text)
    messages.value.push({ sender: 'ai', text: reply })
    await nextTick()
    scrollToBottom()
  }, 500)
}

const scrollToBottom = () => {
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  }
}

const getBotResponse = (query) => {
  const q = query.toLowerCase()

  if (q.includes('malibu') || q.includes('malibu 2')) {
    return "Chevrolet Malibu 2 avtosalonimizda mavjud! Turbo 2.0 dvigatel, zamonaviy qulayliklar va premium dizaynga ega. Batafsil ma'lumot olish uchun Telegram orqali <a href='https://t.me/abdugaffar0vv' target='_blank' class='text-blue-400 underline font-bold'>@abdugaffar0vv</a> bilan bog'lanishingiz mumkin."
  } else if (q.includes('narx') || q.includes('summa') || q.includes('pul') || q.includes('kredit')) {
    return "Avtomobillarimiz uchun qulay muddatli to'lov (kredit) va lizing shartlari mavjud. Shuningdek, shaxsiy Telegram orqali <a href='https://t.me/abdugaffar0vv' target='_blank' class='text-blue-400 underline font-bold'>@abdugaffar0vv</a> ga yozib narxlarni aniqlashtirishingiz mumkin."
  } else if (q.includes('manzil') || q.includes('qayerda') || q.includes('lokatsiya')) {
    return "Bizning asosiy avtosalonimiz: Toshkent shahri, Avtosalon ko'chasi. Har kuni 09:00 dan 20:00 gacha xizmatingizdamiz!"
  } else if (q.includes('telefon') || q.includes('nomer') || q.includes('aloqa')) {
    return "Biz bilan bog'lanish uchun telefon raqamimiz: <a href='tel:+998770000000' class='text-blue-400 underline font-bold'>+998 77 000 00 00</a>. Yoki to'g'ridan-to'g'ri Telegram lichkamizga yozing: <a href='https://t.me/abdugaffar0vv' target='_blank' class='text-blue-400 underline font-bold'>@abdugaffar0vv</a>"
  } else if (q.includes('3d') || q.includes('format')) {
    return "Ha, saytimizda avtomobillarni 3D formatda ko'rib chiqish va o'zingizga yoqqan rangni tanlab buyurtma berish imkoniyati mavjud!"
  } else {
    return "Savolingiz uchun rahmat! Abdugaffarov Avto-salonida barcha turdagi Chevrolet avtomobillari mavjud. Agar sizga tezkor va aniq javob kerak bo'lsa, Telegram lichkamizga o'ting: <a href='https://t.me/abdugaffar0vv' target='_blank' class='text-blue-400 underline font-bold'>@abdugaffar0vv</a> 🚀"
  }
}
</script>