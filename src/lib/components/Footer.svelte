<script>
  const year = new Date().getFullYear();
</script>

<footer class="border-t border-white/5 bg-zinc-950/50">
  <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <span class="font-display text-lg font-bold tracking-tight">
          <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white">N</span>
          Nova
        </span>
        <p class="mt-3 text-sm text-zinc-400">Banking reimagined for the modern world. Secure, smart, and always within reach.</p>
      </div>
      <div>
        <h4 class="mb-4 font-display text-sm font-semibold text-white">Products</h4>
        <ul class="space-y-2 text-sm text-zinc-400">
          <li><a href="/cards" class="hover:text-white transition-colors">Credit Cards</a></li>
          <li><a href="/calculator" class="hover:text-white transition-colors">Loans</a></li>
          <li><a href="/appointment" class="hover:text-white transition-colors">Appointments</a></li>
        </ul>
      </div>
      <div>
        <h4 class="mb-4 font-display text-sm font-semibold text-white">Company</h4>
        <ul class="space-y-2 text-sm text-zinc-400">
          <li><a href="/locations" class="hover:text-white transition-colors">Locations</a></li>
          <li><span class="cursor-default">Careers</span></li>
          <li><span class="cursor-default">Press</span></li>
        </ul>
      </div>
      <div>
        <h4 class="mb-4 font-display text-sm font-semibold text-white">Support</h4>
        <ul class="space-y-2 text-sm text-zinc-400">
          <li><span class="cursor-default">Help Center</span></li>
          <li><span class="cursor-default">Contact Us</span></li>
          <li><span class="cursor-default">Privacy Policy</span></li>
        </ul>
      </div>
    </div>
    <div class="mt-10 border-t border-white/5 pt-6 text-center text-xs text-zinc-500">
      &copy; {year} Nova Bank. All rights reserved. This is a demo website.
    </div>
  </div>
</footer>
