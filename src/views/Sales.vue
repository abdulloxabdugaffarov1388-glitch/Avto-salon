
 <template>
  <div class="bg-gray-950 min-h-screen text-white pb-20 overflow-x-hidden perspective-1000 relative">
    
    <!-- MASHINA QO'SHILDI XABARI (TOAST) -->
    <div v-if="showToast" class="fixed top-20 right-6 z-50 bg-blue-600 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce font-bold text-sm border border-blue-400">
      <span>🛒</span> Mashina savatga qo'shildi!
    </div>

    <!-- NAVBAR VA KORZINKA TUGMASI -->
    <header class="w-full border-b border-gray-800 bg-gray-950/80 backdrop-blur-md sticky top-0 z-45 px-6 py-4">
      <div class="max-w-7xl mx-auto flex justify-between items-center">
        <h1 class="text-lg font-black tracking-wider text-blue-500 uppercase transition-all duration-300 hover:scale-105 animate-pulse">
          Abdugaffarov Avto-Salon
        </h1>
        
        <div class="flex items-center gap-4">
          <button 
            @click="isCartOpen = true"
            class="relative bg-gray-900 border border-gray-800 hover:border-blue-500 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg hover:shadow-blue-500/20"
          >
            🛒 Savat
            <span v-if="totalCartCount > 0" class="absolute -top-2 -right-2 bg-blue-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black animate-bounce">
              {{ totalCartCount }}
            </span>
          </button>

          <button 
            @click="openGlobalContact" 
            class="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all duration-300 shadow-lg shadow-blue-600/30 hidden sm:block hover:scale-105 active:scale-95"
          >
            📞 Aloqa: 77 000 00 00
          </button>
        </div>
      </div>
    </header>

    <!-- BUYURTMA HOLATI PANELI -->
    <div v-if="orderStatus" class="max-w-7xl mx-auto px-6 pt-6 animate-fade-in-up">
      <div class="bg-gradient-to-r from-gray-900 to-gray-800 border border-blue-500/50 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_0_30px_-10px_rgba(37,99,235,0.5)]">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center animate-spin-slow">
            <span class="text-xl">🚀</span>
          </div>
          <div>
            <h4 class="text-white font-bold text-sm">Buyurtmangiz holati:</h4>
            <p class="text-blue-400 font-black uppercase text-xs sm:text-sm tracking-wider animate-pulse">
              {{ orderStatus === 'yigilyapti' ? '📦 Buyurtma yig\'ilmoqda...' : '🚀 Buyurtma yo\'lda!' }}
            </p>
          </div>
        </div>

        <div class="flex gap-3">
          <button 
            @click="orderStatus = (orderStatus === 'yigilyapti' ? 'yolda' : 'yigilyapti')"
            class="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all"
          >
            Holatni o'zgartirish
          </button>
          <button 
            @click="cancelOrder" 
            class="bg-red-500/20 hover:bg-red-500 text-red-500 hover:text-white px-4 py-2 rounded-lg text-xs font-black transition-all shadow-lg shadow-red-600/20"
          >
            ❌ Bekor qilish
          </button>
        </div>
      </div>
    </div>

    <!-- ASOSIY KONTENT -->
    <main class="max-w-7xl mx-auto py-16 px-6 space-y-20 w-full">
      
      <div class="text-center space-y-6">
        <div class="space-y-4">
          <h2 class="text-4xl md:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500 animate-text-reveal">
            Sotuvdagi avtomobilar
          </h2>
          <p class="text-gray-400 text-sm md:text-base animate-fade-in-up delay-300">
            Mashinani tanlang, rangini o'zgartiring va 3D formatda savatga qo'shing.
          </p>
        </div>

        <div class="max-w-xl mx-auto relative animate-fade-in-up">
          <span class="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">🔍</span>
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Mashina rusumini yozing (masalan: Malibu, Song Plus, Li-9)..." 
            class="w-full bg-gray-900 border border-gray-800 focus:border-blue-500 text-white placeholder-gray-500 text-sm rounded-2xl pl-12 pr-4 py-4 outline-none transition-all shadow-2xl focus:ring-2 focus:ring-blue-500/20"
          />
          <button v-if="searchQuery" @click="searchQuery = ''" class="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-white text-xs font-bold">
            ✕ Tozalash
          </button>
        </div>
      </div>

      <!-- 1. CHEVROLET MASHINALARI -->
      <div v-if="filteredChevrolet.length > 0" class="space-y-8">
        <div class="text-center">
          <h2 class="inline-block text-3xl md:text-4xl font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 drop-shadow-[0_0_20px_rgba(59,130,246,0.5)] border-b-2 border-blue-500/50 pb-2">
            Chevrolet Savdo Bo'limi
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="car in filteredChevrolet" :key="car.name" 
            class="bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-2xl space-y-6 flex flex-col justify-between transition-all duration-500 ease-out hover:-translate-y-3 hover:shadow-blue-600/20 hover:border-blue-500/50 group">
            
            <div>
              <div class="relative h-48 rounded-2xl overflow-hidden bg-gray-950 flex items-center justify-center border border-gray-800 mb-4 shadow-inner group-hover:shadow-blue-500/30">
                <img :src="car.image" :alt="car.name" :style="car.selectedC.filter" class="object-cover w-full h-full transition-all duration-700 ease-out group-hover:scale-110" />
                <span class="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-gray-300 border border-gray-700">
                  {{ car.selectedC.name }}
                </span>
              </div>
              
              <h3 class="text-xl font-black text-white text-center transition-all duration-300 group-hover:text-blue-400">
                {{ car.name }}
              </h3>
              
              <div class="flex gap-2 justify-center mt-4 flex-wrap">
                <button 
                  v-for="v in car.versions" :key="v.name"
                  @click="car.selectedV = v"
                  :class="['px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-300', 
                    car.selectedV.name === v.name ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/50 scale-105' : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700']"
                >
                  {{ v.name }}
                </button>
              </div>

              <div class="flex items-center justify-center gap-2 mt-4">
                <button 
                  v-for="color in car.colors" :key="color.name"
                  @click="car.selectedC = color"
                  :style="{ backgroundColor: color.hex }"
                  :class="['w-7 h-7 rounded-full border-2 transition-all duration-300 transform hover:scale-125 shadow-md', 
                    car.selectedC.name === color.name ? 'border-blue-400 scale-125 ring-2 ring-blue-500/40' : 'border-gray-700']"
                ></button>
              </div>
              <p class="text-center text-xs text-gray-400 mt-2">
                Rang: <span class="text-white font-bold">{{ car.selectedC.name }}</span>
              </p>
            </div>

            <div class="bg-gray-950 p-4 rounded-2xl border border-gray-800/60 space-y-2.5 text-sm">
              <div class="flex justify-between text-gray-400"><span>Narxi:</span> <span class="font-bold text-blue-400">{{ car.selectedV.priceNum }} mln so'm</span></div>
              <div class="flex justify-between text-gray-400"><span>Dvigatel:</span> <span class="text-white">{{ car.selectedV.engine }}</span></div>
              <div class="flex justify-between text-gray-400"><span>Ot kuchi:</span> <span class="font-bold text-emerald-400">{{ car.selectedV.hp }}</span></div>
            </div>

            <div class="space-y-3">
              <div class="flex items-center justify-between bg-gray-950 px-4 py-2 rounded-xl border border-gray-800">
                <span class="text-xs text-gray-400">Miqdori:</span>
                <div class="flex items-center gap-3">
                  <button @click="car.count > 1 ? car.count-- : 1" class="w-7 h-7 bg-gray-800 hover:bg-gray-700 rounded-lg font-bold text-sm flex items-center justify-center">-</button>
                  <span class="text-sm font-black text-white">{{ car.count }}</span>
                  <button @click="car.count++" class="w-7 h-7 bg-gray-800 hover:bg-gray-700 rounded-lg font-bold text-sm flex items-center justify-center">+</button>
                </div>
              </div>

              <button @click="addToCart(car)" class="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-xl font-bold text-xs transition-all duration-300 shadow-lg shadow-blue-600/40 active:scale-95">
                🛒 Savatga qo'shish
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. BYD MASHINALARI -->
      <div v-if="filteredByd.length > 0" class="space-y-8">
        <div class="text-center">
          <h2 class="inline-block text-3xl md:text-4xl font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-300 to-cyan-300 drop-shadow-[0_0_20px_rgba(20,184,166,0.5)] border-b-2 border-teal-500/50 pb-2">
            BYD Elektromobillar Savdo Bo'limi
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="car in filteredByd" :key="car.name" 
            class="bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-2xl space-y-6 flex flex-col justify-between transition-all duration-500 ease-out hover:-translate-y-3 hover:shadow-teal-600/20 hover:border-teal-500/50 group">
            
            <div>
              <div class="relative h-48 rounded-2xl overflow-hidden bg-gray-950 flex items-center justify-center border border-gray-800 mb-4 shadow-inner group-hover:shadow-teal-500/30">
                <img :src="car.image" :alt="car.name" :style="car.selectedC.filter" class="object-cover w-full h-full transition-all duration-700 ease-out group-hover:scale-110" />
                <span class="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-gray-300 border border-gray-700">
                  {{ car.selectedC.name }}
                </span>
              </div>
              
              <h3 class="text-xl font-black text-white text-center transition-all duration-300 group-hover:text-teal-400">
                {{ car.name }}
              </h3>
              
              <div class="flex gap-2 justify-center mt-4 flex-wrap">
                <button 
                  v-for="v in car.versions" :key="v.name"
                  @click="car.selectedV = v"
                  :class="['px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-300', 
                    car.selectedV.name === v.name ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/50 scale-105' : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700']"
                >
                  {{ v.name }}
                </button>
              </div>

              <div class="flex items-center justify-center gap-2 mt-4">
                <button 
                  v-for="color in car.colors" :key="color.name"
                  @click="car.selectedC = color"
                  :style="{ backgroundColor: color.hex }"
                  :class="['w-7 h-7 rounded-full border-2 transition-all duration-300 transform hover:scale-125 shadow-md', 
                    car.selectedC.name === color.name ? 'border-teal-400 scale-125 ring-2 ring-teal-500/40' : 'border-gray-700']"
                ></button>
              </div>
              <p class="text-center text-xs text-gray-400 mt-2">
                Rang: <span class="text-white font-bold">{{ car.selectedC.name }}</span>
              </p>
            </div>

            <div class="bg-gray-950 p-4 rounded-2xl border border-gray-800/60 space-y-2.5 text-sm">
              <div class="flex justify-between text-gray-400"><span>Narxi:</span> <span class="font-bold text-teal-400">{{ car.selectedV.priceNum }} mln so'm</span></div>
              <div class="flex justify-between text-gray-400"><span>Batareya:</span> <span class="text-white">{{ car.selectedV.engine }}</span></div>
              <div class="flex justify-between text-gray-400"><span>Masofa:</span> <span class="font-bold text-emerald-400">{{ car.selectedV.hp }}</span></div>
            </div>

            <div class="space-y-3">
              <div class="flex items-center justify-between bg-gray-950 px-4 py-2 rounded-xl border border-gray-800">
                <span class="text-xs text-gray-400">Miqdori:</span>
                <div class="flex items-center gap-3">
                  <button @click="car.count > 1 ? car.count-- : 1" class="w-7 h-7 bg-gray-800 hover:bg-gray-700 rounded-lg font-bold text-sm flex items-center justify-center">-</button>
                  <span class="text-sm font-black text-white">{{ car.count }}</span>
                  <button @click="car.count++" class="w-7 h-7 bg-gray-800 hover:bg-gray-700 rounded-lg font-bold text-sm flex items-center justify-center">+</button>
                </div>
              </div>

              <button @click="addToCart(car)" class="w-full bg-teal-600 hover:bg-teal-500 py-3 rounded-xl font-bold text-xs transition-all duration-300 shadow-lg shadow-teal-600/40 active:scale-95">
                🛒 Savatga qo'shish
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. LEAP MOTORS MASHINALARI -->
      <div v-if="filteredLeapMotors.length > 0" class="space-y-8">
        <div class="text-center">
          <h2 class="inline-block text-3xl md:text-4xl font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-300 to-pink-400 drop-shadow-[0_0_20px_rgba(217,70,239,0.5)] border-b-2 border-purple-500/50 pb-2">
            Leap Motors Savdo Bo'limi
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="car in filteredLeapMotors" :key="car.name" 
            class="bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-2xl space-y-6 flex flex-col justify-between transition-all duration-500 ease-out hover:-translate-y-3 hover:shadow-purple-600/20 hover:border-purple-500/50 group">
            
            <div>
              <div class="relative h-48 rounded-2xl overflow-hidden bg-gray-950 flex items-center justify-center border border-gray-800 mb-4 shadow-inner group-hover:shadow-purple-500/30">
                <img :src="car.image" :alt="car.name" :style="car.selectedC.filter" class="object-cover w-full h-full transition-all duration-700 ease-out group-hover:scale-110" />
                <span class="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-gray-300 border border-gray-700">
                  {{ car.selectedC.name }}
                </span>
              </div>
              
              <h3 class="text-xl font-black text-white text-center transition-all duration-300 group-hover:text-purple-400">
                {{ car.name }}
              </h3>
              
              <div class="flex gap-2 justify-center mt-4 flex-wrap">
                <button 
                  v-for="v in car.versions" :key="v.name"
                  @click="car.selectedV = v"
                  :class="['px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-300', 
                    car.selectedV.name === v.name ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/50 scale-105' : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700']"
                >
                  {{ v.name }}
                </button>
              </div>

              <div class="flex items-center justify-center gap-2 mt-4">
                <button 
                  v-for="color in car.colors" :key="color.name"
                  @click="car.selectedC = color"
                  :style="{ backgroundColor: color.hex }"
                  :class="['w-7 h-7 rounded-full border-2 transition-all duration-300 transform hover:scale-125 shadow-md', 
                    car.selectedC.name === color.name ? 'border-purple-400 scale-125 ring-2 ring-purple-500/40' : 'border-gray-700']"
                ></button>
              </div>
              <p class="text-center text-xs text-gray-400 mt-2">
                Rang: <span class="text-white font-bold">{{ car.selectedC.name }}</span>
              </p>
            </div>

            <div class="bg-gray-950 p-4 rounded-2xl border border-gray-800/60 space-y-2.5 text-sm">
              <div class="flex justify-between text-gray-400"><span>Narxi:</span> <span class="font-bold text-purple-400">{{ car.selectedV.priceNum }} mln so'm</span></div>
              <div class="flex justify-between text-gray-400"><span>Batareya:</span> <span class="text-white">{{ car.selectedV.engine }}</span></div>
              <div class="flex justify-between text-gray-400"><span>Masofa:</span> <span class="font-bold text-emerald-400">{{ car.selectedV.hp }}</span></div>
            </div>

            <div class="space-y-3">
              <div class="flex items-center justify-between bg-gray-950 px-4 py-2 rounded-xl border border-gray-800">
                <span class="text-xs text-gray-400">Miqdori:</span>
                <div class="flex items-center gap-3">
                  <button @click="car.count > 1 ? car.count-- : 1" class="w-7 h-7 bg-gray-800 hover:bg-gray-700 rounded-lg font-bold text-sm flex items-center justify-center">-</button>
                  <span class="text-sm font-black text-white">{{ car.count }}</span>
                  <button @click="car.count++" class="w-7 h-7 bg-gray-800 hover:bg-gray-700 rounded-lg font-bold text-sm flex items-center justify-center">+</button>
                </div>
              </div>

              <button @click="addToCart(car)" class="w-full bg-purple-600 hover:bg-purple-500 py-3 rounded-xl font-bold text-xs transition-all duration-300 shadow-lg shadow-purple-600/40 active:scale-95">
                🛒 Savatga qo'shish
              </button>
            </div>
          </div>
        </div>
      </div>

    </main>

    <!-- SAVAT MODALI -->
    <div v-if="isCartOpen" class="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex justify-end">
      <div class="w-full max-w-md bg-gray-900 h-full p-6 flex flex-col justify-between border-l border-gray-800 overflow-y-auto shadow-2xl">
        <div class="space-y-6">
          <div class="flex justify-between items-center border-b border-gray-800 pb-4">
            <h3 class="text-lg font-black text-white">Sizning Savatingiz</h3>
            <button @click="isCartOpen = false" class="text-gray-400 hover:text-white font-bold text-lg">✕</button>
          </div>

          <div v-if="cart.length === 0" class="text-center py-20 text-gray-500 text-sm">
            Savatingiz hozircha bo'sh 🚗
          </div>

          <div v-for="(item, index) in cart" :key="index" class="bg-gray-950 border border-gray-800 rounded-2xl p-4 space-y-4">
            <div class="flex justify-between items-start">
              <div>
                <h4 class="font-black text-white text-sm">{{ item.name }} ({{ item.version.name }})</h4>
                <p class="text-xs text-gray-400">Rang: {{ item.color.name }} | Soni: {{ item.count }} ta</p>
              </div>
              <button @click="removeFromCart(index)" class="text-red-400 hover:text-red-300 text-xs font-bold">O'chirish</button>
            </div>

            <div class="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label class="text-gray-400 block mb-1">Muddat (Yil):</label>
                <select v-model.number="item.years" class="w-full bg-gray-900 border border-gray-800 rounded-xl p-2 text-white focus:outline-none">
                  <option :value="1">1 yil (12 oy)</option>
                  <option :value="2">2 yil (24 oy)</option>
                  <option :value="3">3 yil (36 oy)</option>
                  <option :value="4">4 yil (48 oy)</option>
                  <option :value="5">5 yil (60 oy)</option>
                </select>
              </div>

              <div>
                <label class="text-gray-400 block mb-1">Boshlang'ich (%):</label>
                <select v-model.number="item.downPaymentPercent" class="w-full bg-gray-900 border border-gray-800 rounded-xl p-2 text-white focus:outline-none">
                  <option :value="0">0%</option>
                  <option :value="10">10%</option>
                  <option :value="20">20%</option>
                  <option :value="30">30%</option>
                  <option :value="40">40%</option>
                  <option :value="50">50%</option>
                </select>
              </div>
            </div>

            <div class="bg-gray-900 p-3 rounded-xl border border-gray-800 flex justify-between items-center text-xs">
              <span class="text-gray-400">Oylik to'lov:</span>
              <span class="font-black text-emerald-400">{{ calculateMonthly(item) }} mln so'm / oy</span>
            </div>
          </div>
        </div>

        <div class="space-y-4 pt-4 border-t border-gray-800">
          <div class="flex justify-between text-sm font-bold">
            <span class="text-gray-400">Umumiy narx:</span>
            <span class="text-blue-400">{{ totalCartPrice }} mln so'm</span>
          </div>
          <button @click="openCheckoutModal" class="w-full bg-emerald-600 hover:bg-emerald-500 py-3 rounded-xl font-bold text-xs text-white transition-all shadow-lg shadow-emerald-600/40">
            Rasmiylashtirishga o'tish
          </button>
        </div>
      </div>
    </div>

    <!-- BUYURTMANI RASmiylashtirish MODALI -->
    <div v-if="isCheckoutModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div class="bg-gray-900 border border-blue-500/30 p-8 rounded-3xl w-full max-w-md shadow-2xl shadow-blue-900/50 space-y-6">
        <h3 class="text-2xl font-black text-white text-center">Buyurtmani Yakunlash</h3>
        
        <div class="space-y-4">
          <div>
            <label class="block text-xs text-blue-400 uppercase font-bold mb-1">Telefon raqamingiz</label>
            <input 
              v-model="orderForm.phone" 
              type="tel" 
              placeholder="+998 90 123 45 67"
              class="w-full bg-gray-950 border border-gray-700 p-3 rounded-xl text-white focus:border-blue-500 outline-none transition-all text-sm"
            />
          </div>

          <div>
            <div class="flex justify-between items-center mb-1">
              <label class="block text-xs text-blue-400 uppercase font-bold">Lokatsiya (Manzil)</label>
              <button @click="openGoogleMaps" class="text-xs text-emerald-400 hover:underline flex items-center gap-1 font-bold">
                🗺️ Google Maps ochish
              </button>
            </div>
            <input 
              v-model="orderForm.location" 
              type="text" 
              placeholder="Manzilingizni kiriting yoki xaritadan tanlang..."
              class="w-full bg-gray-950 border border-gray-700 p-3 rounded-xl text-white focus:border-blue-500 outline-none transition-all text-sm"
            />
          </div>
        </div>

        <div class="flex gap-4 pt-2">
          <button 
            @click="isCheckoutModalOpen = false" 
            class="flex-1 py-3 bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition-all font-bold text-xs"
          >
            Bekor qilish
          </button>
          <button 
            @click="confirmOrder" 
            class="flex-1 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-all font-bold text-xs shadow-lg shadow-blue-600/30"
          >
            Tasdiqlash
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<style>
@keyframes text-reveal {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}
.animate-text-reveal { animation: text-reveal 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; }

@keyframes fade-in-up {
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
}
.animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
.delay-300 { animation-delay: 0.3s; }

.animate-spin-slow { animation: spin 3s linear infinite; }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
</style>

<script setup>
import { ref, computed, reactive } from 'vue'

import malibuImg from '@/assets/image/malibu.jpg'
import trackerImg from '@/assets/image/tracker.jpg'
import onixImg from '@/assets/image/onix.jpg'
import equinoxImg from '@/assets/image/equinox.jpg'
import cobaltImg from '@/assets/image/cobalt.jpg'
import damasImg from '@/assets/image/damas.jpg'

import bydSongPlusImg from '@/assets/image/byd-songplus.png'
import bydYuanUpImg from '@/assets/image/byd-yuanup.png'
import bydE2Img from '@/assets/image/byd-e2.png'

import li9Img from '@/assets/image/li-9.png'
import liC16Img from '@/assets/image/li-c16.png'
import liL6Img from '@/assets/image/li-L6.png'

const SALON_PHONE = "77 000 00 00"
const isCartOpen = ref(false)
const isCheckoutModalOpen = ref(false)
const showToast = ref(false)
const cart = ref([])
const searchQuery = ref('')

const orderStatus = ref(null)

const orderForm = reactive({
  phone: '',
  location: ''
})

const chevroletCars = ref([
  { 
    name: 'Chevrolet Malibu 2', image: malibuImg, count: 1, 
    versions: [{ name: 'LTZ', priceNum: 350, engine: '1.5 L', hp: '160' }, { name: 'Premier', priceNum: 380, engine: '2.0 L', hp: '250' }], 
    colors: [
      { name: 'Qora', hex: '#000000', filter: 'brightness(0.3) contrast(1.2)' }, 
      { name: 'Oq', hex: '#FFFFFF', filter: 'brightness(1.2) contrast(1)' },
      { name: 'Qizil', hex: '#EF4444', filter: 'sepia(1) hue-rotate(300deg) saturate(3)' }
    ], 
    selectedV: null, selectedC: null 
  },
  { 
    name: 'Chevrolet Tracker', image: trackerImg, count: 1, 
    versions: [{ name: 'LTZ', priceNum: 245, engine: '1.2 L', hp: '132' }], 
    colors: [
      { name: 'Oq', hex: '#FFFFFF', filter: 'brightness(1.2)' }, 
      { name: 'Qora', hex: '#000000', filter: 'brightness(0.3) contrast(1.2)' },
      { name: 'Ko\'k', hex: '#3B82F6', filter: 'sepia(1) hue-rotate(180deg) saturate(2)' }
    ], 
    selectedV: null, selectedC: null 
  },
  { 
    name: 'Chevrolet Onix', image: onixImg, count: 1, 
    versions: [{ name: 'LTZ', priceNum: 195, engine: '1.2 L', hp: '132' }], 
    colors: [
      { name: 'Qora', hex: '#000000', filter: 'brightness(0.3)' }, 
      { name: 'Oq', hex: '#FFFFFF', filter: 'brightness(1.2)' }
    ], 
    selectedV: null, selectedC: null 
  },
  { 
    name: 'Chevrolet Equinox', image: equinoxImg, count: 1, 
    versions: [{ name: 'Premier', priceNum: 395, engine: '2.0 L', hp: '233' }], 
    colors: [
      { name: 'Qora', hex: '#000000', filter: 'brightness(0.3)' }, 
      { name: 'Oq', hex: '#FFFFFF', filter: 'brightness(1.2)' }
    ], 
    selectedV: null, selectedC: null 
  },
  { 
    name: 'Chevrolet Cobalt', image: cobaltImg, count: 1, 
    versions: [{ name: 'Style', priceNum: 150, engine: '1.5 L', hp: '106' }], 
    colors: [
      { name: 'Oq', hex: '#FFFFFF', filter: 'brightness(1.2)' }, 
      { name: 'Qora', hex: '#000000', filter: 'brightness(0.3)' }
    ], 
    selectedV: null, selectedC: null 
  },
  { 
    name: 'Chevrolet Damas', image: damasImg, count: 1, 
    versions: [{ name: 'Standard', priceNum: 90, engine: '0.8 L', hp: '38' }], 
    colors: [
      { name: 'Oq', hex: '#FFFFFF', filter: 'brightness(1.2)' }, 
      { name: 'Bej', hex: '#FDE68A', filter: 'sepia(0.5) brightness(1.1)' }
    ], 
    selectedV: null, selectedC: null 
  }
])

const bydCars = ref([
  { 
    name: 'BYD Song Plus', image: bydSongPlusImg, count: 1, 
    versions: [{ name: 'Champion', priceNum: 340, engine: '71.7 kWh', hp: '520 km' }, { name: 'Flagship', priceNum: 375, engine: '87.0 kWh', hp: '605 km' }], 
    colors: [
      { name: 'Oq', hex: '#FFFFFF', filter: 'brightness(1.2) contrast(1)' },
      { name: 'Qora', hex: '#000000', filter: 'brightness(0.3) contrast(1.2)' }, 
      { name: 'Kulrang', hex: '#6B7280', filter: 'grayscale(1) brightness(0.8)' }
    ], 
    selectedV: null, selectedC: null 
  },
  { 
    name: 'BYD Yuan Up', image: bydYuanUpImg, count: 1, 
    versions: [{ name: 'Comfort', priceNum: 210, engine: '32 kWh', hp: '301 km' }, { name: 'Luxury', priceNum: 235, engine: '45.1 kWh', hp: '401 km' }], 
    colors: [
      { name: 'Oq', hex: '#FFFFFF', filter: 'brightness(1.2)' }, 
      { name: 'Yashil', hex: '#10B981', filter: 'sepia(1) hue-rotate(90deg) saturate(2)' },
      { name: 'Qora', hex: '#000000', filter: 'brightness(0.3) contrast(1.2)' }
    ], 
    selectedV: null, selectedC: null 
  },
  { 
    name: 'BYD E2', image: bydE2Img, count: 1, 
    versions: [{ name: 'Luxury', priceNum: 180, engine: '43.2 kWh', hp: '405 km' }], 
    colors: [
      { name: 'Oq', hex: '#FFFFFF', filter: 'brightness(1.2)' }, 
      { name: 'Qora', hex: '#000000', filter: 'brightness(0.3)' }
    ], 
    selectedV: null, selectedC: null 
  }
])

const leapMotorsCars = ref([
  { 
    name: 'Leap Motors Li-9', image: li9Img, count: 1, 
    versions: [{ name: 'Ultra', priceNum: 450, engine: '52.3 kWh', hp: '1315 km' }, { name: 'Max', priceNum: 490, engine: '52.3 kWh', hp: '1412 km' }], 
    colors: [
      { name: 'Oq', hex: '#FFFFFF', filter: 'brightness(1.2)' }, 
      { name: 'Qora', hex: '#000000', filter: 'brightness(0.3) contrast(1.2)' },
      { name: 'Kumush', hex: '#9CA3AF', filter: 'grayscale(0.5) brightness(1)' }
    ], 
    selectedV: null, selectedC: null 
  },
  { 
    name: 'Leap Motors Li-C16', image: liC16Img, count: 1, 
    versions: [{ name: 'Smart', priceNum: 310, engine: '67.7 kWh', hp: '520 km' }, { name: 'Flagship', priceNum: 350, engine: '80.4 kWh', hp: '580 km' }], 
    colors: [
      { name: 'Oq', hex: '#FFFFFF', filter: 'brightness(1.2)' }, 
      { name: 'Qora', hex: '#000000', filter: 'brightness(0.3)' },
      { name: 'Ko\'k', hex: '#3B82F6', filter: 'sepia(1) hue-rotate(180deg) saturate(2)' }
    ], 
    selectedV: null, selectedC: null 
  },
  { 
    name: 'Leap Motors Li-L6', image: liL6Img, count: 1, 
    versions: [{ name: 'Pro', priceNum: 380, engine: '36.8 kWh', hp: '1220 km' }, { name: 'Max', priceNum: 410, engine: '36.8 kWh', hp: '1390 km' }], 
    colors: [
      { name: 'Oq', hex: '#FFFFFF', filter: 'brightness(1.2)' }, 
      { name: 'Qora', hex: '#000000', filter: 'brightness(0.3)' },
      { name: 'Kulrang', hex: '#6B7280', filter: 'grayscale(1) brightness(0.8)' }
    ], 
    selectedV: null, selectedC: null 
  }
])

chevroletCars.value.forEach(car => { car.selectedV = car.versions[0]; car.selectedC = car.colors[0]; })
bydCars.value.forEach(car => { car.selectedV = car.versions[0]; car.selectedC = car.colors[0]; })
leapMotorsCars.value.forEach(car => { car.selectedV = car.versions[0]; car.selectedC = car.colors[0]; })

const filteredChevrolet = computed(() => chevroletCars.value.filter(car => car.name.toLowerCase().includes(searchQuery.value.toLowerCase())))
const filteredByd = computed(() => bydCars.value.filter(car => car.name.toLowerCase().includes(searchQuery.value.toLowerCase())))
const filteredLeapMotors = computed(() => leapMotorsCars.value.filter(car => car.name.toLowerCase().includes(searchQuery.value.toLowerCase())))

const addToCart = (car) => {
  cart.value.push({
    name: car.name,
    version: { ...car.selectedV },
    color: { ...car.selectedC },
    count: car.count,
    years: 3,
    downPaymentPercent: 20
  })
  showToast.value = true
  setTimeout(() => { showToast.value = false }, 2500)
}

const removeFromCart = (index) => {
  cart.value.splice(index, 1)
}

const totalCartCount = computed(() => cart.value.reduce((sum, item) => sum + item.count, 0))
const totalCartPrice = computed(() => cart.value.reduce((sum, item) => sum + (item.version.priceNum * item.count), 0))

const calculateMonthly = (item) => {
  const total = item.version.priceNum * item.count
  const downPayment = total * (item.downPaymentPercent / 100)
  const remaining = total - downPayment
  const months = item.years * 12
  return (remaining / months).toFixed(1)
}

const openGlobalContact = () => {
  alert(`Bog'lanish uchun raqam: ${SALON_PHONE}`)
}

const openCheckoutModal = () => {
  if (cart.value.length === 0) return
  isCartOpen.value = false
  isCheckoutModalOpen.value = true
}

const openGoogleMaps = () => {
  window.open('https://www.google.com/maps', '_blank')
}

const confirmOrder = () => {
  if (!orderForm.phone || !orderForm.location) {
    alert("Iltimos, telefon raqam va manzilni kiriting!")
    return
  }
  isCheckoutModalOpen.value = false
  orderStatus.value = 'yigilyapti'
  cart.value = []
  alert("Buyurtmangiz tez orada yetkaziladi va yetkazilganda nomeringizga telefon qilinadi yoki sms boradi!")
}

const cancelOrder = () => {
  orderStatus.value = null
  orderForm.phone = ''
  orderForm.location = ''
}
</script>