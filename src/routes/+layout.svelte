<script>
  import Nav from '$lib/components/Nav.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import '../app.css';
</script>

<Nav />
<main class="min-h-screen pt-16">
  <slot />
</main>
<Footer />
