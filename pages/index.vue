
<script setup>
const skills = ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'Nuxt 3']

const projects = [
  {
    title: 'POS Kasir Toko',
    description: 'Website untuk mengelola barang dan transaksi penjualan.',
    icon: '🛒'
  },
  {
    title: 'Bloom Flower Shop',
    description: 'Desain UI/UX aplikasi toko bunga menggunakan Figma.',
    icon: '💐'
  }
]
</script>

<template>
  <div class="min-h-screen bg-[#fff8fa] text-[#44313c]">
    <!-- Navbar -->
    <header class="sticky top-0 border-b border-pink-100 bg-white/95">
      <nav class="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a href="#home" class="text-2xl font-bold text-[#a84d75]">
          alma<span class="text-pink-400">.</span>
        </a>

        <div class="flex gap-5 text-sm font-medium sm:gap-7">
          <a href="#home" class="hover:text-pink-500">Home</a>
          <a href="#about" class="hover:text-pink-500">About</a>
          <a href="#projects" class="hover:text-pink-500">Projects</a>
          <a href="#contact" class="hover:text-pink-500">Contact</a>
        </div>
      </nav>
    </header>

    <main>
      <!-- Hero -->
      <section id="home" class="bg-gradient-to-br from-pink-50 to-pink-200">
        <div class="mx-auto grid max-w-6xl items-center gap-10 px-6 py-24 md:grid-cols-2">
          <div>
            <p class="inline-block rounded-full bg-white px-4 py-2 text-sm text-[#a84d75]">
              🎀 Student of Software Engineering
            </p>

            <h1 class="mt-6 text-5xl font-extrabold leading-tight sm:text-6xl">
              Hi, I'm <span class="text-[#a84d75]">Alma!</span>
            </h1>

            <h2 class="mt-3 text-2xl font-semibold">
              Creative Tech Learner.
            </h2>

            <p class="mt-5 max-w-lg leading-8 text-gray-600">
              Halo! Aku siswi Rekayasa Perangkat Lunak yang tertarik
              dengan web development, UI/UX design, dan teknologi.
              Selamat datang di website portofolioku!
            </p>

            <div class="mt-8 flex flex-wrap gap-4">
              <a href="#projects"
                class="rounded-full bg-[#a84d75] px-6 py-3 font-semibold text-white hover:bg-pink-500">
                Lihat Proyek ↗
              </a>

              <a href="#about"
                class="rounded-full border border-[#a84d75] px-6 py-3 font-semibold text-[#a84d75] hover:bg-white">
                Tentang Aku
              </a>
            </div>
          </div>

          <div class="mx-auto w-full max-w-sm rounded-[2rem] border-4 border-white bg-white p-5 shadow-xl">
            <div class="flex h-72 flex-col items-center justify-center rounded-3xl bg-pink-100">
              <span class="text-8xl">🌷</span>
              <p class="mt-4 text-sm text-[#a84d75]">Your photo here</p>
            </div>

            <h3 class="mt-5 text-center text-xl font-bold">
              Alma Nurul Azkiya
            </h3>
            <p class="mt-2 text-center text-gray-500">
              Student • RPL
            </p>
          </div>
        </div>
      </section>

      <!-- About -->
      <section id="about" class="mx-auto max-w-6xl px-6 py-20">
        <p class="text-sm font-bold uppercase tracking-widest text-pink-500">
          Get to know me
        </p>

        <h2 class="mt-3 text-3xl font-bold">About Me ♡</h2>

        <p class="mt-5 max-w-3xl leading-8 text-gray-600">
          Aku adalah siswi SMK jurusan Rekayasa Perangkat Lunak.
          Saat ini aku belajar membuat website, menggunakan framework
          Nuxt, dan merancang antarmuka aplikasi yang menarik serta mudah digunakan.
        </p>

        <div class="mt-7 grid gap-4 sm:grid-cols-2">
          <div class="rounded-2xl bg-white p-5 shadow-sm">
            <p class="text-sm text-gray-500">Education</p>
            <p class="mt-2 font-bold">SMKN 71 Jakarta</p>
          </div>

          <div class="rounded-2xl bg-white p-5 shadow-sm">
            <p class="text-sm text-gray-500">Major</p>
            <p class="mt-2 font-bold">Rekayasa Perangkat Lunak</p>
          </div>
        </div>
      </section>

      <!-- Skills -->
      <section class="bg-white px-6 py-20">
        <div class="mx-auto max-w-6xl">
          <h2 class="text-3xl font-bold">My Skills ♡</h2>

          <div class="mt-7 flex flex-wrap gap-3">
            <span
              v-for="skill in skills"
              :key="skill"
              class="rounded-full bg-pink-50 px-5 py-3 font-medium text-[#a84d75]"
            >
              {{ skill }}
            </span>
          </div>
        </div>
      </section>

      <!-- Projects -->
      <section id="projects" class="mx-auto max-w-6xl px-6 py-20">
        <h2 class="text-3xl font-bold">My Projects ♡</h2>
        <p class="mt-3 text-gray-500">
          Beberapa proyek latihan yang aku kerjakan.
        </p>

        <div class="mt-8 grid gap-6 md:grid-cols-2">
          <article
            v-for="project in projects"
            :key="project.title"
            class="rounded-3xl border border-pink-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span class="text-5xl">{{ project.icon }}</span>
            <h3 class="mt-5 text-xl font-bold">{{ project.title }}</h3>
            <p class="mt-3 leading-7 text-gray-600">
              {{ project.description }}
            </p>
          </article>
        </div>
      </section>

      <!-- Contact -->
      <section id="contact" class="bg-pink-100 px-6 py-20 text-center">
        <h2 class="text-3xl font-bold">Let's Connect! 💌</h2>
        <p class="mx-auto mt-4 max-w-xl leading-7 text-gray-600">
          Terima kasih sudah mengunjungi portofolioku.
          Yuk, terhubung denganku!
        </p>

        <a
          href="mailto:emailkamu@example.com"
          class="mt-7 inline-block rounded-full bg-[#a84d75] px-7 py-3 font-semibold text-white hover:bg-pink-500"
        >
          Email Me ↗
        </a>
      </section>
    </main>

    <footer class="bg-white px-6 py-6 text-center text-sm text-gray-500">
      © {{ new Date().getFullYear() }} Alma Nurul Azkiya · Made with ♡
    </footer>
  </div>
</template>
