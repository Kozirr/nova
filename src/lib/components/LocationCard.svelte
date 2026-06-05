<script>
  let { location } = $props();
</script>

<div class="rounded-3xl bg-zinc-900/50 border border-white/5 p-6 sm:p-7 group hover:border-white/10 hover:bg-zinc-900/60 transition-all">
  <div class="flex items-center justify-between mb-5">
    <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="#10b981" class="size-6">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
      </svg>
    </div>
    <span class="text-[10px] uppercase tracking-widest text-zinc-600 font-semibold">{location.city}</span>
  </div>

  <h3 class="font-display text-lg font-semibold text-white">{location.name}</h3>
  <p class="mt-2 text-sm text-zinc-400 leading-relaxed">{location.address}</p>

  <div class="mt-5 flex items-center gap-3 text-sm">
    <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 shrink-0">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="#818cf8" class="size-4">
        <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
      </svg>
    </div>
    <span class="text-indigo-400 font-medium">{location.phone}</span>
  </div>

  <div class="mt-3 flex items-start gap-3">
    <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 shrink-0 mt-0.5">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="#f59e0b" class="size-4">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    </div>
    <span class="text-sm text-zinc-500 leading-relaxed">{location.hours}</span>
  </div>

  <div class="mt-5 flex flex-wrap gap-2">
    {#each location.services as service}
      <span class="rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300 border border-white/5">{service}</span>
    {/each}
  </div>
</div>
