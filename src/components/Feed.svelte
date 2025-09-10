<script lang="ts">
  import { onMount } from 'svelte';
  import Card from './Card.svelte';
  import type { CardData } from '../lib/types.js';

  let cards: CardData[] = [];
  let currentIndex = 0;

  onMount(() => {
    cards = [
      {
        id: '1',
        type: 'text',
        content: 'Welcome to Mutoskop! 📱',
        backgroundColor: '#ff6b6b'
      },
      {
        id: '2',
        type: 'image',
        src: 'https://picsum.photos/400/600?random=1',
        backgroundColor: '#4ecdc4'
      },
      {
        id: '3',
        type: 'text',
        content: 'Swipe up and down to navigate between cards! ⬆️⬇️',
        backgroundColor: '#45b7d1'
      },
      {
        id: '4',
        type: 'timer',
        duration: 300,
        label: 'Focus Session',
        backgroundColor: '#96ceb4'
      }
    ];
  });

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowUp' && currentIndex > 0) {
      currentIndex--;
    } else if (event.key === 'ArrowDown' && currentIndex < cards.length - 1) {
      currentIndex++;
    }
  }

  let startY = 0;
  let isDragging = false;

  function handleTouchStart(event: TouchEvent) {
    startY = event.touches[0].clientY;
    isDragging = true;
  }

  function handleTouchEnd(event: TouchEvent) {
    if (!isDragging) return;
    
    const endY = event.changedTouches[0].clientY;
    const deltaY = startY - endY;
    
    if (Math.abs(deltaY) > 50) {
      if (deltaY > 0 && currentIndex < cards.length - 1) {
        currentIndex++;
      } else if (deltaY < 0 && currentIndex > 0) {
        currentIndex--;
      }
    }
    
    isDragging = false;
  }
</script>

<svelte:window on:keydown={handleKeydown} />

<div 
  class="feed-container"
  on:touchstart={handleTouchStart}
  on:touchend={handleTouchEnd}
  role="main"
  tabindex="-1"
>
  {#each cards as card, index (card.id)}
    <div 
      class="card-wrapper"
      class:active={index === currentIndex}
      style="transform: translateY({(index - currentIndex) * 100}vh)"
    >
      <Card {card} />
    </div>
  {/each}
</div>

<style>
  .feed-container {
    height: 100vh;
    width: 100vw;
    position: relative;
    overflow: hidden;
    outline: none;
  }

  .card-wrapper {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }

  .card-wrapper.active {
    z-index: 1;
  }
</style>