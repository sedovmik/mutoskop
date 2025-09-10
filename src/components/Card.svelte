<script lang="ts">
  import type { CardData } from '../lib/types.js';
  import TextCard from './cards/TextCard.svelte';
  import ImageCard from './cards/ImageCard.svelte';
  import TimerCard from './cards/TimerCard.svelte';

  export let card: CardData;
</script>

<div 
  class="card"
  style="background-color: {card.backgroundColor || '#333'}"
>
  {#if card.type === 'text'}
    <TextCard card={card} />
  {:else if card.type === 'image'}
    <ImageCard card={card} />
  {:else if card.type === 'timer'}
    <TimerCard card={card} />
  {:else if card.type === 'video'}
    <!-- Video card implementation would go here -->
    <div class="placeholder">Video Card (Not implemented yet)</div>
  {/if}
</div>

<style>
  .card {
    width: 100%;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .placeholder {
    color: rgba(255, 255, 255, 0.7);
    font-size: 1.2rem;
    text-align: center;
  }
</style>