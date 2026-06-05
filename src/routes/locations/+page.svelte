<script>
  import { locations, cities } from '$lib/data/locations.js';
  import LocationCard from '$lib/components/LocationCard.svelte';

  let selectedCity = $state('All');

  let filteredLocations = $derived(
    selectedCity === 'All'
      ? locations
      : locations.filter(l => l.city === selectedCity)
  );

  const cityOptions = ['All', ...cities];
</script>

<div class="space-y-12 pb-16">
  <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
    <div class="mb-10">
      <span class="inline-block rounded-full bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-400 border border-emerald-500/20">Find Us</span>
      <h1 class="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">Our <span class="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Locations</span></h1>
      <p class="mt-3 text-zinc-400 max-w-xl">Visit one of our branches. We have locations in major cities across the country.</p>
    </div>

    <div class="flex gap-2 flex-wrap mb-8">
      {#each cityOptions as city}
        <button
          class="rounded-full px-4 py-2 text-sm font-medium transition-all {selectedCity === city ? 'bg-emerald-500 text-white' : 'bg-white/10 text-white hover:bg-white/15'}"
          onclick={() => selectedCity = city}
        >
          {city}
        </button>
      {/each}
    </div>

    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {#each filteredLocations as location}
        <LocationCard {location} />
      {/each}
    </div>

    {#if filteredLocations.length === 0}
      <div class="text-center py-20 text-zinc-500">No locations found for this city.</div>
    {/if}
  </section>
</div>
