<script>
  import Hero from '$lib/components/Hero.svelte';
  import FeatureCard from '$lib/components/FeatureCard.svelte';
  import StatsBar from '$lib/components/StatsBar.svelte';
  import QuickCalculator from '$lib/components/QuickCalculator.svelte';

  const features = [
    {
      title: 'Credit Calculator',
      description: 'Plan your loan with real-time monthly payment estimates and an interactive amortization breakdown.',
      href: '/calculator',
      icon: 'calc',
      gradient: 'from-indigo-500 to-blue-600'
    },
    {
      title: 'Explore Cards',
      description: 'Find the perfect card for your lifestyle — compare cashback, perks, and benefits side by side.',
      href: '/cards',
      icon: 'card',
      gradient: 'from-amber-400 to-orange-500'
    },
    {
      title: 'Our Locations',
      description: 'Visit one of our 320+ branches worldwide. Find the one closest to you with full details.',
      href: '/locations',
      icon: 'map',
      gradient: 'from-emerald-400 to-teal-500'
    },
    {
      title: 'Book Appointment',
      description: 'Schedule a one-on-one with our financial experts at a branch near you in under 2 minutes.',
      href: '/appointment',
      icon: 'calendar',
      gradient: 'from-violet-500 to-fuchsia-600'
    }
  ];
</script>

<div class="space-y-24 pb-24">
  <Hero />

  <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="mb-12 text-center">
      <span class="inline-block rounded-full bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-400 border border-indigo-500/20">What we offer</span>
      <h2 class="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">Everything you need, <span class="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">all in one place</span></h2>
    </div>
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {#each features as feature}
        <FeatureCard {...feature} />
      {/each}
    </div>
  </section>

  <StatsBar />

  <section class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
    <div class="mb-10 text-center">
      <h2 class="font-display text-3xl font-bold tracking-tight sm:text-4xl">Quick <span class="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Estimate</span></h2>
      <p class="mt-2 text-zinc-400">See what your monthly payment could look like.</p>
    </div>
    <QuickCalculator />
  </section>

  <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 p-8 text-center sm:p-14">
      <h2 class="font-display text-2xl font-bold text-white sm:text-3xl">Ready to get started?</h2>
      <p class="mx-auto mt-4 max-w-md text-indigo-100">Open an account in minutes, apply for a card, or talk to an expert — all online.</p>
      <div class="mt-8 flex flex-wrap justify-center gap-4">
        <a href="/appointment" class="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-700 shadow-lg transition-all hover:bg-indigo-50 hover:shadow-xl">Book Appointment</a>
        <a href="/cards" class="rounded-xl bg-white/15 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/25">Browse Cards</a>
      </div>
    </div>
  </section>
</div>
