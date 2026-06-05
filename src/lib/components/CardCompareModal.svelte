<script>
  let { cards = [], open = false, onclose } = $props();

  function handleKeydown(e) {
    if (e.key === 'Escape') onclose();
  }
</script>

{#if open}
  <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4" onclick={onclose} role="presentation">
    <div class="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
    <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
    <div
      class="relative z-10 w-full max-w-5xl max-h-[85vh] overflow-auto rounded-3xl bg-zinc-900 border border-white/10 p-6 sm:p-8"
      role="dialog"
      aria-modal="true"
      tabindex="-1"
      onclick={(e) => e.stopPropagation()}
      onkeydown={handleKeydown}
    >
      <div class="flex items-center justify-between mb-6">
        <h3 class="font-display text-xl font-bold text-white">Compare Cards</h3>
        <button onclick={onclose} aria-label="Close comparison" class="rounded-lg p-2 text-zinc-400 hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-white/10">
              <th class="py-3 px-4 text-left text-zinc-400 font-medium">Feature</th>
              {#each cards as card}
                <th class="py-3 px-4 text-center">
                  <span class="inline-block rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white">{card.name}</span>
                </th>
              {/each}
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-white/5">
              <td class="py-3 px-4 text-zinc-400">Annual Fee</td>
              {#each cards as card}
                <td class="py-3 px-4 text-center text-white font-semibold">{card.annualFee === 0 ? 'Free' : `$${card.annualFee}`}</td>
              {/each}
            </tr>
            <tr class="border-b border-white/5">
              <td class="py-3 px-4 text-zinc-400">APR</td>
              {#each cards as card}
                <td class="py-3 px-4 text-center text-white">{card.apr}</td>
              {/each}
            </tr>
            <tr class="border-b border-white/5">
              <td class="py-3 px-4 text-zinc-400">Cashback</td>
              {#each cards as card}
                <td class="py-3 px-4 text-center text-emerald-400 font-semibold">{card.cashback}</td>
              {/each}
            </tr>
            <tr>
              <td class="py-3 px-4 text-zinc-400">Key Perks</td>
              {#each cards as card}
                <td class="py-3 px-4 text-center text-zinc-300">
                  <ul class="space-y-1 text-xs">
                    {#each card.perks.slice(0, 5) as perk}
                      <li>{perk}</li>
                    {/each}
                  </ul>
                </td>
              {/each}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
{/if}
