<script>
  let { card, selected = false, onselect } = $props();
</script>

<button
  class="relative w-full rounded-3xl p-0.5 transition-all duration-300 group cursor-pointer text-left {selected ? 'ring-2 ring-indigo-400 shadow-lg shadow-indigo-500/20 scale-[1.02] bg-gradient-to-br from-indigo-500 to-violet-600' : ''}"
  onclick={onselect}
>
  <div class="relative rounded-[22px] overflow-hidden {selected ? 'bg-gradient-to-br from-indigo-500/5 to-violet-500/5' : ''}">
    <div class="relative bg-gradient-to-br {card.gradient} p-7 flex flex-col justify-between min-h-[200px] shadow-xl shadow-black/30">
      <div class="absolute inset-0 rounded-[22px] bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.25),transparent_50%)] pointer-events-none"></div>
      <div class="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/8 blur-3xl"></div>
      <div class="absolute -left-6 -bottom-6 h-36 w-36 rounded-full bg-white/4 blur-3xl"></div>

      {#if selected}
        <div class="absolute top-4 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="#6366f1" class="size-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>
        </div>
      {/if}

      <div class="relative z-10">
        <div class="flex items-start justify-between">
          <div class="flex items-center gap-3">
            <div class="flex -space-x-2">
              <div class="h-8 w-8 rounded-lg bg-amber-400/80 backdrop-blur-sm border border-white/20"></div>
              <div class="h-8 w-8 rounded-lg bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                <div class="h-4 w-4 rounded-full border border-white/60"></div>
              </div>
            </div>
            <span class="font-display text-sm tracking-[0.25em] text-white/60 font-semibold">NOVA</span>
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-7 text-white/30">
            <path d="M4.5 4.5a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h8.25a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3H4.5ZM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06Z" />
          </svg>
        </div>

        <div class="mt-9 font-mono text-base tracking-[0.15em] text-white/50">
          &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull;
        </div>

        <div class="mt-5 flex items-end justify-between">
          <div>
            <p class="text-[9px] uppercase tracking-widest text-white/40">Card Holder</p>
            <p class="text-xs font-medium text-white/80 tracking-wide">{card.name}</p>
          </div>
          <div class="text-right">
            <p class="text-[9px] uppercase tracking-widest text-white/40">Valid Thru</p>
            <p class="text-xs font-medium text-white/80 tracking-wide">12/30</p>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-zinc-900/90 px-5 py-3 flex items-center gap-3">
      <div class="flex-1 grid grid-cols-3 gap-3">
        <div class="text-center">
          <p class="text-[10px] uppercase tracking-widest text-zinc-500">Cashback</p>
          <p class="font-display text-sm font-bold text-white">{card.cashback}</p>
        </div>
        <div class="text-center">
          <p class="text-[10px] uppercase tracking-widest text-zinc-500">APR</p>
          <p class="font-display text-sm font-bold text-white">{card.apr}</p>
        </div>
        <div class="text-center">
          <p class="text-[10px] uppercase tracking-widest text-zinc-500">Annual Fee</p>
          <p class="font-display text-sm font-bold text-white">{card.annualFee === 0 ? 'Free' : `$${card.annualFee}`}</p>
        </div>
      </div>
    </div>
  </div>
</button>

<div class="mt-4 space-y-2 px-1">
  {#each card.perks as perk}
    <div class="flex items-center gap-2 text-xs text-zinc-400">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke={selected ? '#818cf8' : '#22c55e'} class="size-3.5 shrink-0">
        <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
      </svg>
      {perk}
    </div>
  {/each}
</div>
