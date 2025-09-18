<script setup lang="ts">
const nav = [
  { label: "Service", href: "#" },
  { label: "About us", href: "#" },
  { label: "Contact", href: "#" },
  { label: "FAQs", href: "#" },
]

const hotlines = ["Nhật Bản: +8480-3243-9399", "Việt Nam: +849-8876-7643"]

const addresses = [
  "VP Nhật: 170-0002 tokyo-to, toshima-ku, sugamo 2-5-9 fujita manson 701",
  "VP Việt Nam: Khu đô thị văn quán, phúc la, Hà Đông",
]
</script>

<template>
  <footer class="relative bg-neutral-900 text-neutral-200">
    <div
      class="pointer-events-none absolute inset-0 flex items-end justify-center opacity-5"
      aria-hidden="true"
    >
      <i class="i-lucide-asterisk w-[420px] h-[420px] translate-y-40" />
    </div>

    <div class="max-w-6xl mx-auto px-5 lg:px-6 py-10">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div class="space-y-6">
          <div class="space-y-2">
            <p class="text-xs tracking-[0.2em] text-neutral-400">LOGISTICS</p>
            <h3 class="text-3xl font-extrabold">EBISU</h3>
            <p class="text-lg tracking-wide text-neutral-300">VẬN CHUYỂN NHẬT VIỆT</p>
          </div>

          <a
            href="https://web.facebook.com/duong.tuan.minh.275478/?locale=vi_VN"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-neutral-900 hover:bg-neutral-100 transition"
          >
            Contact Us
            <div class="i-mdi:arrow-right w-4 h-4"></div>
          </a>

          <p class="text-xs text-neutral-500 pt-8">Copyrights by MH. All rights reserved.</p>
        </div>
        <div>
          <p class="text-sm text-neutral-400 mb-4">Navigation</p>
          <ul class="space-y-2">
            <li v-for="(item, i) in nav" :key="i">
              <a :href="item.href" class="text-neutral-300 hover:text-white transition">
                {{ item.label }}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p class="text-sm text-neutral-400 mb-4">Our address</p>

          <div class="space-y-4">
            <div>
              <p class="font-medium mb-1">Hotline:</p>
              <ul class="list-disc pl-5 space-y-1">
                <li v-for="(h, i) in hotlines" :key="i">{{ h }}</li>
              </ul>
            </div>

            <div>
              <p class="font-medium mb-1">Địa chỉ:</p>
              <ul class="list-disc pl-5 space-y-1">
                <li v-for="(a, i) in addresses" :key="i">{{ a }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
