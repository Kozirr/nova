<script>
  import { page } from '$app/stores';

  const links = [
    { href: '/', label: 'Home' },
    { href: '/calculator', label: 'Calculator' },
    { href: '/cards', label: 'Cards' },
    { href: '/locations', label: 'Locations' },
    { href: '/appointment', label: 'Appointment' }
  ];

  let menuOpen = $state(false);
  let currentPath = $state('');

  $effect(() => {
    currentPath = $page.url.pathname;
    menuOpen = false;
  });
</script>

<nav class="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-zinc-950/80 backdrop-blur-xl">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="flex h-16 items-center justify-between">
      <a href="/" class="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
        <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white">N</span>
        Nova
      </a>

      <div class="hidden items-center gap-1 md:flex">
        {#each links as link}
          <a
            href={link.href}
            class="rounded-lg px-3 py-2 text-sm font-medium transition-colors {currentPath === link.href ? 'bg-white/8 text-white' : 'text-zinc-400 hover:text-white'}"
          >
            {link.label}
          </a>
        {/each}
      </div>

      <button
        class="rounded-lg p-2 text-zinc-400 hover:text-white md:hidden"
        onclick={() => (menuOpen = !menuOpen)}
        aria-label="Toggle menu"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
          {#if menuOpen}
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
          {:else}
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          {/if}
        </svg>
      </button>
    </div>
  </div>

  {#if menuOpen}
    <div class="border-t border-white/5 bg-zinc-950/95 px-4 py-3 md:hidden">
      {#each links as link}
        <a
          href={link.href}
          class="block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors {currentPath === link.href ? 'bg-white/8 text-white' : 'text-zinc-400'}"
        >
          {link.label}
        </a>
      {/each}
    </div>
  {/if}
</nav>
