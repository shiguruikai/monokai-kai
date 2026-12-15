<!-- Syntax of Svelte 4 and earlier -->
<script lang="ts">
  import { writable } from "svelte/store";
  import { fade } from "svelte/transition";

  export let value = "";
  export let active = false;

  const count = writable(0);

  $: color = active ? "#ff6188" : "#858585";
  $: if ($count > 2) {
    $count = 0;
  }
</script>

<label class:active style:color>
  Name: <input {...$$restProps} bind:value on:focus on:keydown|preventDefault={() => ($count += 1)} />
</label>

{#if active}
  <p transition:fade|global>{$count}</p>
  <svelte:self let:item>{item}</svelte:self>
{/if}

<slot item={value} />
