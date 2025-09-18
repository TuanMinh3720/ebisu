<script setup lang="ts">
type Row = { weight: string; vnd: string; jpy: string }

const props = withDefaults(
  defineProps<{
    rows?: Row[]
    titleWeight?: string
    titleVND?: string
    titleJPY?: string
  }>(),
  {
    rows: () => [
      { weight: "1–5kg", vnd: "200.000đ", jpy: "¥1,150" },
      { weight: "5–20kg", vnd: "195.000đ", jpy: "¥1,100" },
      { weight: "20–50kg", vnd: "185.000đ", jpy: "¥1,050" },
      { weight: "Trên 50kg", vnd: "Liên hệ", jpy: "Liên hệ" },
      { weight: "Hóa đơn, chứng từ", vnd: "250.000đ", jpy: "¥1,500" },
    ],
    titleWeight: "Cân nặng",
    titleVND: "Việt Nam Đồng",
    titleJPY: "Yên Nhật",
  },
)
</script>

<template>
  <section class="w-full p-4 md:p-6 rounded-3xl bg-gray-100 shadow-lg">
    <div class="grid grid-cols-3 gap-3 md:gap-4" role="table" aria-label="Bảng giá">
      <div
        class="rounded-xl text-center py-3 md:py-4 font-semibold text-white bg-slate-700/95 ring-1 ring-white/10"
        role="columnheader"
      >
        {{ titleWeight }}
      </div>
      <div
        class="rounded-xl text-center py-3 md:py-4 font-semibold text-white bg-slate-700/95 ring-1 ring-white/10"
        role="columnheader"
      >
        {{ titleVND }}
      </div>
      <div
        class="rounded-xl text-center py-3 md:py-4 font-semibold text-white bg-slate-700/95 ring-1 ring-white/10"
        role="columnheader"
      >
        {{ titleJPY }}
      </div>

      <template v-for="(r, i) in props.rows" :key="i">
        <div
          class="rounded-xl px-4 py-3 md:py-3.5 text-center bg-slate-600/70 text-white ring-1 ring-black/5"
          role="cell"
        >
          {{ r.weight }}
        </div>
        <div
          class="rounded-xl px-4 py-3 md:py-3.5 text-center bg-gray-400/70 text-gray-900 ring-1 ring-black/5"
          role="cell"
        >
          {{ r.vnd }}
        </div>
        <div
          class="rounded-xl px-4 py-3 md:py-3.5 text-center bg-gray-300/70 text-gray-900 ring-1 ring-black/5"
          role="cell"
        >
          {{ r.jpy }}
        </div>
      </template>
    </div>
  </section>
</template>
