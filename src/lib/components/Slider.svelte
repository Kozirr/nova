<script>
  let { label = '', value = 0, min = 0, max = 100, step = 1, prefix = '', suffix = '', formatFn = null } = $props();

  function displayVal() {
    if (formatFn) return formatFn(value);
    return `${prefix}${value.toLocaleString()}${suffix}`;
  }
</script>

<div>
  <div class="flex justify-between text-sm mb-2">
    <span class="text-zinc-400">{label}</span>
    <span class="font-semibold text-white">{displayVal()}</span>
  </div>
  <input
    type="range"
    min={min}
    max={max}
    step={step}
    value={value}
    oninput={(e) => value = +e.target.value}
    class="w-full"
  />
  <div class="flex justify-between text-xs text-zinc-600 mt-1">
    <span>{prefix}{min.toLocaleString()}{suffix}</span>
    <span>{prefix}{max.toLocaleString()}{suffix}</span>
  </div>
</div>
