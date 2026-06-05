<script>
  import { locations } from '$lib/data/locations.js';
  import { appointmentServices, timeSlots, materialIcons } from '$lib/data/services.js';
  import Modal from '$lib/components/Modal.svelte';

  let step = $state(1);
  let branch = $state('');
  let service = $state('');
  let date = $state('');
  let time = $state('');
  let name = $state('');
  let email = $state('');
  let phone = $state('');
  let notes = $state('');
  let showSuccess = $state(false);

  let errors = $state({});

  const today = new Date().toISOString().split('T')[0];
  const maxDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const selectedLocation = $derived(locations.find(l => l.address === branch));

  function nextStep() {
    const errs = {};
    if (step === 1 && !branch) errs.branch = 'Please select a branch';
    if (step === 2 && !service) errs.service = 'Please select a service';
    if (step === 3 && !date) errs.date = 'Please select a date';
    if (step === 3 && !time) errs.time = 'Please select a time';
    if (step === 4 && !name.trim()) errs.name = 'Name is required';
    if (step === 4 && !email.trim()) errs.email = 'Email is required';
    if (step === 4 && !phone.trim()) errs.phone = 'Phone is required';

    errors = errs;
    if (Object.keys(errs).length === 0) {
      if (step === 4) {
        showSuccess = true;
      } else {
        step++;
      }
    }
  }

  function prevStep() {
    if (step > 1) step--;
  }
</script>

<div class="space-y-12 pb-16">
  <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
    <div class="mb-10">
      <span class="inline-block rounded-full bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-400 border border-violet-500/20">Schedule</span>
      <h1 class="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">Book an <span class="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Appointment</span></h1>
      <p class="mt-3 text-zinc-400 max-w-xl">Schedule a visit with one of our financial experts. It takes under 2 minutes.</p>
    </div>

    <div class="mx-auto max-w-2xl">
      <div class="flex items-center justify-center gap-2 mb-8">
        {#each [1, 2, 3, 4] as n}
          <div class="flex items-center gap-2">
            <div class="flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition-all {n <= step ? 'bg-indigo-500 text-white' : 'bg-white/10 text-zinc-500'}">
              {n <= step ? '✓' : n}
            </div>
            {#if n < 4}
              <div class="h-px w-8 transition-all {n < step ? 'bg-indigo-500' : 'bg-white/10'}"></div>
            {/if}
          </div>
        {/each}
      </div>

      <div class="rounded-3xl bg-zinc-900/50 border border-white/5 p-6 sm:p-8">
        {#if step === 1}
          <h3 class="font-display text-lg font-semibold text-white mb-1">Select Branch</h3>
          <p class="text-sm text-zinc-400 mb-5">Choose the branch closest to you.</p>
          <div class="space-y-3">
            {#each locations as loc}
              <button
                class="w-full rounded-2xl border p-4 text-left transition-all {branch === loc.address ? 'border-indigo-500 bg-indigo-500/10' : 'border-white/10 hover:border-white/20'}"
                onclick={() => { branch = loc.address; errors = {}; }}
              >
                <div class="font-medium text-white">{loc.name}</div>
                <div class="text-xs text-zinc-400 mt-0.5">{loc.address}</div>
                <div class="text-xs text-zinc-500 mt-0.5">{loc.hours}</div>
              </button>
            {/each}
          </div>
          {#if errors.branch}
            <p class="text-red-400 text-sm mt-3">{errors.branch}</p>
          {/if}

        {:else if step === 2}
          <h3 class="font-display text-lg font-semibold text-white mb-1">Select Service</h3>
          <p class="text-sm text-zinc-400 mb-5">What would you like to discuss?</p>
          <div class="space-y-3">
            {#each appointmentServices as svc}
              <button
                class="w-full rounded-2xl border p-4 text-left flex items-center gap-4 transition-all {service === svc.id ? 'border-indigo-500 bg-indigo-500/10' : 'border-white/10 hover:border-white/20'}"
                onclick={() => { service = svc.id; errors = {}; }}
              >
                <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-indigo-400">
                  {@html materialIcons[svc.icon] || ''}
                </div>
                <span class="font-medium text-white">{svc.label}</span>
              </button>
            {/each}
          </div>
          {#if errors.service}
            <p class="text-red-400 text-sm mt-3">{errors.service}</p>
          {/if}

        {:else if step === 3}
          <h3 class="font-display text-lg font-semibold text-white mb-1">Choose Date & Time</h3>
          <p class="text-sm text-zinc-400 mb-5">Pick a convenient date and time slot.</p>
          <div class="mb-5">
            <label for="appt-date" class="block text-sm text-zinc-400 mb-2">Date</label>
            <input
              id="appt-date"
              type="date"
              min={today}
              max={maxDate}
              bind:value={date}
              oninput={() => errors = {}}
              class="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500 transition-all"
            />
            {#if errors.date}
              <p class="text-red-400 text-sm mt-1">{errors.date}</p>
            {/if}
          </div>
          <div>
            <span class="block text-sm text-zinc-400 mb-2">Time</span>
            <div class="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {#each timeSlots as slot}
                <button
                  class="rounded-xl px-3 py-2.5 text-xs font-medium transition-all {time === slot ? 'bg-indigo-500 text-white' : 'bg-white/5 text-zinc-400 hover:bg-white/10'}"
                  onclick={() => { time = slot; errors = {}; }}
                >
                  {slot}
                </button>
              {/each}
            </div>
            {#if errors.time}
              <p class="text-red-400 text-sm mt-1">{errors.time}</p>
            {/if}
          </div>

        {:else if step === 4}
          <h3 class="font-display text-lg font-semibold text-white mb-1">Your Details</h3>
          <p class="text-sm text-zinc-400 mb-5">We'll send a confirmation to your email.</p>

          <div class="rounded-2xl bg-white/3 p-4 mb-6 space-y-1 text-sm">
            <p class="text-zinc-400"><span class="text-zinc-500">Branch:</span> {selectedLocation?.name}</p>
            <p class="text-zinc-400"><span class="text-zinc-500">Service:</span> {appointmentServices.find(s => s.id === service)?.label}</p>
            <p class="text-zinc-400"><span class="text-zinc-500">Date & Time:</span> {date} at {time}</p>
          </div>

          <div class="space-y-4">
            <div>
              <label for="appt-name" class="block text-sm text-zinc-400 mb-1.5">Full Name</label>
              <input id="appt-name" type="text" bind:value={name} oninput={() => errors = {}} placeholder="John Doe" class="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500 transition-all placeholder:text-zinc-600" />
              {#if errors.name}<p class="text-red-400 text-xs mt-1">{errors.name}</p>{/if}
            </div>
            <div>
              <label for="appt-email" class="block text-sm text-zinc-400 mb-1.5">Email</label>
              <input id="appt-email" type="email" bind:value={email} oninput={() => errors = {}} placeholder="john@example.com" class="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500 transition-all placeholder:text-zinc-600" />
              {#if errors.email}<p class="text-red-400 text-xs mt-1">{errors.email}</p>{/if}
            </div>
            <div>
              <label for="appt-phone" class="block text-sm text-zinc-400 mb-1.5">Phone</label>
              <input id="appt-phone" type="tel" bind:value={phone} oninput={() => errors = {}} placeholder="+1 (555) 000-0000" class="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500 transition-all placeholder:text-zinc-600" />
              {#if errors.phone}<p class="text-red-400 text-xs mt-1">{errors.phone}</p>{/if}
            </div>
            <div>
              <label for="appt-notes" class="block text-sm text-zinc-400 mb-1.5">Notes (optional)</label>
              <textarea id="appt-notes" bind:value={notes} rows="3" placeholder="Any specific topics you'd like to discuss..." class="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500 transition-all placeholder:text-zinc-600 resize-none"></textarea>
            </div>
          </div>
        {/if}

        <div class="mt-8 flex gap-3">
          {#if step > 1}
            <button
              onclick={prevStep}
              class="rounded-xl bg-white/5 border border-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-all"
            >Back</button>
          {/if}
          <button
            onclick={nextStep}
            class="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white hover:from-indigo-500 hover:to-violet-500 transition-all flex-1"
          >
            {step === 4 ? 'Confirm Appointment' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  </section>
</div>

<Modal open={showSuccess} onclose={() => { showSuccess = false; step = 1; branch = ''; service = ''; date = ''; time = ''; name = ''; email = ''; phone = ''; notes = ''; }}>
  <h2 class="font-display text-xl font-bold text-white">Appointment Confirmed!</h2>
  <p class="mt-2 text-sm text-zinc-400">
    {selectedLocation?.name}<br />
    {date} at {time}<br />
    A confirmation has been sent to {email}
  </p>
</Modal>
