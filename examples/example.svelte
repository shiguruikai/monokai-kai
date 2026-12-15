<script lang="ts">
  import { flip } from "svelte/animate";
  import { fade } from "svelte/transition";
  import { Status, type User } from "./example";
  import Example from "./example.svelte";

  interface Props {
    users: User[];
    title?: string;
    nested?: boolean;
  }

  // Line comment: https://example.com/docs
  let { users, title = "Users", nested = false, ...rest }: Props = $props();
  let name = $state("");
  let selected = $state<number | null>(null);
  let label = $derived(selected === null ? "None" : `User ${selected}`);

  /** Moves the focus to the element. */
  function focus(node: HTMLElement) {
    node.focus();
  }

  async function load(id: number | null): Promise<string> {
    const response = await fetch(`/users/${id ?? 0}`);
    return response.text();
  }
</script>

<svelte:head>
  <title>{title}</title>
</svelte:head>
<svelte:window onkeydown={(event) => event.key === "Escape" && (selected = null)} />

<!-- Block comment -->
{#snippet badge(user: User)}
  <span class="badge" class:active={user.id === selected} style:color="#ff6188">
    {user.name.toUpperCase()}
  </span>
{/snippet}

<label {...rest}>
  Name: <input type="text" bind:value={name} use:focus disabled={nested} placeholder="Name" />
</label>
<button type="button" onclick={() => (name = "")}>Clear</button>

{#if users.length > 0}
  <ul>
    {#each users as user, index (user.id)}
      {@const active = user.status === Status.Active}
      <li animate:flip={{ duration: 200 }} in:fade out:fade={{ delay: 1.5e2 }} data-index={index}>
        {#if active}{@render badge(user)}{:else}{user.name}{/if}
      </li>
    {/each}
  </ul>
{:else if nested}
  <p transition:fade>No users</p>
{:else}
  <Example {users} title={label} nested={true} />
{/if}

{#key selected}
  {#await load(selected)}
    <p>Loading</p>
  {:then text}
    {@html text}
  {:catch error}
    <p>{error.message}</p>
  {/await}
{/key}

<style>
  .badge {
    color: #ff6188;
  }

  .active:global(.dark) {
    font-weight: bold;
  }
</style>
