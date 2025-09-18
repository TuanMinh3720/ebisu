<script setup lang="ts">
type Row = { fee: string; goods: string }

const props = withDefaults(
  defineProps<{
    titleFee?: string
    titleGoods?: string
    rows?: Row[]
  }>(),
  {
    titleFee: "Phụ thu",
    titleGoods: "Hàng",
    rows: () => [
      {
        fee: "¥1.500/1 máy (không tính cân)",
        goods: "Các dòng Điện thoại từ Ip15 trở xuống\nĐiện thoại Ip 16 → ¥1.500 /1 máy",
      },
      { fee: "¥2.000/1 máy + cân", goods: "Các dòng  Laptop, ipad,..." },
      { fee: "¥1.000/1 máy + cân", goods: "Các dòng Đồng hồ,..." },
      { fee: "¥1.000/1 chiếc + cân", goods: "Phụ thu chiều dài, gậy bi-a, gậy golf,..." },
      { fee: "¥1.000/1 chai + cân", goods: "Dòng nước hoa,..." },
      { fee: "¥1.500/1 bộ (không tính cân)", goods: "Hồ sơ, giầy tờ,..." },
      { fee: "¥1.000/1 chai + cân", goods: "Rượu hàng rẻ, Hàng giả trị khai báo có giá rẻ,..." },
      { fee: "Liên hệ", goods: "Hàng điện tử số lượng lớn" },
    ],
  },
)
</script>

<template>
  <section class="max-w-4xl mx-auto p-4 md:p-6 rounded-3xl bg-gray-100 shadow-lg">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4" role="table" aria-label="Bảng phụ thu">
      <div
        class="rounded-xl py-3 md:py-4 text-center font-semibold text-white bg-slate-700/95 ring-1 ring-white/10"
        role="columnheader"
      >
        {{ titleFee }}
      </div>
      <div
        class="rounded-xl py-3 md:py-4 text-center font-semibold text-white bg-slate-700/95 ring-1 ring-white/10"
        role="columnheader"
      >
        {{ titleGoods }}
      </div>

      <template v-for="(r, i) in props.rows" :key="i">
        <div
          class="rounded-xl flex items-center justify-center md:py-3.5 text-center bg-slate-600/70 text-white ring-1 ring-black/5"
          role="cell"
        >
          {{ r.fee }}
        </div>
        <div
          class="rounded-xl px-4 py-3 md:py-3.5 bg-gray-400/70 text-gray-900 ring-1 ring-black/5"
          role="cell"
        >
          <p class="text-center md:text-left">
            {{ r.goods }}
          </p>
        </div>
      </template>
    </div>
  </section>
</template>
