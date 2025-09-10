<script lang="ts">
  import type { ImageCard } from '../../lib/types.js';

  export let card: ImageCard;

  let imageLoaded = false;
  let imageError = false;

  function handleImageLoad() {
    imageLoaded = true;
  }

  function handleImageError() {
    imageError = true;
  }
</script>

<div class="image-card">
  {#if imageError}
    <div class="error-message">
      <p>Failed to load image</p>
    </div>
  {:else}
    <img
      src={card.src}
      alt={card.alt || "Card content"}
      on:load={handleImageLoad}
      on:error={handleImageError}
      class:loaded={imageLoaded}
    />
    {#if !imageLoaded}
      <div class="loading">
        <p>Loading...</p>
      </div>
    {/if}
  {/if}
</div>

<style>
  .image-card {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    position: relative;
  }

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  img.loaded {
    opacity: 1;
  }

  .loading,
  .error-message {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: rgba(255, 255, 255, 0.7);
    text-align: center;
  }

  .error-message {
    color: #ff6b6b;
  }
</style>