<script lang="ts">
  import type { TextCard } from '../../lib/types.js';

  export let card: TextCard;
</script>

<div class="text-card">
  <h1 style="color: {card.textColor || '#fff'}">{card.content}</h1>
</div>

<style>
  .text-card {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    padding: 2rem;
    text-align: center;
  }

  h1 {
    font-size: clamp(2rem, 8vw, 4rem);
    font-weight: bold;
    line-height: 1.2;
    word-wrap: break-word;
  }
</style>