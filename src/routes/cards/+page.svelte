<script>
  import { cardProducts } from '$lib/data/cards.js';
  import CardTile from '$lib/components/CardTile.svelte';
  import CardCompareModal from '$lib/components/CardCompareModal.svelte';

  const categories = ['all', 'cashback', 'premium', 'travel'];
  let activeCategory = $state('all');
  let selectedCards = $state([]);
  let compareOpen = $state(false);

  let filteredCards = $derived(
    activeCategory === 'all'
      ? cardProducts
      : cardProducts.filter(c => c.category === activeCategory)
  );

  function selectCard(card) {
    if (selectedCards.includes(card)) return;
    if (selectedCards.length < 3) {
      selectedCards = [...selectedCards, card];
    }
  }

  function removeCard(card) {
    selectedCards = selectedCards.filter(c => c !== card);
  }
</script>

<div class="space-y-12 pb-16">
  <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
    <div class="mb-10">
      <span class="inline-block rounded-full bg-amber-500/10 px-4 py-1.5 text-xs font-medium text-amber-400 border border-amber-500/20">Products</span>
      <h1 class="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">Choose Your <span class="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">Card</span></h1>
      <p class="mt-3 text-zinc-400 max-w-xl">Find the perfect card for your lifestyle. Select up to 3 to compare.</p>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex gap-2 flex-wrap">
        {#each categories as cat}
          <button
            class="rounded-full px-4 py-2 text-sm font-medium transition-all {activeCategory === cat ? 'bg-indigo-500 text-white' : 'bg-white/10 text-white hover:bg-white/15'}"
            onclick={() => activeCategory = cat}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        {/each}
      </div>
    </div>

    {#if selectedCards.length > 0}
      <div class="mb-6 flex flex-wrap items-center gap-3">
        <span class="text-xs text-zinc-500 font-medium">Comparing:</span>
        {#each selectedCards as card (card.id)}
          <button
            class="inline-flex items-center gap-1.5 rounded-full {card.id === 'platinum' ? 'bg-violet-500/15 text-violet-300' : card.id === 'gold' ? 'bg-amber-500/15 text-amber-300' : card.id === 'student' ? 'bg-cyan-500/15 text-cyan-300' : card.id === 'business' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-blue-500/15 text-blue-300'} px-3 py-1 text-xs font-medium border border-white/5 hover:border-white/10 transition-all"
            onclick={() => removeCard(card)}
          >
            {card.name}
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-3"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
          </button>
        {/each}
        <button
          class="rounded-full px-5 py-2 text-sm font-medium bg-indigo-500 text-white hover:bg-indigo-400 transition-all"
          onclick={() => compareOpen = true}
        >
          Compare now
        </button>
      </div>
    {/if}

    {#if selectedCards.length === 0}
      <p class="mb-6 text-sm text-zinc-600">Click on any card to add it to your comparison set (up to 3).</p>
    {/if}

    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {#each filteredCards as card}
        <CardTile {card} selected={selectedCards.includes(card)} onselect={() => selectCard(card)} />
      {/each}
    </div>
  </section>
</div>

<CardCompareModal cards={selectedCards} open={compareOpen} onclose={() => compareOpen = false} />
