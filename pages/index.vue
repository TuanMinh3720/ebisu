<template>
  <div class="container mx-auto">
    <div class="flex w-full border-b pb-2">
      <div class="w-3/5 p-5">
        <p class="font-bold text-20 -mt-1">EBISU</p>
        <div class="flex items-center gap-3 -mt-30">
          <p class="font-bold text-40px">VẬN CHUYỂN NHẬT VIỆT</p>
          <div class="i-mdi:airplane text-10"></div>
        </div>
        <div class="mt-5 flex items-center gap-5">
          <img class="w-437px h-290px" src="/img/pic1.jpg" alt="logo" />
          <div class="mt-30">
            <p>Kiểm tra lộ trình hàng gửi (check mã tracking)</p>
            <button
              class="mt-5 bg-black text-white px-4 py-2 rounded rounded-5 flex items-center gap-2 outline-none"
            >
              Check ngay
              <div class="i-mdi:arrow-right"></div>
            </button>
          </div>
        </div>
      </div>
      <div class="w-2/5 mt-5"><img class="w-520px h-317px" src="/img/pic2.jpg" alt="logo" /></div>
    </div>
    <img src="/public/img/pic3.jpg" class="w-full" alt="" />
    <div class="relative flex justify-center items-center p-5">
      <p class="text-15 text-start font-bold relative z-10">BẢNG GIÁ CƯỚC VẬN CHUYỂN</p>

      <img src="/img/pic5.png" alt="Airplane" class="absolute right-0 top-1/2 -translate-y-1/2 w-20" />

      <img src="/img/pic6.png" alt="Flower" class="absolute left-0 top-1/2 -translate-y-1/2 w-20" />
    </div>

    <div class="flex items-center p-5 gap-20">
      <div class="flex flex-col gap-2 w-1/2">
        <p class="font-semibold text-10">Bảng giá hàng thông thường CARGO</p>
        <img src="/public/img/pic4.png" alt="Cargo" class="mt-20" />
      </div>
      <PriceTable class="w-1/2" />
    </div>
    <div class="flex items-center p-5 gap-20">
      <PriceTable1 class="w-2/3" />
      <div class="flex flex-col gap-2 w-1/3">
        <p class="font-semibold text-10">Bảng giá hàng phụ thu (Ngoài tiền cước vận chuyển thông thường)</p>
        <img src="/public/img/pic7.png" alt="Cargo" class="mt-50" />
      </div>
    </div>
    <img src="/img/pic8.jpg" class="w-full" alt="" />
    <p class="text-center mt-30 text-15 font-bold">CHÍNH SÁCH BẢO HIỂM</p>
    <p class="text-center text-10 font-bold">
      Đối với hàng hóa thông thường và hàng hóa giá trị cao (trên ¥20.000)
    </p>
    <div class="flex flex-wrap justify-center gap-8 mt-35">
      <div
        v-for="(item, i) in items"
        :key="i"
        class="flex flex-col items-center text-center max-w-sm p-6 border bg-gray-100 border-gray-300 rounded-xl shadow-sm"
      >
        <div class="w-30 h-30 rounded-full bg-amber-200 flex items-center justify-center shadow-sm">
          <div :class="`${item.icon} w-15 h-15`"></div>
        </div>
        <p class="font-bold mt-4">{{ item.title }}</p>
        <p class="mt-2 text-gray-700">
          {{ item.desc }}
        </p>
      </div>
    </div>
    <div class="mt-20 p-5">
      <p class="text-15 font-bold w-50%">HÌNH THỨC GỬI HÀNG NỘI ĐỊA VIỆT</p>
      <div class="flex items-center">
        <div class="w-full">
          <img src="/img/pic9.png" class="mt-30" alt="" />
          <img src="/img/pic10.png" class="mt-40" alt="" />
        </div>
        <section class="max-w-3xl mx-auto rounded-lg p-6 md:p-8 relative">
          <div class="absolute left-6 top-6 bottom-6 w-px bg-black"></div>

          <div class="space-y-10">
            <div class="relative pl-9">
              <!-- chấm tròn -->
              <div
                class="absolute -left-7 w-10 h-10 -top-2 rounded-full bg-black border-4 border-gray-200"
              ></div>
              <h3 class="font-bold text-lg mb-2">GỬI XE</h3>
              <ul class="list-disc pl-5 space-y-1 text-sm md:text-base">
                <li>Áp dụng với khách hàng trên 10kg/chuyến</li>
                <li>
                  Công ty hỗ trợ free ship đến văn phòng nhà xe (phạm vi bán kính 10km từ Công ty) bến xe Giáp
                  Bát, Mỹ Đình, Nước Ngầm.
                </li>
                <li>
                  Khách hàng gửi xe trong bến: chịu phí vào bến 30k/lần, số lượng lớn trên 50kg/chuyến free
                  phí vào bến.
                </li>
              </ul>
            </div>

            <!-- GỬI CHUYỂN PHÁT -->
            <div class="relative pl-9">
              <div
                class="absolute -left-7 w-10 h-10 -top-2 rounded-full bg-black border-4 border-gray-200"
              ></div>
              <h3 class="font-bold text-lg mb-2">GỬI CHUYỂN PHÁT</h3>
              <ul class="list-disc pl-5 space-y-1 text-sm md:text-base">
                <li>Ems</li>
                <li>Viettel Post</li>
                <li>Hình thức khác (Khách hàng tự lên đơn và theo dõi)</li>
              </ul>
            </div>

            <div class="relative pl-9">
              <div
                class="absolute -left-7 w-10 h-10 -top-2 rounded-full bg-black border-4 border-gray-200"
              ></div>
              <h3 class="font-bold text-lg mb-2">KHÁCH ĐẾN LẤY, SHIP NỘI THÀNH</h3>
              <ul class="list-disc pl-5 space-y-1 text-sm md:text-base">
                <li>
                  Free ship nội thành Hà Nội với khách hàng đạt sản lượng trên 100kg/chuyến (bán kính 10km từ
                  địa điểm kho phát hàng).
                </li>
                <li>
                  Khách yêu cầu đặt ship, khách thanh toán phí ship theo giá trên app giao hàng của
                  grab,xanhsm,....
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
const items = [
  {
    icon: "i-mdi:gift-outline",
    title: "Bảo hiểm hàng hóa 4%",
    desc: "BỒI THƯỜNG 100% giá trị hóa đơn hàng (khách báo giá trước khi gửi hàng) trong trường hợp thất lạc, hư hỏng nặng",
  },
  {
    icon: "i-mdi:truck-outline",
    title: "Không sử dụng bảo hiểm hàng hóa",
    desc: "BỒI THƯỜNG 300.000VND/KG trong trường hợp thất lạc hàng, hư hỏng nặng",
  },
  {
    icon: "i-mdi:cellphone",
    title: "Đối với hàng hóa dễ hư hỏng",
    desc: "Áp dụng mức bảo hiểm cơ bản 4~% tùy loại hàng hóa, sản lượng...",
  },
]
</script>
