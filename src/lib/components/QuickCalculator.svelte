<script>
  let dragAmount = $state(15000);
  let dragMonths = $state(24);
  let dragRate = $state(8.5);

  let amount = $state(15000);
  let months = $state(24);
  let rate = $state(8.5);

  let monthly = $derived.by(() => {
    const r = rate / 100 / 12;
    if (r === 0) return amount / months;
    return (amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  });

  let total = $derived.by(() => monthly * months);
  let totalInterest = $derived.by(() => total - amount);

  function fmt(n) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);
  }

  function fmtDec(n) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  }
</script>

<div class="grid gap-8 lg:grid-cols-2 lg:gap-12">
  <div class="rounded-3xl bg-zinc-900/50 border border-white/5 p-6 sm:p-8">
    <h3 class="font-display text-lg font-semibold text-white">Quick Estimate</h3>
    <p class="mt-1 text-sm text-zinc-400">Adjust the sliders to see your estimated monthly payment.</p>

    <div class="mt-8 space-y-6">
      <div>
        <div class="flex justify-between text-sm">
          <span class="text-zinc-400">Loan amount</span>
          <span class="font-semibold text-white">{fmt(dragAmount)}</span>
        </div>
        <input type="range" min="1000" max="200000" step="500" bind:value={dragAmount} onchange={() => (amount = dragAmount)} class="mt-2 w-full" />
        <div class="flex justify-between text-xs text-zinc-600 mt-1">
          <span>$1,000</span>
          <span>$200,000</span>
        </div>
      </div>

      <div>
        <div class="flex justify-between text-sm">
          <span class="text-zinc-400">Loan term</span>
          <span class="font-semibold text-white">{dragMonths} months</span>
        </div>
        <input type="range" min="6" max="360" step="6" bind:value={dragMonths} onchange={() => (months = dragMonths)} class="mt-2 w-full" />
        <div class="flex justify-between text-xs text-zinc-600 mt-1">
          <span>6 months</span>
          <span>30 years</span>
        </div>
      </div>

      <div>
        <div class="flex justify-between text-sm">
          <span class="text-zinc-400">Interest rate</span>
          <span class="font-semibold text-white">{dragRate.toFixed(1)}%</span>
        </div>
        <input type="range" min="0.5" max="25" step="0.1" bind:value={dragRate} onchange={() => (rate = dragRate)} class="mt-2 w-full" />
        <div class="flex justify-between text-xs text-zinc-600 mt-1">
          <span>0.5%</span>
          <span>25%</span>
        </div>
      </div>
    </div>
  </div>

  <div class="rounded-3xl bg-zinc-900/50 border border-white/5 p-6 sm:p-8 flex flex-col justify-center">
    <div class="text-center">
      <p class="text-sm font-medium text-zinc-400">Estimated monthly payment</p>
      <p class="mt-2 font-display text-5xl font-bold text-white sm:text-6xl">{fmtDec(monthly)}</p>
    </div>

    <div class="mt-8 grid grid-cols-2 gap-4">
      <div class="rounded-2xl bg-white/3 p-4 text-center">
        <p class="text-xs text-zinc-500">Total repayment</p>
        <p class="mt-1 font-display text-xl font-bold text-white">{fmt(total)}</p>
      </div>
      <div class="rounded-2xl bg-white/3 p-4 text-center">
        <p class="text-xs text-zinc-500">Total interest</p>
        <p class="mt-1 font-display text-xl font-bold text-amber-400">{fmt(totalInterest)}</p>
      </div>
    </div>

    <a href="/calculator" class="mt-6 inline-flex items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:from-indigo-500 hover:to-violet-500">
      Open full calculator
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-4">
        <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
      </svg>
    </a>
  </div>
</div>
