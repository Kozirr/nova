<script>
  import { stats } from '$lib/data/stats.js';
</script>

<section class="border-y border-white/5 bg-zinc-900/20 py-12">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-2 gap-8 lg:grid-cols-4">
      {#each stats as stat, i}
        <div class="text-center">
          <div class="font-display text-4xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent sm:text-5xl">
            {stat.value}
          </div>
          <div class="mt-1.5 text-sm font-medium text-zinc-500">{stat.label}</div>
        </div>
      {/each}
    </div>
  </div>
</section>
