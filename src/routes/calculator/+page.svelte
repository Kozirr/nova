<script>
  import AmortizationChart from '$lib/components/AmortizationChart.svelte';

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

  let total = $derived(monthly * months);
  let totalInterest = $derived(total - amount);
  let interestPct = $derived(total > 0 ? ((totalInterest / total) * 100).toFixed(1) : '0.0');

  function fmt(n) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);
  }

  function fmtDec(n) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
  }

  let chartPrincipal = $derived(amount);
  let chartInterest = $derived(totalInterest);

  let amortization = $derived.by(() => {
    const items = [];
    let balance = amount;
    const r = rate / 100 / 12;
    for (let i = 1; i <= months; i++) {
      const interestPayment = balance * r;
      const principalPayment = monthly - interestPayment;
      balance -= principalPayment;
      if (balance < 0) balance = 0;
      items.push({
        month: i,
        payment: monthly,
        principal: principalPayment,
        interest: interestPayment,
        balance
      });
    }
    return items;
  });

  let showSchedule = $state(false);
</script>

<div class="space-y-16 pb-16">
  <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
    <div class="mb-10">
      <span class="inline-block rounded-full bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-400 border border-indigo-500/20">Financial Tools</span>
      <h1 class="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">Credit <span class="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Calculator</span></h1>
      <p class="mt-3 text-zinc-400 max-w-xl">Estimate your monthly payments, total interest, and view a complete amortization breakdown.</p>
    </div>

    <div class="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div class="rounded-3xl bg-zinc-900/50 border border-white/5 p-6 sm:p-8 space-y-6">
        <div>
          <div class="flex justify-between text-sm mb-2">
            <span class="text-zinc-400">Loan amount</span>
            <span class="font-semibold text-white">{fmt(dragAmount)}</span>
          </div>
          <input type="range" min="1000" max="200000" step="500" bind:value={dragAmount} onchange={() => (amount = dragAmount)} class="w-full" />
          <div class="flex justify-between text-xs text-zinc-600 mt-1">
            <span>$1,000</span>
            <span>$200,000</span>
          </div>
        </div>

        <div>
          <div class="flex justify-between text-sm mb-2">
            <span class="text-zinc-400">Loan term</span>
            <span class="font-semibold text-white">{dragMonths} months ({Math.floor(dragMonths/12)}y {dragMonths%12}m)</span>
          </div>
          <input type="range" min="6" max="360" step="1" bind:value={dragMonths} onchange={() => (months = dragMonths)} class="w-full" />
          <div class="flex justify-between text-xs text-zinc-600 mt-1">
            <span>6 months</span>
            <span>30 years</span>
          </div>
        </div>

        <div>
          <div class="flex justify-between text-sm mb-2">
            <span class="text-zinc-400">Interest rate</span>
            <span class="font-semibold text-white">{dragRate.toFixed(1)}%</span>
          </div>
          <input type="range" min="0.5" max="25" step="0.1" bind:value={dragRate} onchange={() => (rate = dragRate)} class="w-full" />
          <div class="flex justify-between text-xs text-zinc-600 mt-1">
            <span>0.5%</span>
            <span>25%</span>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-3 pt-4">
          <div class="rounded-xl bg-white/3 p-3 text-center">
            <p class="text-xs text-zinc-500">Monthly</p>
            <p class="mt-1 font-display text-lg font-bold text-white">{fmtDec(monthly)}</p>
          </div>
          <div class="rounded-xl bg-white/3 p-3 text-center">
            <p class="text-xs text-zinc-500">Total</p>
            <p class="mt-1 font-display text-lg font-bold text-white">{fmt(total)}</p>
          </div>
          <div class="rounded-xl bg-white/3 p-3 text-center">
            <p class="text-xs text-zinc-500">Interest</p>
            <p class="mt-1 font-display text-lg font-bold text-amber-400">{fmt(totalInterest)}</p>
          </div>
        </div>
      </div>

      <div class="rounded-3xl bg-zinc-900/50 border border-white/5 p-6 sm:p-8 flex flex-col items-center justify-center">
        <h3 class="font-display text-lg font-semibold text-white mb-4">Payment Breakdown</h3>
        <AmortizationChart principal={chartPrincipal} interest={chartInterest} />
        <p class="mt-4 text-sm text-zinc-400">Interest is <span class="text-amber-400 font-semibold">{interestPct}%</span> of total repayment</p>
      </div>
    </div>
  </section>

  <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <button
      class="flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
      onclick={() => showSchedule = !showSchedule}
    >
      {showSchedule ? 'Hide' : 'Show'} amortization schedule
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-4 transition-transform" style:transform={showSchedule ? 'rotate(180deg)' : 'rotate(0)'}>
        <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
      </svg>
    </button>

    {#if showSchedule}
      <div class="mt-6 rounded-3xl bg-zinc-900/50 border border-white/5 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-white/5 bg-white/3">
                <th class="px-4 py-3 text-left font-medium text-zinc-400">Month</th>
                <th class="px-4 py-3 text-right font-medium text-zinc-400">Payment</th>
                <th class="px-4 py-3 text-right font-medium text-zinc-400">Principal</th>
                <th class="px-4 py-3 text-right font-medium text-zinc-400">Interest</th>
                <th class="px-4 py-3 text-right font-medium text-zinc-400">Balance</th>
              </tr>
            </thead>
            <tbody>
              {#each amortization as row}
                <tr class="border-b border-white/3 hover:bg-white/3 transition-colors">
                  <td class="px-4 py-2.5 text-zinc-400">{row.month}</td>
                  <td class="px-4 py-2.5 text-right text-white">{fmtDec(row.payment)}</td>
                  <td class="px-4 py-2.5 text-right text-indigo-400">{fmtDec(row.principal)}</td>
                  <td class="px-4 py-2.5 text-right text-amber-400">{fmtDec(row.interest)}</td>
                  <td class="px-4 py-2.5 text-right text-zinc-300">{fmtDec(row.balance)}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      </div>
    {/if}
  </section>
</div>
