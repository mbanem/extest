<script lang="ts">
  // import { vscode } from '$lib/utils/event-handler.browser'
  import { vscode } from './lib/utils/event-handler.browser'
  let value = ''
  function send() {
    vscode.postMessage({
      command: 'input',
      payload: value,
    })
  }

  window.addEventListener('message', (event) => {
    const msg = event.data
    if (msg.command === 'reply') {
      alert(msg.text)
    }
  })
</script>

<input bind:value />
<button on:click={send}>Send</button>

<div class="box">Styled box</div>

<style lang="scss">
  .box {
    @include bordered;
    color: $primary;
    padding: 10px;
  }
</style>
