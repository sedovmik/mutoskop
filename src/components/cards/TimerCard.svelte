<script lang="ts">
  import { onDestroy } from 'svelte';
  import type { TimerCard } from '../../lib/types.js';

  export let card: TimerCard;

  let timeLeft = card.duration;
  let isActive = false;
  let interval: ReturnType<typeof setInterval>;

  function startTimer() {
    if (isActive) {
      pauseTimer();
      return;
    }

    isActive = true;
    interval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
      } else {
        pauseTimer();
      }
    }, 1000);
  }

  function pauseTimer() {
    isActive = false;
    clearInterval(interval);
  }

  function resetTimer() {
    pauseTimer();
    timeLeft = card.duration;
  }

  function formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  onDestroy(() => {
    if (interval) {
      clearInterval(interval);
    }
  });
</script>

<div class="timer-card">
  <div class="timer-display">
    {#if card.label}
      <p class="timer-label">{card.label}</p>
    {/if}
    <h1 class="time" class:active={isActive} class:finished={timeLeft === 0}>
      {formatTime(timeLeft)}
    </h1>
  </div>
  
  <div class="timer-controls">
    <button on:click={startTimer} class="play-pause">
      {isActive ? '⏸️' : '▶️'}
    </button>
    <button on:click={resetTimer} class="reset">
      🔄
    </button>
  </div>
</div>

<style>
  .timer-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    gap: 2rem;
  }

  .timer-display {
    text-align: center;
  }

  .timer-label {
    color: rgba(255, 255, 255, 0.8);
    font-size: 1.2rem;
    margin-bottom: 1rem;
    font-weight: 500;
  }

  .time {
    font-size: clamp(3rem, 15vw, 8rem);
    font-weight: bold;
    color: #fff;
    font-family: 'Courier New', monospace;
    transition: color 0.3s ease;
  }

  .time.active {
    color: #4ecdc4;
  }

  .time.finished {
    color: #ff6b6b;
  }

  .timer-controls {
    display: flex;
    gap: 1rem;
  }

  button {
    background: rgba(255, 255, 255, 0.1);
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    width: 4rem;
    height: 4rem;
    font-size: 1.5rem;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  button:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.5);
    transform: scale(1.05);
  }

  button:active {
    transform: scale(0.95);
  }
</style>